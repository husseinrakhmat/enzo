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
  const low = text.toLowerCase();
  const named = products.filter((p) => Object.values(p.title).some((t) => t && low.includes(t.toLowerCase())));
  return (named.length ? named : products).slice(0, max);
}

/** Tarixni qisqartiradi, lekin vosita chaqiruvi va natijasini ajratib qo'ymaydi: har doim mijoz xabaridan boshlanadi. */
export function trimHistory<M extends { role: string }>(messages: M[], max: number): M[] {
  const tail = messages.slice(-max);
  const start = tail.findIndex((m) => m.role === "user");
  return start < 0 ? [] : tail.slice(start);
}
