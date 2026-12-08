import { locales, type Locale } from "@enzo/core/i18n";
import { showcaseSeed } from "@/features/showcase/seed";

// Do'kon (katalog, mahsulot sahifasi, Showroom) uchun yagona manba.
// Matn tartibi: [uz, uz-Cyrl, ru, en]. Narx/qoldiq Supabase ulangan bo'lsa repository.ts'da ustidan yoziladi.
export type Gender = "men" | "women" | "kids" | null;
export type Age = "baby" | "kids" | "teen" | "adult" | "senior";
export type Cat = "shirts" | "knit" | "outer" | "bottoms" | "acc";
export const CATS: Cat[] = ["shirts", "knit", "outer", "bottoms", "acc"];
export const SIZES = ["XS", "S", "M", "L", "XL"];

export type ShopItem = {
  slug: string; title: string; description: string; material: string; color: string; hex: string;
  cat: Cat; gender: Gender; age?: Age; badge: "new" | "hit" | null;
  price: number; compare: number | null;
  image: string; back: string | null; body: string | null;
  cutout: string | null; // fonsiz surat — maneken uchun
  variants: { id: string; size: string | null; stock: number }[];
  rating: number; reviews: number; sku: string;
};

type L4 = readonly [string, string, string, string];
const bottoms: { slug: string; price: number; image: string; sizes: string[]; title: L4; description: L4; material: L4; color: L4 }[] = [
  { slug: "krem-keng-shim", price: 549000, image: "/showcase/12-cream-trouser.webp", sizes: ["S", "M", "L"],
    title: ["Krem keng shim", "Крем кенг шим", "Кремовые широкие брюки", "Cream Wide-Leg Trousers"],
    description: ["Baland belli, burmali keng shim — yengil va ko'rkam.", "Баланд белли, бурмали кенг шим — енгил ва кўркам.", "Широкие брюки с высокой посадкой и защипами — лёгкие и выразительные.", "High-waisted pleated wide-leg trousers — light and graceful."],
    material: ["Paxta va zig'ir", "Пахта ва зиғир", "Хлопок и лён", "Cotton and linen"], color: ["Krem", "Крем", "Кремовый", "Cream"] },
  { slug: "grafit-klassik-shim", price: 599000, image: "/showcase/13-charcoal-trouser.webp", sizes: ["M", "L", "XL"],
    title: ["Grafit klassik shim", "Графит классик шим", "Классические брюки графит", "Charcoal Tailored Trousers"],
    description: ["To'g'ri bichimli klassik shim — ofis va kechki uchrashuvlar uchun.", "Тўғри бичимли классик шим — офис ва кечки учрашувлар учун.", "Классические брюки прямого кроя — для офиса и вечера.", "Straight-cut tailored trousers — for the office and evenings."],
    material: ["Jun aralash", "Жун аралаш", "Шерстяная смесь", "Wool blend"], color: ["Grafit", "Графит", "Графит", "Charcoal"] },
  { slug: "qora-keng-shim", price: 489000, image: "/showcase/14-black-trouser.webp", sizes: ["S", "M", "L"],
    title: ["Qora keng shim", "Қора кенг шим", "Чёрные широкие брюки", "Black Relaxed Trousers"],
    description: ["Erkin tushadigan qora shim — har qanday ustki kiyim bilan mos.", "Эркин тушадиган қора шим — ҳар қандай устки кийим билан мос.", "Свободные чёрные брюки — подходят к любой верхней одежде.", "Relaxed black trousers — pair with any layer."],
    material: ["Viskoza aralash", "Вискоза аралаш", "Смесь вискозы", "Viscose blend"], color: ["Qora", "Қора", "Чёрный", "Black"] },
  { slug: "och-jinsi", price: 529000, image: "/showcase/15-light-jeans.webp", sizes: ["S", "M", "L"],
    title: ["Och rang jinsi", "Оч ранг жинси", "Светлые джинсы", "Light Wash Jeans"],
    description: ["To'g'ri bichimli och jinsi — dam olish kunlari uchun.", "Тўғри бичимли оч жинси — дам олиш кунлари учун.", "Светлые джинсы прямого кроя — для выходных.", "Straight light-wash jeans — for the weekend."],
    material: ["100% paxta denim", "100% пахта деним", "100% хлопковый деним", "100% cotton denim"], color: ["Och ko'k", "Оч кўк", "Светло-голубой", "Light blue"] },
];

