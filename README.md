# ENZO — AI tavsiyali kiyim do'koni

Stack: Next.js 16 (App Router) · TypeScript · Tailwind · Supabase (Postgres, Auth, Realtime) · AI SDK + Vercel AI Gateway.

```bash
cp .env.example .env.local   # kalitlar bo'sh bo'lsa demo rejim ishlaydi
npm install && npm run dev
```

Tuzilma: har bir funksiya `src/features/<nom>/` ichida (ui + service + repository), umumiy narsalar `src/lib/`. Baza migratsiyalari `supabase/migrations/`.

## Backend
- Buyurtma: `public.place_order(address)` — savatdagi variantlarni qulflab, qoldiqni tekshiradi, kamaytiradi va buyurtma yaratadi. Bekor qilinsa qoldiq avtomatik qaytadi.
- Admin qilish (Supabase SQL Editor): `update public.profiles set role = 'admin' where id = (select id from auth.users where email = '<email>');`
