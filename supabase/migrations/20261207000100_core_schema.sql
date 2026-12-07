-- ENZO core schema: katalog, variantlar, savat, buyurtma, sharh, AI signallari.
create extension if not exists vector with schema extensions;
create extension if not exists pg_trgm with schema extensions;

create type public.user_role as enum ('customer', 'admin');
create type public.product_status as enum ('draft', 'active', 'archived');
create type public.gender as enum ('men', 'women', 'unisex', 'kids');
create type public.order_status as enum ('pending', 'paid', 'shipped', 'delivered', 'cancelled', 'refunded');
create type public.event_type as enum ('view', 'click', 'add_to_cart', 'wishlist', 'purchase', 'search');

-- updated_at uchun umumiy trigger
create function public.touch_updated_at() returns trigger language plpgsql set search_path = '' as $$
begin new.updated_at = now(); return new; end $$;

-- Profillar (auth.users bilan 1:1)
create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text,
  phone text,
  role public.user_role not null default 'customer',
  style_prefs jsonb not null default '{}', -- o'lcham, sevimli ranglar, uslub
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create function public.is_admin() returns boolean language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.profiles where id = (select auth.uid()) and role = 'admin');
$$;

create function public.handle_new_user() returns trigger language plpgsql security definer set search_path = '' as $$
begin insert into public.profiles (id, full_name) values (new.id, new.raw_user_meta_data ->> 'full_name'); return new; end $$;
create trigger on_auth_user_created after insert on auth.users for each row execute function public.handle_new_user();

-- Katalog
create table public.brands (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  slug text not null unique,
  created_at timestamptz not null default now()
);

create table public.categories (
  id uuid primary key default gen_random_uuid(),
  parent_id uuid references public.categories (id) on delete set null,
  name text not null,
  slug text not null unique,
  sort int not null default 0
);
create index on public.categories (parent_id);

