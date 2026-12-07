-- 3-bosqich: yetkazish zonalari, to'lov provayderlari, kuryer oqimi

-- Yetkazish narxi viloyat bo'yicha ('*' = boshqa hammasi)
create table public.delivery_zones (
  region text primary key,
  fee bigint not null check (fee >= 0),
  free_from bigint, -- shu summadan yuqori bepul
  active boolean not null default true
);
alter table public.delivery_zones enable row level security;
create policy "public read" on public.delivery_zones for select to anon, authenticated using (true);
create policy "admin write" on public.delivery_zones for all to authenticated using ((select private.is_admin())) with check ((select private.is_admin()));
insert into public.delivery_zones (region, fee, free_from) values ('Toshkent', 20000, 500000), ('*', 40000, 1000000);

-- Provayder tranzaksiya holati (Payme state, vaqtlar)
alter table public.payments
  add column provider_state smallint,
  add column performed_at timestamptz,
  add column cancelled_at timestamptz,
  add column cancel_reason int;

create or replace function public.place_order(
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
  v_fee bigint;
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

  select case when z.free_from is not null and v_subtotal - v_discount >= z.free_from then 0 else z.fee end into v_fee
  from public.delivery_zones z where z.region in (p_shipping_address ->> 'region', '*') and z.active
  order by (z.region = '*') limit 1;
  if v_fee is null then raise exception 'region_unavailable'; end if;

  insert into public.orders (user_id, subtotal, discount_total, delivery_fee, total, shipping_address, payment_method, promotion_id, locale)
  values (v_user, v_subtotal, v_discount, v_fee, v_subtotal - v_discount + v_fee, p_shipping_address, p_payment_method, v_promo.id, p_locale)
  returning id into v_order;

  insert into public.order_items (order_id, variant_id, title, size, color, unit_price, quantity)
  select v_order, i.variant_id, p.title, v.size, v.color, coalesce(v.price, p.base_price), i.quantity
  from _items i join public.product_variants v on v.id = i.variant_id join public.products p on p.id = v.product_id;

  update public.product_variants v set stock = v.stock - i.quantity from _items i where v.id = i.variant_id;

  insert into public.payments (order_id, method, amount) values (v_order, p_payment_method, v_subtotal - v_discount + v_fee);

  insert into public.user_events (user_id, type, product_id)
  select v_user, 'purchase', v.product_id from _items i join public.product_variants v on v.id = i.variant_id;

  delete from public.cart_items where user_id = v_user;
  return v_order;
end $$;

-- Kuryer o'ziga biriktirilgan buyurtmani ko'radi
-- (security definer — deliveries/orders RLS orasida rekursiya bo'lmasligi uchun)
create function private.is_my_delivery(p_order uuid) returns boolean language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.deliveries where order_id = p_order and courier_id = (select auth.uid()));
$$;
create policy "courier read" on public.orders for select to authenticated using ((select private.is_my_delivery(id)));
create policy "courier read" on public.order_items for select to authenticated using ((select private.is_my_delivery(order_id)));

-- Buyurtma yetkazishga tayyor bo'lganda (naqd/terminal — darhol, onlayn — to'langach) yetkazish yozuvi
create function private.ensure_delivery() returns trigger language plpgsql security definer set search_path = '' as $$
declare ready boolean;
begin
  if tg_op = 'INSERT' then ready := new.payment_method in ('cash', 'card_terminal') or new.status = 'paid';
  else ready := new.status = 'paid' and old.status <> 'paid'; end if;
  if ready then
    insert into public.deliveries (order_id) values (new.id) on conflict (order_id) do nothing;
  end if;
  return null;
end $$;
create trigger orders_delivery after insert or update of status on public.orders
  for each row execute function private.ensure_delivery();

-- Yetkazish holati buyurtma holatini yangilaydi; naqd/terminal yetkazilganda to'langan bo'ladi
create function private.sync_delivery() returns trigger language plpgsql security definer set search_path = '' as $$
begin
  if new.status is distinct from old.status then
    if new.status in ('picked_up', 'on_the_way') then
      update public.orders set status = 'shipped' where id = new.order_id and status in ('pending', 'paid');
    elsif new.status = 'delivered' then
      update public.orders set status = 'delivered' where id = new.order_id;
      update public.payments p set status = 'paid', performed_at = now()
      from public.orders o where o.id = new.order_id and p.order_id = o.id
        and o.payment_method in ('cash', 'card_terminal') and p.status = 'pending';
    end if;
  end if;
  return null;
end $$;
create trigger deliveries_sync after update of status on public.deliveries
  for each row execute function private.sync_delivery();

-- Kuryer faqat holat/joylashuvni o'zgartira oladi
revoke update on public.deliveries from authenticated;
grant update (courier_id, status, lat, lng, eta) on public.deliveries to authenticated;
