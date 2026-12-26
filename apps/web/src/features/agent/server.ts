import "server-only";
import { createHash } from "node:crypto";
import { aiEmbedder, CatalogIndex, defaultModel, EMBEDDING_DIMENSIONS, EMBEDDING_MODEL, type VectorStore, hasAi as aiConfigured, type AgentItem, type Channel, type OrderSummary, type RunSummary, type StoreInfo } from "@enzo/agent";
import { locales, type Locale } from "@enzo/core/i18n";
import { listZones } from "@/features/orders/zones";
import { RETURN_DAYS } from "@/features/returns/window";
import { getShop } from "@/features/shop/repository";
import { createAdminClient } from "@/lib/supabase/admin";

export const AGENT_MODEL = process.env.AI_AGENT_MODEL ?? defaultModel();
export const hasAi = aiConfigured();
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, "");
const canPersist = Boolean(process.env.SUPABASE_SERVICE_ROLE_KEY);

/** Do'kon katalogi (getShop) 4 tilda o'qiladi va bitta ro'yxatga birlashtiriladi. getShop o'zi keshlanadi. */
export async function agentItems(): Promise<AgentItem[]> {
  const shops = await Promise.all(locales.map((l) => getShop(l)));
  const at = (l: Locale) => new Map(shops[locales.indexOf(l)].map((i) => [i.slug, i]));
  const maps = Object.fromEntries(locales.map((l) => [l, at(l)])) as Record<Locale, ReturnType<typeof at>>;
  const l4 = (slug: string, key: "title" | "description" | "material" | "color") =>
    Object.fromEntries(locales.map((l) => [l, maps[l].get(slug)?.[key] ?? ""])) as AgentItem["title"];
  return shops[0].map((i) => ({
    slug: i.slug,
    title: l4(i.slug, "title"), description: l4(i.slug, "description"), material: l4(i.slug, "material"), color: l4(i.slug, "color"),
    category: i.cat, gender: i.gender, price: i.price, compare: i.compare, image: i.image, variants: i.variants,
  }));
}

// Vektorlar avval xotirada, keyin bazadagi agent_embeddings keshida: yangi deploy yoki sovuq start
// butun katalogni qayta embedding qilmaydi — faqat matni o'zgargan mahsulotlar hisoblanadi.
const embeddingModel = process.env.AI_EMBEDDING_MODEL || EMBEDDING_MODEL;
const embeddingStore: VectorStore | null = canPersist ? {
  async load(hashes) {
    const { data, error } = await createAdminClient().from("agent_embeddings").select("hash, embedding").in("hash", hashes);
    if (error) throw new Error(error.message);
    return new Map((data ?? []).map((r) => [r.hash as string, r.embedding as number[]]));
  },
  async save(rows) {
    const { error } = await createAdminClient().from("agent_embeddings").upsert(
      rows.map((r) => ({ hash: r.hash, slug: r.slug, model: embeddingModel, embedding: r.vector })), { onConflict: "hash" });
    if (error) throw new Error(error.message);
  },
} : null;
export const catalogIndex = new CatalogIndex(
  hasAi ? aiEmbedder(embeddingModel) : null, embeddingStore, `${embeddingModel}@${EMBEDDING_DIMENSIONS}`);

export async function storeInfo(): Promise<StoreInfo> {
  const zones = await listZones();
  return {
    payment: ["cash", "card_terminal", "click", "payme", "uzum"],
    delivery: zones.map((z) => ({ region: z.region, fee: z.fee, freeFrom: z.free_from })),
    returnDays: RETURN_DAYS,
  };
}

export async function ordersOf(userId: string): Promise<OrderSummary[]> {
  if (!canPersist) return [];
  const { data } = await createAdminClient().from("orders")
    .select("id, status, total, created_at, items:order_items(title, size, quantity)")
    .eq("user_id", userId).order("created_at", { ascending: false }).limit(5);
  return (data ?? []).map((o) => ({
    id: o.id.slice(0, 8), status: o.status, total: o.total, createdAt: o.created_at.slice(0, 10),
    items: (o.items as { title: string; size: string | null; quantity: number }[]).map((i) => `${i.title}${i.size ? ` (${i.size})` : ""} ×${i.quantity}`),
  }));
}

