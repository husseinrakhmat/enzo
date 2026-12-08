-- Rasmli sharhlar va tovar qaytarish

-- 1) Sharhlar: sarlavha, rasmlar, o'lcham mosligi, "xarid qilgan" belgisi, moderatsiya
alter table public.reviews
  add column title text check (char_length(title) <= 120),
  add column photos text[] not null default '{}' check (cardinality(photos) <= 4),
  add column size text,
  add column fit smallint check (fit between -1 and 1), -- -1 kichik, 0 mos, 1 katta
  add column author text,
  add column verified boolean not null default false,
  add column hidden boolean not null default false;
alter table public.reviews add constraint reviews_body_len check (char_length(body) <= 2000);
create index on public.reviews (product_id, created_at desc);

-- Muallif ismi va "xarid qilgan" belgisi serverda hisoblanadi; yashirishni faqat admin o'zgartiradi
create function private.review_fill() returns trigger language plpgsql security definer set search_path = '' as $$
begin
  select coalesce(nullif(split_part(trim(p.full_name), ' ', 1), ''), 'ENZO') into new.author from public.profiles p where p.id = new.user_id;
  new.verified := exists (
    select 1 from public.order_items oi
    join public.orders o on o.id = oi.order_id
    join public.product_variants v on v.id = oi.variant_id
    where o.user_id = new.user_id and v.product_id = new.product_id and o.status in ('paid', 'shipped', 'delivered'));
  if not (select private.is_admin()) then
    new.hidden := case when tg_op = 'UPDATE' then old.hidden else false end;
  end if;
  return new;
end $$;
create trigger reviews_fill before insert or update on public.reviews for each row execute function private.review_fill();

drop policy "public read" on public.reviews;
create policy "public read" on public.reviews for select using (not hidden or user_id = (select auth.uid()) or (select private.is_admin()));
create policy "admin moderate" on public.reviews for update to authenticated using ((select private.is_admin()));
create policy "admin delete" on public.reviews for delete to authenticated using ((select private.is_admin()));

-- 2) Qaytarish
create type public.return_status as enum ('requested', 'approved', 'in_transit', 'received', 'refunded', 'rejected');
create table public.returns (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders (id) on delete cascade,
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  items jsonb not null, -- [{id: order_item_id, qty}] → trigger to'ldiradi: title, size, price
  reason text not null check (reason in ('size', 'quality', 'not_as_pictured', 'changed_mind', 'wrong_item', 'other')),
  comment text check (char_length(comment) <= 1000),
  photos text[] not null default '{}' check (cardinality(photos) <= 6),
  refund_method text not null default 'original' check (refund_method in ('original', 'card', 'cash')),
  refund_amount bigint not null default 0,
  status public.return_status not null default 'requested',
  admin_note text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index on public.returns (user_id, created_at desc);
create index on public.returns (order_id);
create index on public.returns (status);
create trigger returns_touch before update on public.returns for each row execute function public.touch_updated_at();
alter table public.returns enable row level security;

-- Qaytarish mumkinmi: o'z buyurtmasi, yetkazilgan, 14 kun o'tmagan
create function private.can_return(o_id uuid) returns boolean language sql stable security definer set search_path = '' as $$
  select exists (
    select 1 from public.orders o left join public.deliveries d on d.order_id = o.id
    where o.id = o_id and o.user_id = (select auth.uid()) and o.status = 'delivered'
      and coalesce(d.updated_at, o.updated_at) > now() - interval '14 days')
$$;

-- Mijoz yuborgan pozitsiyalarni buyurtmadagi haqiqiy narx bilan tekshirib, summani hisoblaydi
create function private.return_fill() returns trigger language plpgsql security definer set search_path = '' as $$
declare r jsonb := '[]'; e jsonb; it record; total bigint := 0; q int;
begin
  if tg_op = 'UPDATE' then
    if not (select private.is_admin()) then raise exception 'forbidden'; end if;
    new.items := old.items; new.order_id := old.order_id; new.user_id := old.user_id; new.refund_amount := old.refund_amount;
    return new;
  end if;
  for e in select * from jsonb_array_elements(new.items) loop
    select oi.id, oi.title, oi.size, oi.unit_price, oi.quantity into it
      from public.order_items oi where oi.id = (e->>'id')::uuid and oi.order_id = new.order_id;
    if it.id is null then raise exception 'bad item'; end if;
    q := least(greatest(coalesce((e->>'qty')::int, 1), 1), it.quantity);
    r := r || jsonb_build_object('id', it.id, 'title', it.title, 'size', it.size, 'price', it.unit_price, 'qty', q);
    total := total + it.unit_price * q;
  end loop;
  if jsonb_array_length(r) = 0 then raise exception 'no items'; end if;
  new.items := r; new.refund_amount := total; new.status := 'requested'; new.admin_note := null;
  return new;
end $$;
create trigger returns_fill before insert or update on public.returns for each row execute function private.return_fill();

create policy "own read" on public.returns for select to authenticated using (user_id = (select auth.uid()) or (select private.is_admin()));
create policy "own create" on public.returns for insert to authenticated with check (user_id = (select auth.uid()) and (select private.can_return(order_id)));
create policy "admin update" on public.returns for update to authenticated using ((select private.is_admin())) with check ((select private.is_admin()));
alter publication supabase_realtime add table public.returns;

-- 3) Rasmlar: sharhlar — ochiq; qaytarish — faqat egasi va admin. Har kim faqat o'z papkasiga (uid/...) yuklaydi
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types) values
  ('reviews', 'reviews', true, 5242880, array['image/webp', 'image/jpeg', 'image/png']),
  ('returns', 'returns', false, 5242880, array['image/webp', 'image/jpeg', 'image/png']);
create policy "reviews own upload" on storage.objects for insert to authenticated
  with check (bucket_id = 'reviews' and (storage.foldername(name))[1] = (select auth.uid())::text);
create policy "returns own upload" on storage.objects for insert to authenticated
  with check (bucket_id = 'returns' and (storage.foldername(name))[1] = (select auth.uid())::text);
create policy "returns own read" on storage.objects for select to authenticated
  using (bucket_id = 'returns' and ((storage.foldername(name))[1] = (select auth.uid())::text or (select private.is_admin())));