create table public.products (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  description text,
  brand_id uuid references public.brands (id) on delete set null,
  category_id uuid references public.categories (id) on delete set null,
  gender public.gender not null default 'unisex',
  base_price bigint not null check (base_price >= 0), -- so'm
  currency char(3) not null default 'UZS',
  status public.product_status not null default 'draft',
  tags text[] not null default '{}',
  attributes jsonb not null default '{}', -- material, mavsum, fason...
  embedding extensions.vector(1536), -- AI tavsiya uchun
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index on public.products (category_id);
create index on public.products (brand_id);
create index on public.products (status, created_at desc);
create index on public.products using gin (tags);
create index on public.products using gin (title extensions.gin_trgm_ops);
create index on public.products using hnsw (embedding extensions.vector_cosine_ops);
create trigger products_touch before update on public.products for each row execute function public.touch_updated_at();

create table public.product_variants (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products (id) on delete cascade,
  sku text not null unique,
  size text,
  color text,
  price bigint check (price >= 0), -- null bo'lsa base_price
  stock int not null default 0 check (stock >= 0),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (product_id, size, color)
);
create index on public.product_variants (product_id);
create trigger variants_touch before update on public.product_variants for each row execute function public.touch_updated_at();

create table public.product_images (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products (id) on delete cascade,
  url text not null,
  alt text,
  sort int not null default 0
);
create index on public.product_images (product_id, sort);

-- Foydalanuvchi ma'lumotlari
create table public.addresses (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  label text,
  region text not null,
  city text not null,
  line1 text not null,
  phone text,
  is_default boolean not null default false,
  created_at timestamptz not null default now()
);
create index on public.addresses (user_id);

create table public.cart_items (
  user_id uuid not null references auth.users (id) on delete cascade,
  variant_id uuid not null references public.product_variants (id) on delete cascade,
  quantity int not null check (quantity between 1 and 99),
  added_at timestamptz not null default now(),
  primary key (user_id, variant_id)
);
create index on public.cart_items (variant_id);

create table public.wishlist_items (
  user_id uuid not null references auth.users (id) on delete cascade,
  product_id uuid not null references public.products (id) on delete cascade,
  added_at timestamptz not null default now(),
  primary key (user_id, product_id)
);
create index on public.wishlist_items (product_id);

-- Buyurtmalar (faqat server yaratadi; narx snapshot saqlanadi)
create table public.orders (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete restrict,
  status public.order_status not null default 'pending',
  total bigint not null check (total >= 0),
  currency char(3) not null default 'UZS',
  shipping_address jsonb not null,
  payment_ref text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index on public.orders (user_id, created_at desc);
create index on public.orders (status);
create trigger orders_touch before update on public.orders for each row execute function public.touch_updated_at();

create table public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders (id) on delete cascade,
  variant_id uuid references public.product_variants (id) on delete set null,
  title text not null,
  size text,
  color text,
  unit_price bigint not null check (unit_price >= 0),
  quantity int not null check (quantity > 0)
);
create index on public.order_items (order_id);
create index on public.order_items (variant_id);

create table public.reviews (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products (id) on delete cascade,
  user_id uuid not null references auth.users (id) on delete cascade,
  rating smallint not null check (rating between 1 and 5),
  body text,
  created_at timestamptz not null default now(),
  unique (product_id, user_id)
);
create index on public.reviews (user_id);

-- AI signallari (tavsiya uchun xatti-harakatlar)
create table public.user_events (
  id bigint generated always as identity primary key,
  user_id uuid references auth.users (id) on delete cascade,
  session_id text,
  type public.event_type not null,
  product_id uuid references public.products (id) on delete cascade,
  meta jsonb not null default '{}',
  created_at timestamptz not null default now()
);
create index on public.user_events (user_id, created_at desc);
create index on public.user_events (product_id, type);

-- RLS
alter table public.profiles enable row level security;
alter table public.brands enable row level security;
alter table public.categories enable row level security;
alter table public.products enable row level security;
alter table public.product_variants enable row level security;
alter table public.product_images enable row level security;
alter table public.addresses enable row level security;
alter table public.cart_items enable row level security;
alter table public.wishlist_items enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;
alter table public.reviews enable row level security;
alter table public.user_events enable row level security;

create policy "own profile read" on public.profiles for select to authenticated using (id = (select auth.uid()) or (select public.is_admin()));
create policy "own profile update" on public.profiles for update to authenticated using (id = (select auth.uid())) with check (id = (select auth.uid()) and role = 'customer');

create policy "public read" on public.brands for select using (true);
create policy "public read" on public.categories for select using (true);
create policy "public read active" on public.products for select using (status = 'active' or (select public.is_admin()));
create policy "public read" on public.product_variants for select using (true);
create policy "public read" on public.product_images for select using (true);
create policy "public read" on public.reviews for select using (true);

create policy "admin write" on public.brands for all to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));
create policy "admin write" on public.categories for all to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));
create policy "admin write" on public.products for all to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));
create policy "admin write" on public.product_variants for all to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));
create policy "admin write" on public.product_images for all to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));

create policy "own rows" on public.addresses for all to authenticated using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));
create policy "own rows" on public.cart_items for all to authenticated using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));
create policy "own rows" on public.wishlist_items for all to authenticated using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));
create policy "own review write" on public.reviews for insert to authenticated with check (user_id = (select auth.uid()));
create policy "own review update" on public.reviews for update to authenticated using (user_id = (select auth.uid()));
create policy "own review delete" on public.reviews for delete to authenticated using (user_id = (select auth.uid()));

create policy "own orders read" on public.orders for select to authenticated using (user_id = (select auth.uid()) or (select public.is_admin()));
create policy "own order items read" on public.order_items for select to authenticated using (
  exists (select 1 from public.orders o where o.id = order_id and (o.user_id = (select auth.uid()) or (select public.is_admin())))
);
create policy "insert own events" on public.user_events for insert to authenticated with check (user_id = (select auth.uid()));

-- Realtime: narx va qoldiq o'zgarishlari, buyurtma statusi jonli
alter publication supabase_realtime add table public.product_variants, public.orders;
