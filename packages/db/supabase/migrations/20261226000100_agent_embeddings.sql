-- AI agent qidiruvi uchun mahsulot embeddinglari keshi.
-- Kalit: mahsulot matni + model xeshi. Matn o'zgarmasa vektor qayta hisoblanmaydi:
-- har deploy yoki sovuq startda butun katalog embedding qilinmaydi (Gemini bepul limiti tejaladi).
create table if not exists public.agent_embeddings (
  hash text primary key,
  slug text not null,
  model text not null,
  embedding real[] not null,
  created_at timestamptz not null default now()
);
create index if not exists agent_embeddings_slug_idx on public.agent_embeddings (slug);

alter table public.agent_embeddings enable row level security;
-- Siyosat yo'q: faqat service role (server) o'qiydi va yozadi.
