import "server-only";
import { generateText, Output } from "ai";
import { z } from "zod";
import type { Product } from "@/features/catalog/types";

const schema = z.object({
  items: z.array(z.object({ id: z.string(), reason: z.string() })).max(5),
});
export type Recommendation = z.infer<typeof schema>["items"][number];

export async function recommend(query: string, products: Product[]): Promise<Recommendation[]> {
  if (!process.env.AI_GATEWAY_API_KEY && !process.env.VERCEL_OIDC_TOKEN) return fallback(query, products);

  const catalog = products.map(({ id, name, price, category, tags }) => ({ id, name, price, category, tags }));
  const { output } = await generateText({
    model: process.env.AI_MODEL ?? "anthropic/claude-sonnet-5-5",
    output: Output.object({ schema }),
    system: "Sen kiyim do'koni stilistisan. Faqat katalogdagi id'lardan foydalan. Sababni o'zbek tilida qisqa yoz.",
    prompt: `Mijoz so'rovi: ${query}\nKatalog: ${JSON.stringify(catalog)}`,
  });
  const ids = new Set(products.map((p) => p.id));
  return output.items.filter((i) => ids.has(i.id));
}

// Kalit bo'lmasa: so'zlar va teglar mosligi bo'yicha oddiy tavsiya.
function fallback(query: string, products: Product[]): Recommendation[] {
  const words = query.toLowerCase().split(/\W+/).filter(Boolean);
  return products
    .map((p) => ({ p, score: p.tags.filter((t) => words.some((w) => t.includes(w) || w.includes(t))).length }))
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 5)
    .map(({ p }) => ({ id: p.id, reason: `Mos teglar: ${p.tags.join(", ")}` }));
}
