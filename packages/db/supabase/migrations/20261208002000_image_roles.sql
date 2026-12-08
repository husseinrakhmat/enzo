-- Mahsulot rasmlari vazifasi: bosh sahifa bo'limlari shu rol bo'yicha rasm tanlaydi
--   front    — oldi (majburiy: usiz mahsulot sotuvga chiqmaydi)
--   back     — orqasi (Latest: 360° aylanuvchi karta)
--   cutout   — fonsiz (aksessuarlar, Showroom)
--   on_model — modelda (Lookbook)
--   gallery  — qo'shimcha
create type public.image_role as enum ('front', 'back', 'cutout', 'on_model', 'gallery');
alter table public.product_images
  add column role public.image_role not null default 'gallery',
  add column width int,
  add column height int;

-- Mavjud suratlar: sort 0 → oldi, body-* → modelda (placeholder'lar gallery bo'lib qoladi)
update public.product_images set role = 'on_model' where url like '/showcase/body-%';
update public.product_images i set role = 'front'
where sort = 0 and url not like 'https://placehold%' and role = 'gallery'
  and not exists (select 1 from public.product_images j where j.product_id = i.product_id and j.role = 'front');

create unique index product_images_one_role on public.product_images (product_id, role) where role <> 'gallery';

-- Sotuvga chiqarish (status → active) uchun oldi rasmi shart
create function private.require_front() returns trigger language plpgsql security definer set search_path = '' as $$
begin
  if new.status = 'active' and (tg_op = 'INSERT' or old.status is distinct from 'active')
     and not exists (select 1 from public.product_images where product_id = new.id and role = 'front') then
    raise exception 'front_image_required';
  end if;
  return new;
end $$;
create trigger products_require_front before insert or update of status on public.products
  for each row execute function private.require_front();

-- Sotuvdagi mahsulotning oldi rasmini o'chirib bo'lmaydi (faqat almashtirish)
create function private.keep_front() returns trigger language plpgsql security definer set search_path = '' as $$
begin
  if old.role = 'front' and exists (select 1 from public.products where id = old.product_id and status = 'active')
     and not exists (select 1 from public.product_images where product_id = old.product_id and role = 'front' and id <> old.id) then
    raise exception 'front_image_required';
  end if;
  return old;
end $$;
create trigger product_images_keep_front before delete on public.product_images
  for each row execute function private.keep_front();

-- Storage: ommaviy o'qish, faqat admin yozadi; faqat webp, 5 MB gacha
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('products', 'products', true, 5242880, array['image/webp']) on conflict (id) do nothing;
create policy "products admin insert" on storage.objects for insert to authenticated
  with check (bucket_id = 'products' and (select private.is_admin()));
create policy "products admin update" on storage.objects for update to authenticated
  using (bucket_id = 'products' and (select private.is_admin()));
create policy "products admin delete" on storage.objects for delete to authenticated
  using (bucket_id = 'products' and (select private.is_admin()));
create policy "products admin select" on storage.objects for select to authenticated
  using (bucket_id = 'products' and (select private.is_admin()));
