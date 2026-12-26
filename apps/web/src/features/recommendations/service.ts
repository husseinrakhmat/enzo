import "server-only";
import { generateText, Output } from "ai";
import { z } from "zod";
import { defaultModel, hasAi, resolveModel } from "@enzo/agent";
import type { Locale } from "@enzo/core/i18n";
import type { Product } from "@/features/catalog/types";

const language: Record<Locale, string> = { uz: "Uzbek (Latin script)", "uz-Cyrl": "Uzbek (Cyrillic script)", ru: "Russian", en: "English" };

const schema = z.object({
  items: z.array(z.object({ id: z.string(), reason: z.string() })).max(5),
});
export type Recommendation = z.infer<typeof schema>["items"][number];

export async function recommend(query: string, products: Product[], locale: Locale): Promise<Recommendation[]> {
  if (!hasAi()) return fallback(query, products);

  const catalog = products.map(({ id, name, price, tags }) => ({ id, name, price, tags }));
  const res = await generateText({
    model: resolveModel(process.env.AI_MODEL || defaultModel()),
    output: Output.object({ schema }),
    system: `You are a stylist for the ENZO clothing store. Use only ids from the catalog. Write each reason briefly in ${language[locale]}.`,
    prompt: `Customer request: ${query}\nCatalog: ${JSON.stringify(catalog)}`,
  }).catch(() => null); // limit yoki tarmoq xatosida oddiy tavsiyaga qaytamiz
  if (!res) return fallback(query, products);
  const { output } = res;
  const ids = new Set(products.map((p) => p.id));
  return output.items.filter((i) => ids.has(i.id));
}

// Kalit bo'lmasa: so'zlar va teglar mosligi bo'yicha oddiy tavsiya (sabab matnisiz — tilga bog'liq emas).
function fallback(query: string, products: Product[]): Recommendation[] {
  const words = query.toLowerCase().split(/\W+/).filter(Boolean);
  return products
    .map((p) => ({ p, score: p.tags.filter((t) => words.some((w) => t.includes(w) || w.includes(t))).length }))
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 5)
    .map(({ p }) => ({ id: p.id, reason: "" }));
}
