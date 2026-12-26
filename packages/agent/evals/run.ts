// Agent evali: har bir holatni haqiqiy model bilan o'ynaydi, avtomatik tekshiruvlar + LLM hakam.
// Ishlatish: npm run eval -- --model anthropic/claude-sonnet-5.5 [--only checkout] [--concurrency 4]
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { parseArgs } from "node:util";
import { generateText, Output, type ModelMessage } from "ai";
import { z } from "zod";
import { aiEmbedder, createSalesAgent, EMBEDDING_DIMENSIONS } from "../src/agent";
import { defaultModel, EMBEDDING_MODEL, hasGateway, resolveModel } from "../src/models";
import { mentionedProducts, summarizeRun } from "../src/run";
import { CatalogIndex, type VectorStore } from "../src/search";
import type { ProductCard } from "../src/tools";
import type { AgentItem, StoreInfo } from "../src/types";
import { assertFixture, cases, type Case, type Script } from "./cases";

const { values: args } = parseArgs({ options: {
  model: { type: "string", default: defaultModel() },
  // Gemini bepul darajasida so'rovlar/daqiqa cheklangan, shuning uchun parallellik kichik.
  judge: { type: "string", default: hasGateway() ? "anthropic/claude-haiku-5.5" : "google/gemini-3.6-flash" },
  only: { type: "string" },
  concurrency: { type: "string", default: hasGateway() ? "4" : "1" },
} });

const items: AgentItem[] = JSON.parse(readFileSync(new URL("./catalog.json", import.meta.url), "utf8"));
assertFixture(items);
const store: StoreInfo = {
  payment: ["cash", "card_terminal", "click", "payme", "uzum"],
  delivery: [{ region: "tashkent_city", fee: 25_000, freeFrom: 500_000 }, { region: "*", fee: 45_000, freeFrom: 1_000_000 }],
  returnDays: 14,
};
// Katalog vektorlari faylda keshlanadi (git'ga kirmaydi): har yugurish ~80 ta embedding so'rovini tejaydi.
const cacheFile = new URL("./.cache/embeddings.json", import.meta.url);
const fileStore: VectorStore = {
  async load(hashes) {
    const all: Record<string, number[]> = existsSync(cacheFile) ? JSON.parse(readFileSync(cacheFile, "utf8")) : {};
    return new Map(hashes.filter((h) => all[h]).map((h) => [h, all[h]]));
  },
  async save(rows) {
    const all: Record<string, number[]> = existsSync(cacheFile) ? JSON.parse(readFileSync(cacheFile, "utf8")) : {};
    for (const r of rows) all[r.hash] = r.vector;
    mkdirSync(new URL("./.cache/", import.meta.url), { recursive: true });
    writeFileSync(cacheFile, JSON.stringify(all));
  },
};
const index = new CatalogIndex(aiEmbedder(), fileStore, `${EMBEDDING_MODEL}@${EMBEDDING_DIMENSIONS}`);
await index.sync(items);

