# ENZO — AI tavsiyali kiyim do'koni

Stack: Next.js 16 (App Router) · TypeScript · Tailwind · Supabase (Postgres, Auth, Realtime) · AI SDK + Vercel AI Gateway.

```bash
cp .env.example .env.local   # kalitlar bo'sh bo'lsa demo rejim ishlaydi
npm install && npm run dev
```

Tuzilma: har bir funksiya `src/features/<nom>/` ichida (ui + service + repository), umumiy narsalar `src/lib/`. Baza migratsiyalari `supabase/migrations/`.
