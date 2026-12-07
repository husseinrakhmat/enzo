-- 2-bosqich: katalog qidiruvi/filtr va buyurtma v2 (to'lov usuli, promokod, til).
create index if not exists product_translations_title_trgm on public.product_translations using gin (title extensions.gin_trgm_ops);

create function public.search_products(
  p_locale text default 'uz', p_query text default null, p_category text default null,
  p_gender public.gender default null, p_age public.age_group default null,
  p_min bigint default null, p_max bigint default null, p_sort text default 'new',
  p_limit int default 24, p_offset int default 0
) returns jsonb language sql stable security invoker set search_path = '' as $$
  with cat as (
    select c.id from public.categories c
    where c.slug = p_category or c.parent_id = (select id from public.categories where slug = p_category)
  ), q as (
    select nullif(replace(replace(trim(p_query), '%', ''), '_', ''), '') as v
  ), base as (
    select p.id, p.slug, coalesce(t.title, p.title) as title, p.base_price as price, p.compare_at_price, p.created_at,
      (select i.url from public.product_images i where i.product_id = p.id order by i.sort limit 1) as image
    from public.products p
    left join public.product_translations t on t.product_id = p.id and t.locale = p_locale
    cross join q
    where p.status = 'active'
      and (p_category is null or p.category_id in (select id from cat))
      and (p_gender is null or p.gender = p_gender or p.gender = 'unisex')
      and (p_age is null or p.age_group = p_age)
      and (p_min is null or p.base_price >= p_min)
      and (p_max is null or p.base_price <= p_max)
      and (q.v is null or p.title ilike '%' || q.v || '%' or t.title ilike '%' || q.v || '%' or lower(q.v) = any (p.tags))
  )
  select jsonb_build_object(
    'total', (select count(*) from base),
    'items', coalesce((
      select jsonb_agg(x) from (
        select id, slug, title, price, compare_at_price, image from base
        order by case when p_sort = 'price_asc' then price end asc,
                 case when p_sort = 'price_desc' then price end desc,
                 created_at desc
        limit least(p_limit, 100) offset p_offset
      ) x), '[]'::jsonb)
  );
$$;
grant execute on function public.search_products to anon, authenticated;

-- Buyurtma v2: savat endi mijoz tomonidan yuboriladi (mehmon savati), narxlar serverda qayta hisoblanadi.
drop function public.place_order(jsonb);
create function public.place_order(
  p_items jsonb, -- [{"variant_id": "...", "quantity": 2}]
  p_shipping_address jsonb,
  p_payment_method public.payment_method default 'cash',
  p_promo_code text default null,
  p_locale public.locale default 'uz'
) returns uuid language plpgsql security definer set search_path = '' as $$
declare
  v_user uuid := (select auth.uid());
  v_order uuid;
  v_subtotal bigint := 0;
  v_discount bigint := 0;
  v_promo public.promotions;
  v_count int;
  r record;
begin
  if v_user is null then raise exception 'not_authenticated' using errcode = '28000'; end if;
  if coalesce(p_shipping_address ->> 'line1', '') = '' or coalesce(p_shipping_address ->> 'phone', '') = '' then
    raise exception 'address_required';
  end if;
  if jsonb_typeof(p_items) <> 'array' or jsonb_array_length(p_items) = 0 or jsonb_array_length(p_items) > 50 then
    raise exception 'cart_empty';
  end if;

  drop table if exists pg_temp._items; -- bir tranzaksiyada qayta chaqirish uchun
  create temp table _items on commit drop as
    select (e ->> 'variant_id')::uuid as variant_id, sum((e ->> 'quantity')::int)::int as quantity
    from jsonb_array_elements(p_items) e group by 1;
  if exists (select 1 from _items where quantity not between 1 and 99) then raise exception 'bad_quantity'; end if;

  select count(*) into v_count from _items i
    join public.product_variants v on v.id = i.variant_id
    join public.products p on p.id = v.product_id and p.status = 'active';
  if v_count <> (select count(*) from _items) then raise exception 'unavailable_item'; end if;

  -- Qoldiqni qulflab tekshirish (id tartibida — deadlock bo'lmaydi)
  for r in
    select i.variant_id, i.quantity, v.stock, coalesce(v.price, p.base_price) as price
    from _items i join public.product_variants v on v.id = i.variant_id join public.products p on p.id = v.product_id
    order by v.id for update of v
  loop
    if r.stock < r.quantity then raise exception 'out_of_stock:%', r.variant_id; end if;
    v_subtotal := v_subtotal + r.price * r.quantity;
  end loop;

  if nullif(trim(p_promo_code), '') is not null then
    select * into v_promo from public.promotions
    where upper(code) = upper(trim(p_promo_code)) and active and starts_at <= now()
      and (ends_at is null or ends_at > now()) and (usage_limit is null or used_count < usage_limit)
    for update;
    if v_promo.id is null or v_subtotal < v_promo.min_order then raise exception 'invalid_promo'; end if;
    v_discount := case v_promo.kind when 'percent' then v_subtotal * v_promo.value / 100 else least(v_promo.value, v_subtotal) end;
    update public.promotions set used_count = used_count + 1 where id = v_promo.id;
  end if;

  insert into public.orders (user_id, subtotal, discount_total, total, shipping_address, payment_method, promotion_id, locale)
  values (v_user, v_subtotal, v_discount, v_subtotal - v_discount, p_shipping_address, p_payment_method, v_promo.id, p_locale)
  returning id into v_order;

  insert into public.order_items (order_id, variant_id, title, size, color, unit_price, quantity)
  select v_order, i.variant_id, p.title, v.size, v.color, coalesce(v.price, p.base_price), i.quantity
  from _items i join public.product_variants v on v.id = i.variant_id join public.products p on p.id = v.product_id;

  update public.product_variants v set stock = v.stock - i.quantity from _items i where v.id = i.variant_id;

  insert into public.payments (order_id, method, amount) values (v_order, p_payment_method, v_subtotal - v_discount);

  insert into public.user_events (user_id, type, product_id)
  select v_user, 'purchase', v.product_id from _items i join public.product_variants v on v.id = i.variant_id;

  delete from public.cart_items where user_id = v_user;
  return v_order;
end $$;
revoke execute on function public.place_order(jsonb, jsonb, public.payment_method, text, public.locale) from public, anon;
grant execute on function public.place_order(jsonb, jsonb, public.payment_method, text, public.locale) to authenticated;

-- Kategoriya tarjimalari
insert into public.category_translations (category_id, locale, name)
select c.id, x.locale, x.name from (values
  ('men','uz-Cyrl','Эркаклар'),('men','ru','Мужчинам'),('men','en','Men'),
  ('women','uz-Cyrl','Аёллар'),('women','ru','Женщинам'),('women','en','Women'),
  ('accessories','uz-Cyrl','Аксессуарлар'),('accessories','ru','Аксессуары'),('accessories','en','Accessories'),
  ('men-tshirts','uz-Cyrl','Футболкалар'),('men-tshirts','ru','Футболки'),('men-tshirts','en','T-shirts'),
  ('men-shirts','uz-Cyrl','Кўйлаклар'),('men-shirts','ru','Рубашки'),('men-shirts','en','Shirts'),
  ('men-pants','uz-Cyrl','Шимлар'),('men-pants','ru','Брюки'),('men-pants','en','Trousers'),
  ('men-outerwear','uz-Cyrl','Устки кийим'),('men-outerwear','ru','Верхняя одежда'),('men-outerwear','en','Outerwear'),
  ('men-shoes','uz-Cyrl','Пойабзал'),('men-shoes','ru','Обувь'),('men-shoes','en','Shoes'),
  ('women-dresses','uz-Cyrl','Кўйлаклар'),('women-dresses','ru','Платья'),('women-dresses','en','Dresses'),
  ('women-blouses','uz-Cyrl','Блузкалар'),('women-blouses','ru','Блузки'),('women-blouses','en','Blouses'),
  ('women-outerwear','uz-Cyrl','Устки кийим'),('women-outerwear','ru','Верхняя одежда'),('women-outerwear','en','Outerwear'),
  ('scarves-caps','uz-Cyrl','Шарф ва кепкалар'),('scarves-caps','ru','Шарфы и кепки'),('scarves-caps','en','Scarves & caps')
) as x(slug, locale, name) join public.categories c on c.slug = x.slug;

-- Sinov uchun promokod: ENZO10 — 10% chegirma
insert into public.promotions (code, title, kind, value) values ('ENZO10', 'Birinchi xarid uchun 10%', 'percent', 10);
