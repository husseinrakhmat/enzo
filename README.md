# ENZO — AI tavsiyali kiyim do'koni

Monorepo (npm workspaces + Turborepo):
- `apps/web` — Next.js 16 sayt (4 til: `/uz`, `/uz-Cyrl`, `/ru`, `/en`)
- `packages/core` — umumiy logika va tarjimalar (web, Telegram bot, mobil ilova uchun)
- `packages/db` — Supabase migratsiyalari (`supabase/migrations`)

Reja: [docs/PLAN.md](docs/PLAN.md)

```bash
cp apps/web/.env.example apps/web/.env.local   # qiymatlarni to'ldiring
npm install && npm run dev
```

## Backend
- Buyurtma: `public.place_order(address)` — qoldiqni qulflab tekshiradi, kamaytiradi va buyurtma yaratadi. Bekor qilinsa qoldiq qaytadi.
- Admin qilish (Supabase SQL Editor): `update public.profiles set role = 'admin' where id = (select id from auth.users where email = '<email>');`
- Kuryer qo'shish: `insert into public.couriers (id, full_name, phone) values ('<user id>', '<ism>', '<telefon>');`

## Auth sozlash (Supabase Dashboard → Authentication)
- Telefon (SMS): Providers → Phone, SMS provayder (Twilio / Vonage yoki Send SMS hook orqali Eskiz.uz).
- Google: Providers → Google, Google Cloud'dan Client ID/Secret; Redirect URL: `<sayt>/auth/callback`.
- Telegram: @BotFather'da bot, `/setdomain` bilan sayt domeni; `.env`ga `TELEGRAM_BOT_TOKEN`, `NEXT_PUBLIC_TELEGRAM_BOT_USERNAME`, `SUPABASE_SERVICE_ROLE_KEY`.
