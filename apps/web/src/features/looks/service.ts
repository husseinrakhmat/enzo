import "server-only";
import { generateText, Output } from "ai";
import { z } from "zod";
import { defaultModel, hasAi, resolveModel } from "@enzo/agent";
import type { Locale } from "@enzo/core/i18n";
import type { ShopItem } from "@/features/shop/data";
import { LIMIT, slotOf, type Slot } from "./slots";

export type Look = { name: string; items: { slug: string; reason: string }[] };

const language: Record<Locale, string> = { uz: "Uzbek (Latin script)", "uz-Cyrl": "Uzbek (Cyrillic script)", ru: "Russian", en: "English" };
const schema = z.object({ name: z.string().max(40), items: z.array(z.object({ slug: z.string(), reason: z.string().max(120) })).max(6) });

/** Qatlam cheklovlarini qo'llaydi va katalogda yo'q / tugagan buyumlarni olib tashlaydi */
function tidy(items: Look["items"], shop: ShopItem[]): Look["items"] {
  const by = new Map(shop.map((i) => [i.slug, i]));
  const used: Record<Slot, number> = { top: 0, outer: 0, bottom: 0, acc: 0 };
  return items.filter((x) => {
    const it = by.get(x.slug);
    if (!it || !it.variants.some((v) => v.stock > 0)) return false;
    const s = slotOf(it.cat);
    return ++used[s] <= LIMIT[s];
  });
}

export async function buildLook(query: string, shop: ShopItem[], locale: Locale, gender: "men" | "women" | null): Promise<Look> {
  const pool = shop.filter((i) => i.gender !== "kids" && (!gender || !i.gender || i.gender === gender));
  if (!hasAi()) return fallback(query, pool);
  const catalog = pool.map((i) => ({ slug: i.slug, title: i.title, layer: slotOf(i.cat), color: i.color, material: i.material, gender: i.gender, price: i.price }));
  // Bepul limit tugasa yoki model javob bermasa, sahifa yiqilmaydi: kalit so'z bo'yicha obraz yig'iladi.
  const res = await generateText({
    model: resolveModel(process.env.AI_MODEL || defaultModel()),
    output: Output.object({ schema }),
    system: `You are a stylist for the ENZO clothing store. Build ONE complete outfit only from the catalog: exactly one "top", exactly one "bottom", optionally one "outer" layer and up to two "acc". Colors must work together and suit the occasion. Use only slugs from the catalog. Give the look a short catchy name and a brief reason per item, both in ${language[locale]}.`,
    prompt: `Occasion / wish: ${query}\nCatalog: ${JSON.stringify(catalog)}`,
  }).catch(() => null);
  if (!res) return fallback(query, pool);
  const { output } = res;
  const items = tidy(output.items, pool);
  return items.length ? { name: output.name, items } : fallback(query, pool);
}

// Kalit bo'lmasa: so'z mosligi + har qatlamdan bittadan (so'rovga qarab barqaror tanlov)
function fallback(query: string, pool: ShopItem[]): Look {
  const words = query.toLowerCase().split(/[^\p{L}\p{N}]+/u).filter((w) => w.length > 2);
  const seed = [...query].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);
  const score = (i: ShopItem) => words.filter((w) => `${i.title} ${i.color} ${i.material}`.toLowerCase().includes(w)).length;
  const best = (s: Slot, n: number) => {
    const xs = pool.filter((i) => slotOf(i.cat) === s && i.variants.some((v) => v.stock > 0));
    return xs.map((i, k) => ({ i, r: score(i) * 100 + ((seed + k * 7919) % 97) })).sort((a, b) => b.r - a.r).slice(0, n).map(({ i }) => ({ slug: i.slug, reason: "" }));
  };
  return { name: query.slice(0, 40), items: tidy([...best("top", 1), ...(seed % 2 ? best("outer", 1) : []), ...best("bottom", 1), ...best("acc", 1)], pool) };
}