/** Telegram foydalanuvchisi saytga Telegram orqali kirgan bo'lsa, profil bog'langan. */
export async function userByTelegram(telegramId: number): Promise<string | null> {
  if (!canPersist) return null;
  const { data } = await createAdminClient().from("profiles").select("id").eq("telegram_id", telegramId).maybeSingle();
  return data?.id ?? null;
}

// — Suhbatlar va o'lchovlar —
export type Conversation = { id: string; status: string; messages: unknown[] };

export async function loadConversation(channel: Channel, externalId: string, init: { locale: Locale; userId?: string | null; customer?: Record<string, unknown> }): Promise<Conversation | null> {
  if (!canPersist) return null;
  const db = createAdminClient();
  const { data, error } = await db.from("agent_conversations")
    .upsert({ channel, external_id: externalId, locale: init.locale, ...(init.userId ? { user_id: init.userId } : {}), ...(init.customer ? { customer: init.customer } : {}) },
      { onConflict: "channel,external_id" })
    .select("id, status, messages").single();
  if (error) { console.error("agent: conversation", error); return null; }
  return data;
}

export async function saveMessages(conversationId: string, messages: unknown[]) {
  if (!canPersist) return;
  await createAdminClient().from("agent_conversations").update({ messages, updated_at: new Date().toISOString() }).eq("id", conversationId);
}

export async function recordRun(conversationId: string, run: Partial<RunSummary> & { latencyMs: number; error?: string; clientHash?: string }) {
  if (!canPersist) return;
  const { error } = await createAdminClient().from("agent_runs").insert({
    conversation_id: conversationId, model: AGENT_MODEL, latency_ms: run.latencyMs,
    input_tokens: run.inputTokens ?? null, output_tokens: run.outputTokens ?? null, tools: run.tools ?? [],
    products_shown: run.products?.length ?? 0, cart_link: Boolean(run.cartUrl), handoff: Boolean(run.handoff),
    error: run.error ?? null, client_hash: run.clientHash ?? null,
  });
  if (error) console.error("agent: run", error);
}

export const hashClient = (ip: string) => createHash("sha256").update(`enzo-agent:${ip}`).digest("hex").slice(0, 32);

/** Bir mijoz soatiga ko'pi bilan `limit` ta javob oladi (AI xarajatini suiiste'moldan himoya). */
export async function overLimit(clientHash: string, limit = 40): Promise<boolean> {
  if (!canPersist) return false;
  const since = new Date(Date.now() - 3600_000).toISOString();
  const { count } = await createAdminClient().from("agent_runs").select("id", { count: "exact", head: true })
    .eq("client_hash", clientHash).gte("created_at", since);
  return (count ?? 0) >= limit;
}

/** Suhbatni menejerga o'tkazish: holat "handoff" bo'ladi va admin Telegram chatiga xabar ketadi. */
export async function handoff(conversationId: string | null, input: { reason: string; summary: string; channel: Channel; contact?: string }) {
  if (conversationId && canPersist) {
    await createAdminClient().from("agent_conversations").update({ status: "handoff" }).eq("id", conversationId);
  }
  const chat = process.env.TELEGRAM_ADMIN_CHAT_ID, token = process.env.TELEGRAM_BOT_TOKEN;
  if (!chat || !token) return;
  const text = `🙋 Menejer kerak (${input.channel}, ${input.reason})\n${input.summary}${input.contact ? `\nMijoz: ${input.contact}` : ""}` +
    (conversationId ? `\n${siteUrl}/uz/admin/agent?c=${conversationId}` : "");
  await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ chat_id: chat, text }),
  }).catch((e) => console.error("agent: handoff notify", e));
}

/** Mijoz agent bergan savat havolasini ochdi (birinchi marta). */
export async function markCartOpened(conversationId: string) {
  if (!canPersist || !/^[0-9a-f-]{36}$/i.test(conversationId)) return;
  await createAdminClient().from("agent_conversations").update({ cart_opened_at: new Date().toISOString() })
    .eq("id", conversationId).is("cart_opened_at", null);
}
