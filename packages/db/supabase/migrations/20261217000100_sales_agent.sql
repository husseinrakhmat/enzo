-- AI sotuvchi agent: suhbatlar (web va Telegram) va har bir javob bo'yicha o'lchovlar.
-- Yozish faqat serverdan (service role); admin panel o'qiydi.

create table public.agent_conversations (
  id uuid primary key default gen_random_uuid(),
  channel text not null check (channel in ('web', 'telegram')),
  external_id text not null, -- web: brauzerdagi suhbat id, telegram: chat id
  user_id uuid references auth.users (id) on delete set null,
  locale public.locale not null default 'uz',
  status text not null default 'open' check (status in ('open', 'handoff', 'closed')),
  customer jsonb not null default '{}', -- telegram: ism va username
  messages jsonb not null default '[]',
  cart_opened_at timestamptz, -- mijoz agent bergan savat havolasini ochdi
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (channel, external_id)
);
create index agent_conversations_updated on public.agent_conversations (updated_at desc);

create table public.agent_runs (
  id bigint generated always as identity primary key,
  conversation_id uuid not null references public.agent_conversations (id) on delete cascade,
  model text not null,
  input_tokens int,
  output_tokens int,
  latency_ms int,
  tools text[] not null default '{}',
  products_shown int not null default 0,
  cart_link boolean not null default false,
  handoff boolean not null default false,
  error text,
  client_hash text, -- IP xeshi: suiiste'molga qarshi cheklov uchun (IP o'zi saqlanmaydi)
  created_at timestamptz not null default now()
);
create index agent_runs_created on public.agent_runs (created_at desc);
create index agent_runs_client on public.agent_runs (client_hash, created_at desc);
create index agent_runs_conversation on public.agent_runs (conversation_id);

alter table public.agent_conversations enable row level security;
alter table public.agent_runs enable row level security;
create policy "admin read" on public.agent_conversations for select to authenticated using ((select private.is_admin()));
create policy "admin read" on public.agent_runs for select to authenticated using ((select private.is_admin()));
