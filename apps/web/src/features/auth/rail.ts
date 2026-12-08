import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import type { Locale } from "@enzo/core/i18n";
import { getShop } from "@/features/shop/repository";
import type { Cat, ShopItem } from "@/features/shop/data";

export type RailItem = { slug: string; title: string; price: number; compare: number | null; image: string; back: string | null; hex: string; color: string };
export type Rail = { season: 0 | 1 | 2 | 3; year: number; items: RailItem[] };

// Shim/aksessuarlar ilgichga osilmaydi (suratlarida ilmoq yo'q). Mavsum (Toshkent vaqti): 0 qish, 1 bahor, 2 yoz, 3 kuz — shu mavsumga mos turkumlar oldinda turadi
const SEASON_CATS: Record<number, Cat[]> = { 0: ["outer", "knit"], 1: ["outer", "shirts"], 2: ["shirts", "knit"], 3: ["knit", "outer", "shirts"] };
const seasonOf = (d: Date) => ([0, 0, 1, 1, 1, 2, 2, 2, 3, 3, 3, 0] as const)[Number(new Intl.DateTimeFormat("en", { month: "numeric", timeZone: "Asia/Tashkent" }).format(d)) - 1];

/**
 * Login sahifasidagi ilgich: do'kondagi faol, qoldig'i bor kiyimlar.
 * Tartib: mavsum turkumi → yangi → chegirmada → qolganlari. Admin mahsulot qo'shsa/tugasa — ilgich o'zi yangilanadi.
 */
export async function getRail(locale: Locale): Promise<Rail> {
  "use cache";
  cacheLife("hours");
  cacheTag("products");
  const now = new Date();
  const season = seasonOf(now);
  const shop = await getShop(locale);
  const fits = SEASON_CATS[season];
  const score = (i: ShopItem) => (fits.includes(i.cat) ? 4 - fits.indexOf(i.cat) : 0) * 10 + (i.badge === "new" ? 6 : 0) + (i.compare ? 3 : 0);
  const items = shop
    .filter((i) => i.cat !== "acc" && i.cat !== "bottoms" && i.variants.some((v) => v.stock > 0))
    .map((i, n) => ({ i, s: score(i), n }))
    .sort((a, b) => b.s - a.s || a.n - b.n)
    .slice(0, 11)
    .map(({ i }) => ({ slug: i.slug, title: i.title, price: i.price, compare: i.compare, image: i.cutout ?? i.image, back: i.back, hex: i.hex, color: i.color }));
  return { season, year: now.getFullYear(), items };
}