const META: Record<string, { cat: Cat; hex: string; gender?: "men" | "women"; badge?: "new" | "hit" }> = {
  "qora-oversize-koylak": { cat: "shirts", hex: "#1f1f1d", gender: "women", badge: "new" },
  "oq-oversize-koylak": { cat: "shirts", hex: "#f4f2ec", gender: "women", badge: "new" },
  "zaytun-ustki-koylak": { cat: "shirts", hex: "#5d6447", gender: "men" },
  "jun-trikotaj-sviter": { cat: "knit", hex: "#8d8c88", gender: "men" },
  "orma-kardigan": { cat: "knit", hex: "#e6dcc6", gender: "women", badge: "new" },
  "ogir-paxta-xudi": { cat: "knit", hex: "#b9b8b4", gender: "women" },
  "uzun-jun-palto": { cat: "outer", hex: "#232321", gender: "men", badge: "hit" },
  "hajmli-bluzon": { cat: "outer", hex: "#c8bfae", gender: "women" },
  "erkin-jun-pidjak": { cat: "outer", hex: "#3b3b3a", gender: "women" },
  "klassik-trench": { cat: "outer", hex: "#d9cdb4", gender: "women", badge: "hit" },
  "denim-trucker-kurtka": { cat: "outer", hex: "#4f6c8e", gender: "men" },
  "krem-keng-shim": { cat: "bottoms", hex: "#e8e0cf" },
  "grafit-klassik-shim": { cat: "bottoms", hex: "#45464a" },
  "qora-keng-shim": { cat: "bottoms", hex: "#1c1c1c" },
  "och-jinsi": { cat: "bottoms", hex: "#9fb6cf" },
  "kumush-zanjir-bilaguzuk": { cat: "acc", hex: "#c9cbcf" },
  "tolqin-uzuk": { cat: "acc", hex: "#d4d6da" },
  "charm-kamar": { cat: "acc", hex: "#151412" },
  "kumush-marjon": { cat: "acc", hex: "#cfd1d4" },
  "kashemir-sharf": { cat: "acc", hex: "#c2b29a" },
};

// Chegirmalar (migratsiya 20261208001000 bilan bir xil)
export const SALE: Record<string, number> = {
  "uzun-jun-palto": 2490000, "klassik-trench": 1990000, "hajmli-bluzon": 1690000, "erkin-jun-pidjak": 1290000,
  "denim-trucker-kurtka": 899000, "zaytun-ustki-koylak": 829000, "ogir-paxta-xudi": 599000,
};

const hash = (s: string) => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);
const vars = (slug: string, sizes: string[]) =>
  sizes.length ? sizes.map((size, k) => ({ id: `${slug}-${size}`, size, stock: (hash(slug) + k * 5) % 9 === 0 ? 0 : 3 + ((hash(slug) >> k) % 14) })) : [{ id: `${slug}-one`, size: null, stock: 12 }];

export function buildShop(locale: Locale): ShopItem[] {
  const li = locales.indexOf(locale);
  const base = (slug: string, cat: Cat) => {
    const m = META[slug], h = hash(slug);
    return {
      hex: m?.hex ?? "#ccc", cat, gender: m?.gender ?? null, badge: m?.badge ?? null, compare: SALE[slug] ?? null,
      rating: Math.round((4.5 + (h % 5) / 10) * 10) / 10, reviews: 18 + (h % 230), sku: `EN-${(h % 90000 + 10000).toString(36).toUpperCase()}`,
    };
  };
  return [
    ...showcaseSeed.map((p) => {
      const cat = META[p.slug]?.cat ?? (p.kind === "accessory" ? "acc" : "shirts");
      const acc = p.kind === "accessory";
      return {
        slug: p.slug, title: p.title[li], description: p.description[li], material: p.material[li], color: p.color[li],
        price: p.price, image: acc ? p.image.replace(/\.webp$/, "-cut.webp") : p.image,
        back: acc ? null : p.image.replace(/\.webp$/, "-back.webp"), body: p.body ?? null, cutout: p.image.replace(/\.webp$/, "-cut.webp"),
        variants: vars(p.slug, [...p.sizes]), ...base(p.slug, cat),
      } satisfies ShopItem;
    }),
    ...bottoms.map((p) => ({
      slug: p.slug, title: p.title[li], description: p.description[li], material: p.material[li], color: p.color[li],
      price: p.price, image: p.image, back: null, body: null, cutout: p.image.replace(/\.webp$/, "-cut.webp"), variants: vars(p.slug, p.sizes), ...base(p.slug, "bottoms"),
    } satisfies ShopItem)),
  ];
}

