-- Trigger funksiyasini API orqali chaqirib bo'lmasin.
revoke execute on function public.handle_new_user() from public, anon, authenticated;
-- is_admin() RLS uchun kerak, lekin API'da ochiq bo'lmasligi uchun private schema'ga ko'chiriladi.
create schema if not exists private;
grant usage on schema private to anon, authenticated;
alter function public.is_admin() set schema private;
