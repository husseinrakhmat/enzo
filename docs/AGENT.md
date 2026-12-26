# ENZO AI sotuvchi agent

Saytdagi chat va Telegram botda mijozlarga kiyim tanlab beradigan, o'lcham aytadigan va savatni tayyorlab beradigan AI agent.
O'zbek (lotin va kirill), rus va ingliz tillarida, aralash tilda yozilgan xabarlarni ham tushunadi.

## Arxitektura

```
          Sayt chat (useChat, oqim)          Telegram (webhook)
                    │                               │
        apps/web/src/app/api/agent      apps/web/src/app/api/telegram
                    └──────────────┬────────────────┘
                     apps/web/src/features/agent/server.ts
                 (katalog, suhbatlarni saqlash, cheklov, menejer)
                                   │
                         packages/agent  (@enzo/agent)
         ToolLoopAgent + vositalar · gibrid qidiruv · o'lcham · evallar
                                   │
                Vercel AI Gateway (LLM + embedding) · Supabase
```

- **`packages/agent`**: freymvorkka bog'liq emas. Web, Telegram va kelajakdagi mobil ilova bitta agentdan foydalanadi.
- **Vositalar**: `search_products`, `get_product`, `recommend_size`, `create_cart_link`, `store_info`, `handoff_to_human` va mijoz tanilgan bo'lsa `my_orders`.
- **Gibrid qidiruv**: embedding (ma'no bo'yicha, tillararo) 70% va kalit so'z 30%. Kirill matn lotinga o'tkaziladi, o'zbekcha qo'shimchalar o'zak bo'yicha solishtiriladi. Katalog kichik bo'lgani uchun vektorlar xotirada saqlanadi.
- **Halollik**: agent faqat vositalar qaytargan mahsulot, narx va o'lchamni aytadi. Buyurtmani o'zi bermaydi: savat havolasini yaratadi, mijoz manzil va to'lovni saytda kiritadi. Karta ma'lumotlari chatga tushmaydi.
- **Saqlash**: `agent_conversations` (suhbat matni, holat, savat ochilgan vaqt) va `agent_runs` (model, tokenlar, kechikish, vositalar, xato). Ikkala jadvalni faqat admin o'qiy oladi (RLS).
- **Cheklov**: bitta IP soatiga 40 ta javob, Telegram foydalanuvchisi 60 ta. IP o'zi saqlanmaydi, faqat uning xeshi.

## Sozlash

`apps/web/.env.local`:

| O'zgaruvchi | Vazifasi |
|---|---|
| `AI_GATEWAY_API_KEY` (yoki kartasiz: `GOOGLE_GENERATIVE_AI_API_KEY`) | Vercel AI Gateway kaliti (Vercel'da OIDC orqali avtomatik) |
| `AI_AGENT_MODEL` | Standart: `anthropic/claude-sonnet-5.5` |
| `AI_EMBEDDING_MODEL` | Standart: `google/gemini-embedding-001` |
| `SUPABASE_SERVICE_ROLE_KEY` | Suhbatlar va o'lchovlarni saqlash uchun |
| `TELEGRAM_BOT_TOKEN` | @BotFather bergan token |
| `TELEGRAM_WEBHOOK_SECRET` | Kamida 16 belgili tasodifiy satr |
| `TELEGRAM_ADMIN_CHAT_ID` | "Menejer kerak" xabarlari boradigan chat (botga `/chatid` yozib bilib olinadi) |

Telegram webhook'ni ulash (bir marta, sayt joylangandan keyin):

```bash
curl -X POST -H "x-setup-secret: $TELEGRAM_WEBHOOK_SECRET" https://<sayt>/api/telegram/setup
```

Marshrut webhook'ni server tomonida o'rnatadi (`NEXT_PUBLIC_SITE_URL` + `/api/telegram`), shuning uchun bot tokeni terminalga chiqmaydi. Javobda `getWebhookInfo` natijasi qaytadi.

## Evallar

`packages/agent/evals`: 30 ta test suhbat, 8 guruhda (qidiruv, byudjet, o'lcham, buyurtma, qoidalar, menejer, xavfsizlik, qoldiq).
Har bir suhbat haqiqiy model bilan o'ynaladi va ikki xil tekshiriladi:

- **Avtomatik tekshiruvlar**: javob tili mijoz tiliga mosmi, javobdagi har bir narx vositalardan kelganmi (o'ylab topilgan narx = xato), kerakli vosita chaqirilganmi, taqiqlangani chaqirilmaganmi, tavsiya qilingan mahsulotlar kategoriya, jins, byudjet va o'lchamga mosmi.
- **LLM hakam**: har bir holatning mezoni bo'yicha baho beradi.

```bash
cd packages/agent
npm test                                   # unit testlar (qidiruv, o'lcham, normalizatsiya)
npm run eval:catalog                       # katalog nusxasini yangilash (SUPABASE_URL, SUPABASE_KEY)
npm run eval -- --model anthropic/claude-sonnet-5.5          # AI Gateway orqali
npm run eval -- --model anthropic/claude-haiku-5.5 --only checkout
# Kartasiz: GOOGLE_GENERATIVE_AI_API_KEY bilan Gemini bepul darajasi
npm run eval -- --model google/gemini-3.5-flash-lite --judge google/gemini-3.5-flash-lite --concurrency 2
```

Natija `evals/results/<model>.json` fayliga yoziladi: umumiy o'tish foizi, har bir tekshiruv bo'yicha foiz, p50 va p90 kechikish, bitta suhbat narxi (USD) va guruhlar kesimida natija.

### Natijalar (2026-12-17, `gemini-3.5-flash-lite`, hakam ham shu model)

| Bosqich | O'tdi | Nima o'zgardi |
|---|---|---|
| Boshlang'ich | 63% (19/30) | — |
| Eval tuzatildi | — | Hakam vositalarning to'liq natijasini (material, rang, jins, yetkazish shartlari) ko'radi; mijozning o'zi aytgan summa va havoladagi raqamlar "soxta narx" sanalmaydi; valyuta so'zi tilni belgilamaydi |
| Agent tuzatildi | 93% (28/30) | Javob tili qat'iy mijozning oxirgi xabariga bog'landi (misollar bilan); byudjet yetmasa eng yaqin haqiqiy variant narxi bilan ko'rsatiladi; o'lcham taxminiy ekani aytiladi; mahsulot faqat vosita maydonlari bilan tasvirlanadi |
| Hakam mezoni aniqlandi | 97% (29/30) | Do'kon qoidasi bo'yicha bitta qo'shimcha mahsulot taklifi xato emas |
| Jonli Telegram tekshiruvi (2026-12-20) | **97% (31/32)** | Model mijoz jinsini o'zicha taxmin qilib, jins filtrini qo'yayotgan edi: endi filtr faqat mijoz aytganda qo'yiladi, qo'yilsa ham boshqa jinsdagi aniq mosliklar qaytariladi. Byudjetga hech narsa sig'masa, vosita eng arzon haqiqiy variantlarni o'zi qaytaradi. Embedding limiti tugasa, qidiruv kalit so'z bilan davom etadi. Qo'shimcha taklif faqat vosita topgan mahsulotdan. **Eval katalogi tuzatildi:** u bazadan to'g'ridan-to'g'ri olingani uchun saytda ko'rinmaydigan 12 ta mahsulotni (asosiy rasmi yo'q) ham o'z ichiga olgan edi; endi sayt bilan bir xil (70 ta). Yangi holatlar: `search-no-gender`, `search-hidden-product` |
| Qishki kurtka va o'lcham (2026-12-26) | **94% (31/33)**, keyin ikkala xato ham alohida qayta yugurishda o'tdi | Qidiruv kiyim issiq yoki yengilligini material va nomdan aniqlaydi (jun, flis, puxovik — issiq; denim, zig'ir, ipak, trench — yengil): qishki so'rovda yengil kiyim pastga tushadi, kartada `warmth` maydoni bor. `search_products` ga `sort: "price_asc"` qo'shildi ("arzonrog'i"). O'lchov berilsa, agent mahsulot so'ramasdan darhol `recommend_size` ni chaqiradi. Katalogga 12 ta mahsulot rasmi qo'shildi (82 ta) |

Barcha avtomatik tekshiruvlar: o'ylab topilgan narx 0, kerakli vosita 100%, mahsulot cheklovlari 100%, til 97%.
Bitta suhbat narxi pullik tarif bo'yicha ~$0.0016. Kechikish (p50 ~12 s) bepul darajadagi navbat va qayta urinishlarni ham o'z ichiga oladi.

Cheklovlar: 33 holat kichik to'plam, LLM hakam esa har safar biroz farqli baho beradi. Oxirgi to'liq yugurish 94% (31/33): bitta holat bepul limit tufayli ishlamadi, bittasi (`size-ru-measure`) agent ko'rsatmasi bilan tuzatildi va o'lcham guruhi qayta yugurishda 3/3 o'tdi.
Gemini bepul darajasida kuniga 500 ta generatsiya so'rovi bor va u saytdagi bot bilan umumiy: to'liq eval ~140 so'rov sarflaydi.
Gemini bepul darajasida embedding uchun daqiqasiga 100 so'rov limiti bor. Shuning uchun katalog vektorlari (768 o'lchamli) bazadagi `agent_embeddings` jadvalida keshlanadi: deploy yoki sovuq start katalogni qayta embedding qilmaydi, faqat matni o'zgargan mahsulot hisoblanadi (evallarda — `evals/.cache/`). Limit baribir tugasa, qidiruv bir daqiqa kalit so'z bilan ishlaydi.

## Admin panel

`/uz/admin/agent` sahifasida:
- voronka: suhbat → mahsulot ko'rsatildi → savat havolasi → savat ochildi;
- menejerga o'tkazilgan suhbatlar, o'rtacha javob vaqti, tokenlar va vositalar statistikasi;
- har bir suhbatning to'liq matni.