// Showroom obrazlari: model surati (fonsiz) + undagi buyumlar
export type LookDef = { id: string; name: string; model: string; slugs: string[] };
export const LOOKS: LookDef[] = [
  { id: "01", name: "Midnight Ease", model: "/looks/body-01-cut.webp", slugs: ["qora-oversize-koylak", "qora-keng-shim", "kumush-marjon"] },
  { id: "02", name: "City Coat", model: "/looks/body-02-cut.webp", slugs: ["uzun-jun-palto", "qora-keng-shim", "tolqin-uzuk"] },
  { id: "03", name: "Stone Weekend", model: "/looks/body-03-cut.webp", slugs: ["hajmli-bluzon", "krem-keng-shim", "charm-kamar"] },
  { id: "04", name: "Crisp Line", model: "/looks/body-04-cut.webp", slugs: ["oq-oversize-koylak", "qora-keng-shim", "kumush-zanjir-bilaguzuk"] },
  { id: "05", name: "Soft Grey", model: "/looks/body-05-cut.webp", slugs: ["jun-trikotaj-sviter", "grafit-klassik-shim", "kashemir-sharf"] },
  { id: "06", name: "Studio Tailor", model: "/looks/body-06-cut.webp", slugs: ["erkin-jun-pidjak", "grafit-klassik-shim", "kumush-marjon"] },
  { id: "07", name: "Trench Morning", model: "/looks/body-07-cut.webp", slugs: ["klassik-trench", "krem-keng-shim", "charm-kamar"] },
  { id: "08", name: "Olive Field", model: "/looks/body-08-cut.webp", slugs: ["zaytun-ustki-koylak", "krem-keng-shim", "kashemir-sharf"] },
  { id: "09", name: "Cloud Day", model: "/looks/body-09-cut.webp", slugs: ["ogir-paxta-xudi", "och-jinsi", "tolqin-uzuk"] },
  { id: "10", name: "Blue Hour", model: "/looks/body-10-cut.webp", slugs: ["denim-trucker-kurtka", "qora-keng-shim", "charm-kamar"] },
  { id: "11", name: "Ecru Knit", model: "/looks/body-11-cut.webp", slugs: ["orma-kardigan", "och-jinsi", "kumush-zanjir-bilaguzuk"] },
];

// DEMO sharhlar: haqiqiy sharhlar jadvali ulanmaguncha dizaynni ko'rsatish uchun. Ishga tushirishdan oldin almashtiring.
export const DEMO_REVIEWS: { name: string; stars: number; months: number; title: L4; text: L4 }[] = [
  { name: "Malika R.", stars: 5, months: 1, title: ["Juda chiroyli!", "Жуда чиройли!", "Просто великолепно!", "Absolutely stunning!"],
    text: ["Bichimi aynan rasmdagidek, mato yumshoq. Har kiyganimda maqtov eshitaman.", "Бичими айнан расмдагидек, мато юмшоқ. Ҳар кийганимда мақтов эшитаман.", "Крой точно как на фото, ткань мягкая. Каждый раз слышу комплименты.", "The cut is exactly as pictured and the fabric is soft. I get compliments every time."] },
  { name: "Jasur T.", stars: 5, months: 2, title: ["Sifati zo'r", "Сифати зўр", "Отличное качество", "Great quality"],
    text: ["O'lchami to'g'ri keldi, tikuvlari puxta. Yetkazish ham tez bo'ldi.", "Ўлчами тўғри келди, тикувлари пухта. Етказиш ҳам тез бўлди.", "Размер подошёл, швы аккуратные. Доставка тоже была быстрой.", "True to size with neat seams. Delivery was quick too."] },
  { name: "Dilnoza A.", stars: 4, months: 3, title: ["Kundalik uchun ideal", "Кундалик учун идеал", "Идеально на каждый день", "Perfect for every day"],
    text: ["Hamma narsa bilan mos tushadi. Bir o'lcham kattaroq olsam ham bo'lardi.", "Ҳамма нарса билан мос тушади. Бир ўлчам каттароқ олсам ҳам бўларди.", "Сочетается со всем. Можно было взять на размер больше.", "Goes with everything. I could have sized up once."] },
  { name: "Sardor K.", stars: 5, months: 4, title: ["Narxiga arziydi", "Нархига арзийди", "Стоит своих денег", "Worth every sum"],
    text: ["Mato og'ir va sifatli, yuvilgandan keyin ham shaklini saqlaydi.", "Мато оғир ва сифатли, ювилгандан кейин ҳам шаклини сақлайди.", "Плотная качественная ткань, держит форму после стирки.", "Heavy, quality fabric that keeps its shape after washing."] },
  { name: "Nigora S.", stars: 5, months: 5, title: ["Yana buyurtma beraman", "Яна буюртма бераман", "Закажу ещё", "Ordering again"],
    text: ["Rangi jonli, qadoqlash ham chiroyli edi. Boshqa rangini ham olaman.", "Ранги жонли, қадоқлаш ҳам чиройли эди. Бошқа рангини ҳам оламан.", "Цвет живой, упаковка красивая. Возьму и другой цвет.", "The colour is rich and the packaging was lovely. Getting another colour."] },
];
export const reviewsFor = (locale: Locale) => {
  const li = locales.indexOf(locale);
  return DEMO_REVIEWS.map((r) => ({ name: r.name, stars: r.stars, months: r.months, title: r.title[li], text: r.text[li] }));
};
