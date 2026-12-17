import { tokens } from "./normalize";
import type { ProductCard } from "./tools";

// Agentning bitta javobidan o'lchovlar va mijozga yuboriladigan kartalarni ajratadi.
type StepLike = { toolResults: ReadonlyArray<{ toolName: string; output: unknown }> };
type UsageLike = { inputTokens?: number; outputTokens?: number };

export type RunSummary = {
  tools: string[];
  products: ProductCard[];
  cartUrl: string | null;
  handoff: boolean;
  inputTokens: number | null;
  outputTokens: number | null;
};

export function summarizeRun(steps: ReadonlyArray<StepLike>, usage?: UsageLike): RunSummary {
  const results = steps.flatMap((s) => s.toolResults);
  const products = new Map<string, ProductCard>();
  let cartUrl: string | null = null;
  for (const r of results) {
    const out = r.output as Record<string, unknown> | null;
    if (!out) continue;
    if (r.toolName === "search_products") for (const p of (out.products as ProductCard[]) ?? []) products.set(p.slug, p);
    if (r.toolName === "get_product" && typeof out.slug === "string") products.set(out.slug, out as unknown as ProductCard);
    if (r.toolName === "create_cart_link" && out.ok) cartUrl = out.url as string;
  }
  return {
    tools: results.map((r) => r.toolName),
    products: [...products.values()],
    cartUrl,
    handoff: results.some((r) => r.toolName === "handoff_to_human"),
    inputTokens: usage?.inputTokens ?? null,
    outputTokens: usage?.outputTokens ?? null,
  };
}

/** Matnda nomi tilga olingan mahsulotlarni qoldiradi (agent 5 ta topib, 2 tasini tavsiya qilgan bo'lishi mumkin). */
export function mentionedProducts(text: string, products: ProductCard[], max = 3): ProductCard[] {
  const words = tokens(text);
  const scored = products.map((p) => ({ p, score: Math.max(...Object.values(p.title).map((t) => titleScore(t ?? "", words))) }));
  const full = scored.filter((x) => x.score === 1);
  const named = full.length ? full : scored.filter((x) => x.score >= 0.6);
  return (named.length ? named.sort((a, b) => b.score - a.score).map((x) => x.p) : products).slice(0, max);
}

/** Sarlavha so'zlarining qanchasi matnda bor (o'zbekcha qo'shimcha va undosh almashuvi bilan: "uzuk" ↔ "uzugimiz"). */
function titleScore(title: string, words: string[]): number {
  const parts = tokens(title).filter((t) => t.length >= 3);
  if (!parts.length) return 0;
  const hit = parts.filter((t) => words.some((w) => commonPrefix(t, w) >= Math.max(3, Math.min(t.length, w.length) - 1)));
  return hit.length / parts.length;
}

function commonPrefix(a: string, b: string): number {
  let i = 0;
  while (i < a.length && i < b.length && a[i] === b[i]) i++;
  return i;
}

/** Tarixni qisqartiradi, lekin vosita chaqiruvi va natijasini ajratib qo'ymaydi: har doim mijoz xabaridan boshlanadi. */
export function trimHistory<M extends { role: string }>(messages: M[], max: number): M[] {
  const tail = messages.slice(-max);
  const start = tail.findIndex((m) => m.role === "user");
  return start < 0 ? [] : tail.slice(start);
}
