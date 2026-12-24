# ENZO — AI-Assisted Clothing Store

An online store for a single clothing brand, built for the Uzbek market: four languages, local payment providers, its own couriers, and AI features that help shoppers put outfits together.

![ENZO home page](docs/screens/enzo-home.png)

**Stack:** Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS 4 · Supabase (Postgres, Auth, Realtime) · Vercel AI SDK · ONNX Runtime Web · Zod · Turborepo

## Features
**Shopping**
- Catalog, search, product pages, wishlist, cart and checkout
- Order history with live delivery status (Supabase Realtime)
- Photo reviews and a return request flow
- 4 languages: Uzbek (Latin), Uzbek (Cyrillic), Russian, English (`/uz`, `/uz-Cyrl`, `/ru`, `/en`)
- Sign in with email link, Google or Telegram

**AI**
- **Stylist:** describe what you need and get matching products from the catalog
- **Look builder:** builds one complete outfit (top, bottom, optional outer layer, accessories) for an occasion; the model returns structured output validated with Zod, out-of-stock items are removed, and a keyword fallback works without an API key
- **2D mannequin:** a silhouette drawn from the shopper's height and measurements, used for size suggestions
- **AI sales agent:** one agent for the site chat and a Telegram bot that searches the catalog (hybrid embedding and keyword search), recommends sizes and prepares a cart link; it only quotes products and prices its tools return, and never places orders itself ([docs/AGENT.md](docs/AGENT.md))
- **Background removal for product photos:** runs in the admin's browser with an open-source model (ormbg) on ONNX Runtime Web, cached after the first load

**Payments and delivery**
- Payme, Click and Uzum webhooks (`/api/pay/...`), plus cash or card terminal on delivery
- Courier panel to update delivery status; delivery prices by region

**Admin panel**
- Products and images, promotions, orders, couriers and returns

## Architecture
API-first: business rules live in the database and in shared packages, so the website, the Telegram bot and a planned mobile app can reuse them. For example, `place_order()` is a Postgres function that locks stock, checks it, decrements it and creates the order in one transaction.

```
apps/web         Next.js storefront, admin and courier panel
packages/core    shared logic and translations (web, bot, mobile)
packages/db      Supabase SQL migrations (schema, RLS, functions)
packages/agent   AI sales agent shared by the site chat and the Telegram bot
docs/            product plan and screenshots
```

## Run locally
```bash
cp apps/web/.env.example apps/web/.env.local   # fill in the values you need
npm install
npm run dev                                    # http://localhost:3000
```
With empty Supabase keys the site runs on a demo catalog, and without an AI key the recommendations fall back to tag matching.

## Roadmap
Mobile app (Expo), similar-item search and size recommendations. See [docs/PLAN.md](docs/PLAN.md).

## What I learned
Keeping critical logic like stock and orders inside Postgres functions, integrating local payment providers through webhooks, and getting reliable structured output from an LLM with a schema plus a non-AI fallback.

<details>
<summary>Setup notes (Uzbek)</summary>

#### Backend
- Buyurtma: `public.place_order(address)` — qoldiqni qulflab tekshiradi, kamaytiradi va buyurtma yaratadi. Bekor qilinsa qoldiq qaytadi.
- Admin qilish (Supabase SQL Editor): `update public.profiles set role = 'admin' where id = (select id from auth.users where email = '<email>');`
- Kuryer qo'shish: `insert into public.couriers (id, full_name, phone) values ('<user id>', '<ism>', '<telefon>');`

#### Auth sozlash (Supabase Dashboard → Authentication)
- Telefon (SMS): Providers → Phone, SMS provayder (Twilio / Vonage yoki Send SMS hook orqali Eskiz.uz).
- Google: Providers → Google, Google Cloud'dan Client ID/Secret; Redirect URL: `<sayt>/auth/callback`.
- Telegram: @BotFather'da bot, `/setdomain` bilan sayt domeni; `.env`ga `TELEGRAM_BOT_TOKEN`, `NEXT_PUBLIC_TELEGRAM_BOT_USERNAME`, `SUPABASE_SERVICE_ROLE_KEY`.

#### To'lov va yetkazish (3-bosqich)
Kabinetlarda ko'rsatiladigan webhook manzillari (`NEXT_PUBLIC_SITE_URL` = sayt domeni):
- Payme: `POST /api/pay/payme` — kalit `PAYME_KEY`, test uchun `PAYME_TEST=true`
- Click: `POST /api/pay/click/prepare` va `/api/pay/click/complete`
- Uzum: `POST /api/pay/uzum/{check,create,confirm,reverse,status}`

Naqd/terminal buyurtma va onlayn to'langan buyurtma uchun yetkazish yozuvi avtomatik yaratiladi.
Kuryer `/[lang]/courier` sahifasida holatni o'zgartiradi; mijoz `/orders` da real vaqtda ko'radi.
Kuryerni biriktirish (admin panel 4-bosqichda): `update deliveries set courier_id = '<uuid>' where order_id = '<order>';`
Yetkazish narxi: `delivery_zones` jadvali (`'*'` = boshqa viloyatlar).
</details>
