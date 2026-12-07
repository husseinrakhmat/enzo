import type { Locale } from "@enzo/core/i18n";
import type { Product, ProductCardData } from "./types";

// Supabase ulanmagan muhit (masalan, CI) uchun demo ma'lumot — har bir til uchun nom.
const img = (bg: string, fg: string) =>
  `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 600"><rect width="480" height="600" fill="${bg}"/><path d="M170 150q70-40 140 0l60 50-30 60-30-20v250H170V240l-30 20-30-60z" fill="${fg}" opacity=".55"/></svg>`)}`;

type Seed = Omit<Product, "name"> & { names: Record<Locale, string>; compare_at_price: number | null };
const seed: Seed[] = [
  { id: "p1", slug: "oversize-oq-futbolka", price: 149000, compare_at_price: null, tags: ["casual", "summer"], image: img("#e9e4dc", "#c9bdaf"),
    names: { uz: "Oq oversize futbolka", "uz-Cyrl": "Оқ оверсайз футболка", ru: "Белая оверсайз футболка", en: "White oversized T-shirt" } },
  { id: "p2", slug: "klassik-oq-koylak", price: 289000, compare_at_price: null, tags: ["formal", "office"], image: img("#dfe5df", "#a7b8a7"),
    names: { uz: "Klassik oq ko'ylak", "uz-Cyrl": "Классик оқ кўйлак", ru: "Классическая белая рубашка", en: "Classic white shirt" } },
  { id: "p3", slug: "jun-palto", price: 1290000, compare_at_price: 1677000, tags: ["winter", "formal", "warm"], image: img("#d6dbd5", "#6b7f6e"),
    names: { uz: "Jun palto", "uz-Cyrl": "Жун пальто", ru: "Шерстяное пальто", en: "Wool coat" } },
  { id: "p4", slug: "oq-krossovka", price: 699000, compare_at_price: 909000, tags: ["casual", "sport"], image: img("#ece7e0", "#b5ab9f"),
    names: { uz: "Oq krossovka", "uz-Cyrl": "Оқ кроссовка", ru: "Белые кроссовки", en: "White sneakers" } },
  { id: "p5", slug: "denim-kurtka", price: 459000, compare_at_price: 597000, tags: ["casual", "spring"], image: img("#d9e0e4", "#8797a3"),
    names: { uz: "Denim kurtka", "uz-Cyrl": "Деним куртка", ru: "Джинсовая куртка", en: "Denim jacket" } },
  { id: "p6", slug: "ipak-yozgi-koylak", price: 389000, compare_at_price: 506000, tags: ["summer", "women"], image: img("#efe6df", "#c9a99a"),
    names: { uz: "Ipak yozgi ko'ylak", "uz-Cyrl": "Ипак ёзги кўйлак", ru: "Шёлковое летнее платье", en: "Silk summer dress" } },
  { id: "p7", slug: "trikotaj-sviter", price: 349000, compare_at_price: null, tags: ["winter", "warm"], image: img("#e4e1d8", "#9a9585"),
    names: { uz: "Trikotaj sviter", "uz-Cyrl": "Трикотаж свитер", ru: "Трикотажный свитер", en: "Knit sweater" } },
  { id: "p8", slug: "bolalar-xudi", price: 199000, compare_at_price: null, tags: ["kids", "casual"], image: img("#dde5e0", "#7f9a8a"),
    names: { uz: "Bolalar xudisi", "uz-Cyrl": "Болалар худиси", ru: "Детское худи", en: "Kids hoodie" } },
];

export const seedProducts = (locale: Locale): Product[] =>
  seed.map((p) => ({ id: p.id, slug: p.slug, price: p.price, tags: p.tags, image: p.image, name: p.names[locale] }));

export const seedCards = (locale: Locale): ProductCardData[] =>
  seed.map((p) => ({ id: p.id, slug: p.slug, title: p.names[locale], price: p.price, compare_at_price: p.compare_at_price, image: p.image }));
