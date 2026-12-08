import type { Locale } from "@enzo/core/i18n";
import type { Product, ProductCardData } from "./types";

// Supabase ulanmagan muhit (masalan, CI yoki lokal) uchun demo ma'lumot — haqiqiy vitrina suratlari bilan.
type Seed = Omit<Product, "name"> & { names: Record<Locale, string>; compare_at_price: number | null };
const seed: Seed[] = [
  // Birinchi uchtasi — "Yangi" bo'limi (orqa surati bor kiyimlar)
  { id: "p1", slug: "orma-kardigan", price: 589000, compare_at_price: null, tags: ["casual", "winter", "warm"], image: "/showcase/11-ecru-cardigan.webp",
    names: { uz: "To'qima kardigan", "uz-Cyrl": "Тўқима кардиган", ru: "Вязаный кардиган", en: "Ecru knit cardigan" } },
  { id: "p2", slug: "oq-oversize-koylak", price: 359000, compare_at_price: null, tags: ["formal", "office", "summer"], image: "/showcase/04-white-shirt.webp",
    names: { uz: "Oq oversize ko'ylak", "uz-Cyrl": "Оқ оверсайз кўйлак", ru: "Белая оверсайз рубашка", en: "White oversized shirt" } },
  { id: "p3", slug: "qora-oversize-koylak", price: 389000, compare_at_price: null, tags: ["casual", "office"], image: "/showcase/01-black-shirt.webp",
    names: { uz: "Qora oversize ko'ylak", "uz-Cyrl": "Қора оверсайз кўйлак", ru: "Чёрная оверсайз рубашка", en: "Black oversized shirt" } },
  // Chegirmadagilar
  { id: "p4", slug: "uzun-jun-palto", price: 1890000, compare_at_price: 2490000, tags: ["winter", "formal", "warm"], image: "/showcase/02-black-coat.webp",
    names: { uz: "Uzun jun palto", "uz-Cyrl": "Узун жун пальто", ru: "Длинное шерстяное пальто", en: "Long wool coat" } },
  { id: "p5", slug: "klassik-trench", price: 1490000, compare_at_price: 1990000, tags: ["spring", "women", "formal"], image: "/showcase/07-cream-trench.webp",
    names: { uz: "Klassik trench", "uz-Cyrl": "Классик тренч", ru: "Классический тренч", en: "Classic trench coat" } },
  { id: "p6", slug: "hajmli-bluzon", price: 1290000, compare_at_price: 1690000, tags: ["casual", "spring"], image: "/showcase/03-stone-blouson.webp",
    names: { uz: "Hajmli bluzon", "uz-Cyrl": "Ҳажмли блузон", ru: "Объёмный блузон", en: "Stone blouson" } },
  { id: "p7", slug: "erkin-jun-pidjak", price: 990000, compare_at_price: 1290000, tags: ["formal", "office"], image: "/showcase/06-charcoal-blazer.webp",
    names: { uz: "Erkin jun pidjak", "uz-Cyrl": "Эркин жун пиджак", ru: "Свободный шерстяной пиджак", en: "Relaxed wool blazer" } },
  { id: "p8", slug: "denim-trucker-kurtka", price: 699000, compare_at_price: 899000, tags: ["casual", "spring"], image: "/showcase/10-denim-jacket.webp",
    names: { uz: "Denim kurtka", "uz-Cyrl": "Деним куртка", ru: "Джинсовая куртка", en: "Denim trucker jacket" } },
  { id: "p9", slug: "zaytun-ustki-koylak", price: 629000, compare_at_price: 829000, tags: ["casual", "spring"], image: "/showcase/08-olive-overshirt.webp",
    names: { uz: "Zaytun ustki ko'ylak", "uz-Cyrl": "Зайтун устки кўйлак", ru: "Оливковая рубашка-куртка", en: "Olive overshirt" } },
  { id: "p10", slug: "ogir-paxta-xudi", price: 459000, compare_at_price: 599000, tags: ["casual", "sport", "kids"], image: "/showcase/09-grey-hoodie.webp",
    names: { uz: "Paxta xudi", "uz-Cyrl": "Пахта худи", ru: "Хлопковое худи", en: "Heavy cotton hoodie" } },
  { id: "p11", slug: "jun-trikotaj-sviter", price: 549000, compare_at_price: null, tags: ["winter", "warm"], image: "/showcase/05-grey-knit.webp",
    names: { uz: "Jun trikotaj sviter", "uz-Cyrl": "Жун трикотаж свитер", ru: "Шерстяной свитер", en: "Grey wool knit" } },
];

export const seedProducts = (locale: Locale): Product[] =>
  seed.map((p) => ({ id: p.id, slug: p.slug, price: p.price, tags: p.tags, image: p.image, name: p.names[locale] }));

export const seedCards = (locale: Locale): ProductCardData[] =>
  seed.map((p) => ({ id: p.id, slug: p.slug, title: p.names[locale], price: p.price, compare_at_price: p.compare_at_price, image: p.image, back: p.image.replace(/\.webp$/, "-back.webp") }));
