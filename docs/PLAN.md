# ENZO — mahsulot rejasi

## Qarorlar (2026-12-07)
- Model: faqat o'z brendi (ENZO), marketplace emas.
- Auditoriya: 1–80 yosh, erkak/ayol/bola; har qanday narx, chegirmalar.
- Tillar: o'zbek (lotin), o'zbek (kirill), rus, ingliz.
- To'lov: naqd, terminal (kuryerda), Click, Payme, Uzum.
- Yetkazish: o'z kuryerlari.
- AI: stilist chat, o'xshash kiyimlar, o'lcham tavsiyasi, virtual try-on, shaxsiy lenta.
- Kanallar: web → Telegram bot → mobil ilova.

## Arxitektura
API-first: biznes logika bazada (RPC) va umumiy paketda, web/bot/mobil uni qayta ishlatadi.
Monorepo (Turborepo): `apps/web` (Next.js), `apps/bot` (Telegram), `apps/mobile` (Expo), `packages/core` (logika, tiplar), `packages/db` (migratsiya, tiplar).

## Bazaga qo'shiladiganlar
- i18n: `*_translations` jadvallari (uz-Latn, uz-Cyrl, ru, en).
- Yosh guruhi (baby, kids, teen, adult), chegirma narxi (`compare_at_price`), aksiya va promokodlar.
- To'lovlar: `payments` (provider, holat, webhook), to'lov usuli enum.
- Kuryerlar: `couriers`, yetkazish topshiriqlari, jonli joylashuv (Realtime).
- O'lcham jadvallari va mijoz o'lchamlari (o'lcham tavsiyasi uchun).

## Bosqichlar
1. **Poydevor**: monorepo, i18n, Auth (telefon OTP + Google + Telegram), admin roli, schema kengaytmasi.
2. **Do'kon**: katalog/filtr/qidiruv, mahsulot sahifasi, savat, checkout, buyurtmalar tarixi.
3. **To'lov va yetkazish**: Click/Payme/Uzum, naqd/terminal, kuryer paneli, buyurtmani jonli kuzatish.
4. **Admin panel**: mahsulot/variant/rasm, aksiyalar, buyurtmalar, kuryerlar, analitika.
5. **AI**: embeddinglar → o'xshash kiyimlar va shaxsiy lenta → stilist chat → o'lcham tavsiyasi → virtual try-on.
6. **Telegram bot**: katalog, buyurtma, holat bildirishnomalari.
7. **Mobil ilova** (Expo).

## Qo'shimcha g'oyalar
- "Obrazni to'ldir" — AI bir kiyimga mos to'liq kiyim to'plamini yig'adi.
- Rasm bo'yicha qidiruv — mijoz rasm yuklaydi, o'xshashini topadi.
- Ob-havoga qarab tavsiya (Toshkentda bugun +3°C → issiq kiyimlar).
- Narx tushdi / qayta keldi bildirishnomasi (Telegram orqali).
- Keshbek ballari, sovg'a kartalari, referal dasturi.
- Rasmli sharhlar, qaytarish (return) jarayoni.
- Admin uchun AI: mahsulot tavsifini yozish va 4 tilga avtomatik tarjima.
