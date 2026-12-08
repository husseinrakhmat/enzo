-- Montaj qilingan suratlarni rollarga bog'lash (orqa va fonsiz fayllar public/showcase'da bor)
insert into public.product_images (product_id, url, alt, sort, role)
select product_id, regexp_replace(url, '\.webp$', '-back.webp'), alt, 2, 'back'
from public.product_images where role = 'front' and url ~ '^/showcase/[0-9]+-[a-z-]+\.webp$'
on conflict do nothing;
delete from public.product_images where role = 'back' and url ~ '^/showcase/1[2-5]-'; -- shimlarning orqa surati yo'q
insert into public.product_images (product_id, url, alt, sort, role)
select product_id, regexp_replace(url, '\.webp$', '-cut.webp'), alt, 3, 'cutout'
from public.product_images where role = 'front' and url ~ '^/showcase/acc-[0-9]+-[a-z-]+\.webp$'
on conflict do nothing;

-- Bosh sahifa/katalog: rasm = oldi (role front), orqa = back; oldi rasmsiz mahsulot chiqmaydi
create or replace function public.search_products(p_locale text default 'uz', p_query text default null, p_category text default null,
  p_gender public.gender default null, p_age public.age_group default null, p_min bigint default null, p_max bigint default null,
  p_sort text default 'new', p_limit integer default 24, p_offset integer default 0)
returns jsonb language sql stable set search_path = '' as $$
  with cat as (
    select c.id from public.categories c
    where c.slug = p_category or c.parent_id = (select id from public.categories where slug = p_category)
  ), q as (
    select nullif(replace(replace(trim(p_query), '%', ''), '_', ''), '') as v
  ), base as (
    select p.id, p.slug, coalesce(t.title, p.title) as title, p.base_price as price, p.compare_at_price, p.created_at, f.url as image,
      (select i.url from public.product_images i where i.product_id = p.id and i.role = 'back') as back
    from public.products p
    join public.product_images f on f.product_id = p.id and f.role = 'front'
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
        select id, slug, title, price, compare_at_price, image, back from base
        order by case when p_sort = 'price_asc' then price end asc,
                 case when p_sort = 'price_desc' then price end desc,
                 created_at desc
        limit least(p_limit, 100) offset p_offset
      ) x), '[]'::jsonb)
  );
$$;