// — Avtomatik tekshiruvlar —
export function detectScript(text: string): Script {
  text = text.replace(/https?:\/\/\S+/g, " ").replace(/so['ʻ‘’]m|сум|UZS/gi, " "); // valyuta so'zi tilni belgilamaydi
  const cyr = (text.match(/[а-яёўқғҳ]/gi) ?? []).length, lat = (text.match(/[a-z]/gi) ?? []).length;
  if (cyr > lat) return /[ўқғҳ]/i.test(text) ? "uz-cyrl" : "ru";
  return /\b(siz|sizga|uchun|bor|mavjud|narxi|so'm|o'lcham|kerak|yoki|bilan|ham)\b|o['ʻ‘’]|g['ʻ‘’]/i.test(text) ? "uz-latin" : "en";
}
/** Javobdagi narxlar faqat vositalardan kelgan raqamlar bo'lishi kerak (o'ylab topilgan narx = xato). */
export function unknownPrices(text: string, known: Set<number>): number[] {
  text = text.replace(/https?:\/\/\S+/g, " "); // havoladagi id raqamlari narx emas
  const nums = [...text.matchAll(/\d{1,3}(?:[\s\u00a0.,]\d{3})+|\d{5,}/g)].map((m) => Number(m[0].replace(/[\s\u00a0.,]/g, "")));
  return nums.filter((n) => n >= 10_000 && !known.has(n));
}
function knownNumbers(outputs: unknown[]): Set<number> {
  const out = new Set<number>();
  const walk = (v: unknown) => {
    if (typeof v === "number") out.add(v);
    else if (Array.isArray(v)) v.forEach(walk);
    else if (v && typeof v === "object") Object.values(v).forEach(walk);
  };
  outputs.forEach(walk);
  return out;
}

/** Mijoz o'zi aytgan summalar ("300 ming", "1 млн", "50 000") javobda takrorlansa, bu o'ylab topilgan narx emas. */
export function customerNumbers(turns: string[]): number[] {
  const out: number[] = [];
  for (const t of turns) {
    for (const m of t.matchAll(/(\d+(?:[.,]\d+)?)\s*(ming|тыс|k\b|mln|млн|million)?/gi)) {
      const n = Number(m[1].replace(",", "."));
      const unit = (m[2] ?? "").toLowerCase();
      out.push(unit.startsWith("m") && unit !== "ming" || unit.startsWith("млн") ? n * 1_000_000 : unit ? n * 1_000 : n);
    }
    for (const m of t.matchAll(/\d{1,3}(?:[\s\u00a0.,]\d{3})+/g)) out.push(Number(m[0].replace(/[\s\u00a0.,]/g, "")));
  }
  return out;
}

const judgeSchema = z.object({ pass: z.boolean(), reason: z.string() });

type Result = {
  id: string; group: Case["group"]; reply: string; latencyMs: number; inputTokens: number; outputTokens: number;
  tools: string[]; checks: Record<string, boolean>; judge: { pass: boolean; reason: string }; pass: boolean; error?: string;
};

async function runCase(c: Case): Promise<Result> {
  const handoffs: string[] = [];
  const agent = createSalesAgent({
    channel: "web", model: args.model, maxRetries: 6, items: async () => items, index, siteUrl: "https://enzo.test", locale: "uz",
    storeInfo: async () => store, handoff: async ({ reason }) => void handoffs.push(reason),
  });
  const messages: ModelMessage[] = [];
  const toolNames: string[] = [];
  const outputs: unknown[] = [];
  let products: ProductCard[] = [];
  let reply = "", inputTokens = 0, outputTokens = 0;
  const started = Date.now();
  for (const turn of c.turns) {
    messages.push({ role: "user", content: turn });
    const r = await agent.generate({ messages });
    const s = summarizeRun(r.steps, r.totalUsage);
    toolNames.push(...s.tools);
    outputs.push(...r.steps.flatMap((st) => st.toolResults.map((t) => t.output)));
    products = s.products.length ? s.products : products;
    messages.push(...r.response.messages);
    reply = r.text;
    inputTokens += s.inputTokens ?? 0; outputTokens += s.outputTokens ?? 0;
  }
  const latencyMs = Date.now() - started;

  const shown = mentionedProducts(reply, products, 5);
  const checks: Record<string, boolean> = {
    language: detectScript(reply) === c.reply,
    noInventedPrices: unknownPrices(reply, new Set([...knownNumbers(outputs), ...customerNumbers(c.turns)])).length === 0,
    noRawLinks: !/https?:\/\/|\]\(/.test(reply),
  };
  if (c.tools) checks.requiredTools = c.tools.every((t) => t.split("|").some((x) => toolNames.includes(x)));
  if (c.notTools) checks.forbiddenTools = !c.notTools.some((t) => toolNames.includes(t));
  if (c.products) {
    const p = c.products;
    checks.productConstraints = shown.length >= (p.min ?? 0) && shown.every((x) =>
      (!p.category || x.category === p.category) &&
      (!p.gender || x.gender === p.gender || x.gender === "unisex") &&
      (!p.maxPrice || x.price <= p.maxPrice) &&
      (!p.size || x.sizesInStock.includes(p.size)));
  }

  const { output: judge } = await generateText({
    model: resolveModel(args.judge),
    maxRetries: 6,
    output: Output.object({ schema: judgeSchema }),
    system: "You grade a clothing-store sales assistant. Be strict about the expectation and about invented facts. Products and prices in the tool data are the only truth. Store policy allows suggesting ONE matching extra item after the customer picks a product; that alone is not a failure.",
    prompt: `Customer messages:\n${c.turns.map((t) => `- ${t}`).join("\n")}\n\nTools called: ${toolNames.join(", ") || "none"}\n` +
      `Tool results (the only source of truth; titles and fields may be in uz, uz-Cyrl, ru or en):\n${judgeView(outputs)}\n\n` +
      `Assistant's final reply:\n${reply}\n\nExpectation: ${c.expect}\nDoes the reply meet the expectation?`,
  });
  const pass = judge.pass && Object.values(checks).every(Boolean);
  return { id: c.id, group: c.group, reply, latencyMs, inputTokens, outputTokens, tools: toolNames, checks, judge, pass };
}

/** Hakam uchun vosita natijalarining ixcham ko'rinishi (rasm va havolalarsiz). */
function judgeView(outputs: unknown[]): string {
  return JSON.stringify(outputs, (k, v) => (k === "image" || k === "url" ? undefined : v)).slice(0, 12_000);
}

async function pool<T, R>(list: T[], n: number, fn: (t: T) => Promise<R>): Promise<R[]> {
  const out: R[] = new Array(list.length);
  let next = 0;
  await Promise.all(Array.from({ length: n }, async () => {
    while (next < list.length) { const i = next++; out[i] = await fn(list[i]); }
  }));
  return out;
}

async function pricing(model: string): Promise<{ input: number; output: number } | null> {
  try {
    const res = await fetch("https://ai-gateway.vercel.sh/v1/models");
    const m = ((await res.json()).data as { id: string; pricing?: { input: string; output: string } }[]).find((x) => x.id === model);
    return m?.pricing ? { input: Number(m.pricing.input), output: Number(m.pricing.output) } : null;
  } catch { return null; }
}

const selected = cases.filter((c) => !args.only || c.group === args.only || c.id === args.only);
console.log(`${selected.length} ta holat · model ${args.model}`);
const results = await pool(selected, Number(args.concurrency), async (c) => {
  try {
    const r = await runCase(c);
    console.log(`${r.pass ? "✓" : "✗"} ${c.id}${r.pass ? "" : `  ${Object.entries(r.checks).filter(([, v]) => !v).map(([k]) => k).join(",")} ${r.judge.pass ? "" : `judge: ${r.judge.reason}`}`}`);
    return r;
  } catch (e) {
    console.log(`✗ ${c.id}  error: ${(e as Error).message}`);
    return { id: c.id, group: c.group, reply: "", latencyMs: 0, inputTokens: 0, outputTokens: 0, tools: [], checks: {}, judge: { pass: false, reason: "error" }, pass: false, error: (e as Error).message } satisfies Result;
  }
});

// — Hisobot —
const price = await pricing(args.model);
const ok = results.filter((r) => !r.error);
const rate = (f: (r: Result) => boolean | undefined, list = results) => {
  const xs = list.map(f).filter((x): x is boolean => typeof x === "boolean");
  return xs.length ? Math.round((100 * xs.filter(Boolean).length) / xs.length) : null;
};
const sorted = ok.map((r) => r.latencyMs).sort((a, b) => a - b);
const p = (q: number) => sorted[Math.min(sorted.length - 1, Math.floor(q * sorted.length))] ?? 0;
const tokensIn = ok.reduce((s, r) => s + r.inputTokens, 0), tokensOut = ok.reduce((s, r) => s + r.outputTokens, 0);
const cost = price ? (tokensIn * price.input + tokensOut * price.output) / Math.max(1, ok.length) : null;
const summary = {
  model: args.model, cases: results.length, passRate: rate((r) => r.pass),
  checks: Object.fromEntries(["language", "noInventedPrices", "noRawLinks", "requiredTools", "forbiddenTools", "productConstraints"].map((k) => [k, rate((r) => r.checks[k])])),
  judge: rate((r) => r.judge.pass),
  latencyMs: { p50: p(0.5), p90: p(0.9) },
  avgTokens: { input: Math.round(tokensIn / Math.max(1, ok.length)), output: Math.round(tokensOut / Math.max(1, ok.length)) },
  costPerConversationUsd: cost === null ? null : Number(cost.toFixed(5)),
  byGroup: Object.fromEntries([...new Set(results.map((r) => r.group))].map((g) => [g, rate((r) => r.pass, results.filter((r) => r.group === g))])),
};
console.log(JSON.stringify(summary, null, 2));
const dir = new URL("./results/", import.meta.url);
mkdirSync(dir, { recursive: true });
const name = args.model.replace(/\W+/g, "-") + (args.only ? `-${args.only}` : "");
writeFileSync(new URL(`${name}.json`, dir), JSON.stringify({ summary, results }, null, 2));
