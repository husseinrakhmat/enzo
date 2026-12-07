-- Buyurtma berish: savatni atomik tarzda buyurtmaga aylantiradi.
-- Qoldiq qatorlari qulflanadi (FOR UPDATE), shuning uchun bir vaqtda 1000 kishi olsa ham minusga tushmaydi.
create function public.place_order(p_shipping_address jsonb)
returns uuid language plpgsql security definer set search_path = '' as $$
declare
  v_user uuid := (select auth.uid());
  v_order uuid;
  v_total bigint := 0;
  r record;
begin
  if v_user is null then raise exception 'not_authenticated' using errcode = '28000'; end if;
  if p_shipping_address is null or p_shipping_address = '{}'::jsonb then raise exception 'address_required'; end if;

  for r in
    select c.variant_id, c.quantity, v.stock, coalesce(v.price, p.base_price) as price, p.title, v.size, v.color
    from public.cart_items c
    join public.product_variants v on v.id = c.variant_id
    join public.products p on p.id = v.product_id
    where c.user_id = v_user and p.status = 'active'
    order by v.id
    for update of v
  loop
    if r.stock < r.quantity then raise exception 'out_of_stock:%', r.variant_id; end if;
    v_total := v_total + r.price * r.quantity;
  end loop;
  if v_total = 0 then raise exception 'cart_empty'; end if;

  insert into public.orders (user_id, total, shipping_address)
  values (v_user, v_total, p_shipping_address) returning id into v_order;

  insert into public.order_items (order_id, variant_id, title, size, color, unit_price, quantity)
  select v_order, c.variant_id, p.title, v.size, v.color, coalesce(v.price, p.base_price), c.quantity
  from public.cart_items c
  join public.product_variants v on v.id = c.variant_id
  join public.products p on p.id = v.product_id
  where c.user_id = v_user and p.status = 'active';

  update public.product_variants v set stock = v.stock - c.quantity
  from public.cart_items c where c.user_id = v_user and c.variant_id = v.id;

  insert into public.user_events (user_id, type, product_id)
  select v_user, 'purchase', v.product_id from public.cart_items c
  join public.product_variants v on v.id = c.variant_id where c.user_id = v_user;

  delete from public.cart_items where user_id = v_user;
  return v_order;
end $$;
revoke execute on function public.place_order(jsonb) from public, anon;
grant execute on function public.place_order(jsonb) to authenticated;

-- Admin buyurtma statusini o'zgartira oladi; bekor qilinsa qoldiq qaytadi.
create policy "admin update orders" on public.orders for update to authenticated
  using ((select private.is_admin())) with check ((select private.is_admin()));

create function private.restock_on_cancel() returns trigger language plpgsql security definer set search_path = '' as $$
begin
  if new.status in ('cancelled', 'refunded') and old.status not in ('cancelled', 'refunded') then
    update public.product_variants v set stock = v.stock + i.quantity
    from public.order_items i where i.order_id = new.id and i.variant_id = v.id;
  end if;
  return new;
end $$;
create trigger orders_restock after update of status on public.orders
  for each row execute function private.restock_on_cancel();

-- Boshlang'ich ma'lumotlar
insert into public.brands (name, slug) values ('ENZO', 'enzo'), ('Urban Line', 'urban-line'), ('Classic Co', 'classic-co');

insert into public.categories (name, slug, sort) values
  ('Erkaklar', 'men', 1), ('Ayollar', 'women', 2), ('Aksessuarlar', 'accessories', 3);
insert into public.categories (parent_id, name, slug, sort)
select c.id, x.name, x.slug, x.sort from (values
  ('men', 'Futbolkalar', 'men-tshirts', 1), ('men', 'Ko''ylaklar', 'men-shirts', 2), ('men', 'Shimlar', 'men-pants', 3),
  ('men', 'Ustki kiyim', 'men-outerwear', 4), ('men', 'Poyabzal', 'men-shoes', 5),
  ('women', 'Ko''ylaklar', 'women-dresses', 1), ('women', 'Bluzkalar', 'women-blouses', 2), ('women', 'Ustki kiyim', 'women-outerwear', 3),
  ('accessories', 'Sharf va kepkalar', 'scarves-caps', 1)
) as x(parent, name, slug, sort) join public.categories c on c.slug = x.parent;

