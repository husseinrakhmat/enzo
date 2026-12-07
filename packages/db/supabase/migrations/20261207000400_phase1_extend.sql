-- 1-bosqich: i18n, yosh guruhi, chegirmalar, to'lovlar, kuryerlar, o'lchamlar, sodiqlik, bildirishnomalar.
create type public.age_group as enum ('baby', 'kids', 'teen', 'adult');
create type public.payment_method as enum ('cash', 'card_terminal', 'click', 'payme', 'uzum');
create type public.payment_status as enum ('pending', 'paid', 'failed', 'refunded');
create type public.delivery_status as enum ('assigned', 'picked_up', 'on_the_way', 'delivered', 'failed');
create type public.discount_kind as enum ('percent', 'fixed');
create type public.alert_kind as enum ('back_in_stock', 'price_drop');

create domain public.locale as text check (value in ('uz', 'uz-Cyrl', 'ru', 'en'));

-- Profil kengaytmasi
alter table public.profiles
  add column locale public.locale not null default 'uz',
  add column telegram_id bigint unique,
  add column referral_code text unique default substr(md5(gen_random_uuid()::text), 1, 8),
  add column referred_by uuid references public.profiles (id) on delete set null;
create index on public.profiles (referred_by);

-- Katalog kengaytmasi
alter table public.products
  add column age_group public.age_group not null default 'adult',
  add column compare_at_price bigint check (compare_at_price >= 0); -- eski narx (chegirma ko'rsatish)
alter table public.product_variants add column compare_at_price bigint check (compare_at_price >= 0);
create index on public.products (gender, age_group);

create table public.product_translations (
  product_id uuid not null references public.products (id) on delete cascade,
  locale public.locale not null,
  title text not null,
  description text,
  primary key (product_id, locale)
);
create table public.category_translations (
  category_id uuid not null references public.categories (id) on delete cascade,
  locale public.locale not null,
  name text not null,
  primary key (category_id, locale)
);

-- O'lcham jadvallari va oila a'zolarining o'lchamlari (o'lcham tavsiyasi uchun)
create table public.size_charts (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  gender public.gender not null,
  age_group public.age_group not null,
  rows jsonb not null -- [{"size":"M","chest":[96,100],"waist":[80,84],"height":[170,176]}]
);
alter table public.products add column size_chart_id uuid references public.size_charts (id) on delete set null;
create index on public.products (size_chart_id);

create table public.body_profiles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  name text not null, -- "Men", "O'g'lim", "Onam"
  gender public.gender not null,
  birth_year smallint check (birth_year between 1900 and 2100),
  height_cm smallint, weight_kg smallint, chest_cm smallint, waist_cm smallint, hips_cm smallint, foot_cm numeric(4,1),
  fit text check (fit in ('slim', 'regular', 'loose')),
  created_at timestamptz not null default now()
);
create index on public.body_profiles (user_id);

-- Aksiyalar va promokodlar
create table public.promotions (
  id uuid primary key default gen_random_uuid(),
  code text unique, -- null = avtomatik aksiya
  title text not null,
  kind public.discount_kind not null,
  value bigint not null check (value > 0),
  min_order bigint not null default 0,
  category_id uuid references public.categories (id) on delete cascade,
  product_id uuid references public.products (id) on delete cascade,
  starts_at timestamptz not null default now(),
  ends_at timestamptz,
  usage_limit int,
  used_count int not null default 0,
  active boolean not null default true,
  created_at timestamptz not null default now(),
  check (kind <> 'percent' or value <= 100)
);
create index on public.promotions (active, starts_at, ends_at);
create index on public.promotions (category_id);
create index on public.promotions (product_id);

-- Buyurtma kengaytmasi
alter table public.orders
  add column subtotal bigint,
  add column discount_total bigint not null default 0,
  add column delivery_fee bigint not null default 0,
  add column payment_method public.payment_method not null default 'cash',
  add column promotion_id uuid references public.promotions (id) on delete set null,
  add column locale public.locale not null default 'uz';
create index on public.orders (promotion_id);

create table public.payments (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders (id) on delete cascade,
  method public.payment_method not null,
  status public.payment_status not null default 'pending',
  amount bigint not null check (amount >= 0),
  provider_txn_id text,
  raw jsonb not null default '{}',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (method, provider_txn_id)
);
create index on public.payments (order_id);
create trigger payments_touch before update on public.payments for each row execute function public.touch_updated_at();

