create table if not exists products (
  id text primary key default gen_random_uuid()::text,
  name text not null,
  price integer not null check (price >= 0),
  category text not null,
  tags text[] not null default '{}',
  image text not null,
  created_at timestamptz not null default now()
);
create index if not exists products_tags_idx on products using gin (tags);
alter table products enable row level security;
create policy "products are public" on products for select using (true);
-- Realtime: narx/qoldiq o'zgarishlari jonli yetib boradi.
alter publication supabase_realtime add table products;
