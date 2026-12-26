# ENZO — an AI sales agent for an Uzbek fashion store

ENZO is a full e-commerce platform (catalog, cart, Click/Payme/Uzum payments, delivery, admin) with an **AI sales agent** built in.
The agent talks to customers on the website and in Telegram, in Uzbek (Latin *and* Cyrillic), Russian and English — including the mixed-script messages people actually write — finds products in the live catalog, recommends sizes and hands over a ready cart.

**[Live site](https://enzo-eight-fawn.vercel.app/uz)** · **[Telegram bot](https://t.me/Enzo_ClothingShop_bot)** · **[Demo video (72 s)](docs/demo/enzo-demo.mp4)** · [Agent docs (uz)](docs/AGENT.md)

[![ENZO demo](docs/demo/enzo-demo.gif)](docs/demo/enzo-demo.mp4)

## Why

Most shops in Uzbekistan sell through chats. A customer writes *"салом, bu kurtka 42 razmer bormi?"* and someone answers every message by hand.
A general chatbot can't do that job: it doesn't know the shop's stock, prices or sizes, and it can't put anything in a cart.
The ENZO agent sits inside the store, so every answer comes from the real catalog.

## What the agent does

| | |
|---|---|
| **Finds products** | Hybrid search (embeddings + keyword stems) over the live catalog. Understands budgets ("500 minggacha"), seasons ("qishga issiq"), "something cheaper" (price sort), gender only when the customer says it. |
| **Answers in the customer's script** | Cyrillic in → Cyrillic out, Russian in → Russian out. Checked on every eval case. |
| **Recommends sizes** | From height/weight or body measurements, against each product's size chart, and says that it's an estimate. |
| **Builds a cart** | `create_cart_link` checks stock for the exact variant; the customer gets a "go to cart" button. Address and payment are entered on the site — card data never goes through the chat. |
| **Knows its limits** | Hands the conversation to a manager (Telegram notification) for complaints or anything it can't do. Never invents products, prices or discount codes. |
| **Order status** | For a signed-in customer, reads their own orders. |

Owners get an admin page (`/admin/agent`) with the funnel *conversation → product shown → cart link → cart opened*, hand-offs, latency, tokens and full transcripts.

## Measured, not guessed

Every change is checked against an eval harness: 33 scripted conversations in 8 groups (search, budget, size, checkout, policy, hand-off, safety, stock), played against the real model.
Each conversation gets **automatic checks** — reply language, every price in the reply must come from a tool, no raw links, required/forbidden tools, products match category/gender/budget/size — plus an **LLM judge** with a per-case rubric.

| Stage | Pass rate | What changed |
|---|---|---|
| Baseline | 63% (19/30) | — |
| Agent + harness fixes | 93% (28/30) | Strict reply-language rule; nearest real option when the budget is too low; judge sees full tool output |
| Judge rubric clarified | 97% (29/30) | One cross-sell suggestion is allowed by store policy |
| Live Telegram check, catalog synced | 97% (31/32) | No guessing the customer's gender; cheapest real fallback inside the search tool; keyword fallback when embedding quota runs out |
| Winter search + sizes | 94% (31/33) | Warm/light inference from materials, `price_asc` sort, size from measurements; both failures passed on re-run |

Latest full run (`gemini-3.5-flash-lite`, free tier): invented prices **0**, reply language **100%**, product constraints **100%**, cost **~$0.0017 per conversation**, latency p50 3.9 s / p90 17 s (free-tier queueing and retries included).
33 cases is a small set and an LLM judge is noisy (±1–2 cases) — the numbers are a regression signal, not a benchmark.

## Architecture

```mermaid
flowchart LR
  W["Web chat<br/>Next.js 16 · AI SDK UI"] --> S
  T["Telegram bot<br/>webhook · photos · buttons"] --> S
  S["features/agent/server.ts<br/>catalog cache · rate limit · transcripts · hand-off"] --> A
  A["@enzo/agent<br/>ToolLoopAgent + tools"] --> Q["Hybrid search<br/>768-d embeddings + stems<br/>Latin ↔ Cyrillic"]
  A --> M["LLM<br/>Gemini / any AI Gateway model"]
  Q --> D[("Supabase<br/>catalog · stock · orders<br/>agent_embeddings · agent_runs")]
  S --> D
  E["Eval harness<br/>33 cases · checks + judge"] --> A
```

Design choices worth reading in the code:

- **One agent, many channels.** `packages/agent` has no framework dependency; the web route, the Telegram webhook and the eval runner all create the same `ToolLoopAgent` with a channel-specific style line.
- **Tool-grounded honesty.** The prompt forbids product names, prices or links that didn't come from a tool, and the eval checks it mechanically (`unknownPrices`, `noRawLinks`).
- **Search for how Uzbeks type.** Cyrillic is transliterated to Latin, Uzbek suffixes are stemmed, and warmth is inferred from materials so "winter jacket" doesn't return a denim jacket ([`search.ts`](packages/agent/src/search.ts)).
- **Free-tier friendly.** Product embeddings are cached in Postgres by a hash of model + text, so a deploy or cold start re-embeds nothing; only changed products are embedded. When a quota runs out, search degrades to keywords instead of failing.
- **Provider-agnostic.** `resolveModel` uses the Vercel AI Gateway when a key is present and calls Gemini directly otherwise — swapping to a paid model is an env var, not a code change.
- **Privacy.** Transcripts and metrics are admin-only (RLS); IPs are stored only as hashes; rate limits per IP and per Telegram user.

## Stack

Next.js 16 (App Router, cache components) · React 19 · Tailwind 4 · AI SDK 7 · Gemini (`@ai-sdk/google`) / Vercel AI Gateway · Supabase (Postgres, Auth, RLS, Realtime) · Telegram Bot API · Turborepo · Vercel.

## Repository

```
apps/web          Next.js storefront, admin, courier app, API routes (/api/agent, /api/telegram)
packages/agent    the sales agent: tools, hybrid search, size logic, evals
packages/core     shared logic and translations (uz, uz-Cyrl, ru, en)
packages/db       Supabase migrations
docs/             AGENT.md (agent details, uz), PLAN.md, demo video
```

## Running locally

```bash
cp apps/web/.env.example apps/web/.env.local   # fill in Supabase keys and GOOGLE_GENERATIVE_AI_API_KEY
npm install && npm run dev
```

```bash
cd packages/agent
npm test                                        # unit tests
npm run eval -- --model google/gemini-3.5-flash-lite --judge google/gemini-3.5-flash-lite --concurrency 2
```

Agent env vars, Telegram webhook setup and the eval CLI are described in [docs/AGENT.md](docs/AGENT.md).

## Store setup (uz)

### Backend
- Buyurtma: `public.place_order(address)` — qoldiqni qulflab tekshiradi, kamaytiradi va buyurtma yaratadi. Bekor qilinsa qoldiq qaytadi.
- Admin qilish (Supabase SQL Editor): `update public.profiles set role = 'admin' where id = (select id from auth.users where email = '<email>');`
- Kuryer qo'shish: `insert into public.couriers (id, full_name, phone) values ('<user id>', '<ism>', '<telefon>');`

### Auth (Supabase Dashboard → Authentication)
- Telefon (SMS): Providers → Phone, SMS provayder (Twilio / Vonage yoki Send SMS hook orqali Eskiz.uz).
- Google: Providers → Google, Google Cloud'dan Client ID/Secret; Redirect URL: `<sayt>/auth/callback`.
- Telegram: @BotFather'da bot, `/setdomain` bilan sayt domeni; `.env`ga `TELEGRAM_BOT_TOKEN`, `NEXT_PUBLIC_TELEGRAM_BOT_USERNAME`, `SUPABASE_SERVICE_ROLE_KEY`.

### To'lov va yetkazish
Kabinetlarda ko'rsatiladigan webhook manzillari (`NEXT_PUBLIC_SITE_URL` = sayt domeni):
- Payme: `POST /api/pay/payme` — kalit `PAYME_KEY`, test uchun `PAYME_TEST=true`
- Click: `POST /api/pay/click/prepare` va `/api/pay/click/complete`
- Uzum: `POST /api/pay/uzum/{check,create,confirm,reverse,status}`

Naqd/terminal buyurtma va onlayn to'langan buyurtma uchun yetkazish yozuvi avtomatik yaratiladi.
Kuryer `/[lang]/courier` sahifasida holatni o'zgartiradi; mijoz `/orders` da real vaqtda ko'radi.
Kuryerni biriktirish: `update deliveries set courier_id = '<uuid>' where order_id = '<order>';`
Yetkazish narxi: `delivery_zones` jadvali (`'*'` = boshqa viloyatlar).

---

Product photos are demo placeholders. Built by [@husseinrakhmat](https://github.com/husseinrakhmat).