-- Kuryerlar va yetkazish (jonli kuzatish)
create table public.couriers (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text not null,
  phone text not null,
  active boolean not null default true,
  created_at timestamptz not null default now()
);

create function private.is_courier() returns boolean language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.couriers where id = (select auth.uid()) and active);
$$;

create table public.deliveries (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null unique references public.orders (id) on delete cascade,
  courier_id uuid references public.couriers (id) on delete set null,
  status public.delivery_status not null default 'assigned',
  lat double precision,
  lng double precision,
  eta timestamptz,
  updated_at timestamptz not null default now()
);
create index on public.deliveries (courier_id, status);
create trigger deliveries_touch before update on public.deliveries for each row execute function public.touch_updated_at();

-- Sodiqlik (keshbek) va bildirishnomalar
create table public.loyalty_ledger (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users (id) on delete cascade,
  delta int not null,
  reason text not null, -- purchase | referral | redeem | manual
  order_id uuid references public.orders (id) on delete set null,
  created_at timestamptz not null default now()
);
create index on public.loyalty_ledger (user_id, created_at desc);
create index on public.loyalty_ledger (order_id);

create table public.stock_alerts (
  user_id uuid not null references auth.users (id) on delete cascade,
  variant_id uuid not null references public.product_variants (id) on delete cascade,
  kind public.alert_kind not null,
  notified_at timestamptz,
  created_at timestamptz not null default now(),
  primary key (user_id, variant_id, kind)
);
create index on public.stock_alerts (variant_id, kind) where notified_at is null;

-- RLS
alter table public.product_translations enable row level security;
alter table public.category_translations enable row level security;
alter table public.size_charts enable row level security;
alter table public.body_profiles enable row level security;
alter table public.promotions enable row level security;
alter table public.payments enable row level security;
alter table public.couriers enable row level security;
alter table public.deliveries enable row level security;
alter table public.loyalty_ledger enable row level security;
alter table public.stock_alerts enable row level security;

create policy "public read" on public.product_translations for select using (true);
create policy "public read" on public.category_translations for select using (true);
create policy "public read" on public.size_charts for select using (true);
create policy "public read active" on public.promotions for select using ((active and code is null) or (select private.is_admin()));
create policy "admin write" on public.product_translations for all to authenticated using ((select private.is_admin())) with check ((select private.is_admin()));
create policy "admin write" on public.category_translations for all to authenticated using ((select private.is_admin())) with check ((select private.is_admin()));
create policy "admin write" on public.size_charts for all to authenticated using ((select private.is_admin())) with check ((select private.is_admin()));
create policy "admin write" on public.promotions for all to authenticated using ((select private.is_admin())) with check ((select private.is_admin()));
create policy "admin all" on public.couriers for all to authenticated using ((select private.is_admin())) with check ((select private.is_admin()));
create policy "courier self read" on public.couriers for select to authenticated using (id = (select auth.uid()));

create policy "own rows" on public.body_profiles for all to authenticated using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));
create policy "own rows" on public.stock_alerts for all to authenticated using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));
create policy "own read" on public.loyalty_ledger for select to authenticated using (user_id = (select auth.uid()) or (select private.is_admin()));
create policy "own read" on public.payments for select to authenticated using (
  (select private.is_admin()) or exists (select 1 from public.orders o where o.id = order_id and o.user_id = (select auth.uid()))
);
create policy "read" on public.deliveries for select to authenticated using (
  (select private.is_admin()) or courier_id = (select auth.uid())
  or exists (select 1 from public.orders o where o.id = order_id and o.user_id = (select auth.uid()))
);
create policy "courier update" on public.deliveries for update to authenticated
  using (courier_id = (select auth.uid()) and (select private.is_courier()))
  with check (courier_id = (select auth.uid()));
create policy "admin write" on public.deliveries for all to authenticated using ((select private.is_admin())) with check ((select private.is_admin()));

-- Profilda role/telegram_id/referral'ni mijoz o'zi o'zgartira olmasin: faqat ruxsat etilgan ustunlar.
revoke update on public.profiles from authenticated;
grant update (full_name, phone, style_prefs, locale) on public.profiles to authenticated;

alter publication supabase_realtime add table public.deliveries;