insert into public.products (slug, title, description, brand_id, category_id, gender, base_price, status, tags, attributes)
select x.slug, x.title, x.descr, b.id, c.id, x.gender::public.gender, x.price, 'active', x.tags, x.attrs::jsonb
from (values
  ('oversize-oq-futbolka', 'Oq oversize futbolka', '100% paxta, erkin bichim.', 'enzo', 'men-tshirts', 'men', 149000, array['casual','summer','minimal'], '{"material":"paxta","season":"yoz"}'),
  ('klassik-oq-koylak', 'Klassik oq ko''ylak', 'Ofis uchun slim-fit ko''ylak.', 'classic-co', 'men-shirts', 'men', 289000, array['formal','office','minimal'], '{"material":"paxta","season":"hamma"}'),
  ('qora-slim-jinsi', 'Qora slim jinsi', 'Cho''ziluvchan denim.', 'urban-line', 'men-pants', 'men', 349000, array['casual','street'], '{"material":"denim","season":"hamma"}'),
  ('bej-chino-shim', 'Bej chino shim', 'Smart-casual uslub.', 'classic-co', 'men-pants', 'men', 319000, array['office','smart-casual'], '{"material":"paxta","season":"bahor"}'),
  ('jun-palto', 'Jun palto', 'Klassik uzun palto, 70% jun.', 'classic-co', 'men-outerwear', 'men', 1290000, array['winter','formal','warm'], '{"material":"jun","season":"qish"}'),
  ('denim-kurtka', 'Denim kurtka', 'Klassik denim kurtka.', 'urban-line', 'men-outerwear', 'unisex', 599000, array['casual','street','spring'], '{"material":"denim","season":"bahor"}'),
  ('oq-krossovka', 'Oq krossovka', 'Charm, kundalik krossovka.', 'enzo', 'men-shoes', 'unisex', 699000, array['casual','street','sport'], '{"material":"charm","season":"hamma"}'),
  ('ipak-yozgi-koylak', 'Ipak yozgi ko''ylak', 'Yengil, gulli naqsh.', 'enzo', 'women-dresses', 'women', 459000, array['summer','casual','elegant'], '{"material":"ipak","season":"yoz"}'),
  ('oq-bluzka', 'Oq bluzka', 'Ofis va kundalik uchun.', 'classic-co', 'women-blouses', 'women', 259000, array['office','minimal'], '{"material":"viskoza","season":"hamma"}'),
  ('ayollar-trench', 'Bej trench', 'Klassik trench palto.', 'classic-co', 'women-outerwear', 'women', 1090000, array['spring','formal','elegant'], '{"material":"paxta","season":"bahor"}'),
  ('jun-sharf', 'Jun sharf', 'Issiq, yumshoq sharf.', 'enzo', 'scarves-caps', 'unisex', 179000, array['winter','warm'], '{"material":"jun","season":"qish"}'),
  ('kepka', 'Kepka', 'Paxta kepka.', 'urban-line', 'scarves-caps', 'unisex', 99000, array['summer','street','sport'], '{"material":"paxta","season":"yoz"}')
) as x(slug, title, descr, brand, cat, gender, price, tags, attrs)
join public.brands b on b.slug = x.brand
join public.categories c on c.slug = x.cat;

insert into public.product_images (product_id, url, alt)
select id, 'https://placehold.co/600x750/f4f4f5/18181b?text=' || replace(title, ' ', '+'), title from public.products;

-- Har bir mahsulotga o'lcham variantlari (poyabzal 40-44, aksessuar bitta o'lcham)
insert into public.product_variants (product_id, sku, size, color, stock)
select p.id, upper(left(p.slug, 12)) || '-' || s.size, s.size, 'standart', 25
from public.products p
join public.categories c on c.id = p.category_id
cross join lateral (
  select unnest(case
    when c.slug like '%shoes' then array['40','41','42','43','44']
    when c.slug = 'scarves-caps' then array['ONE']
    else array['S','M','L','XL'] end) as size
) s;
