import { createAgentUIStreamResponse, type UIMessage } from "ai";
import { z } from "zod";
import { createSalesAgent, summarizeRun, type RunSummary } from "@enzo/agent";
import { locales } from "@enzo/core/i18n";
import {
  AGENT_MODEL, agentItems, catalogIndex, handoff, hasAi, hashClient, loadConversation, ordersOf, overLimit, recordRun, saveMessages, siteUrl, storeInfo,
} from "@/features/agent/server";
import { createClient } from "@/lib/supabase/server";

export const maxDuration = 60;

const body = z.object({
  id: z.string().min(8).max(64), // useChat suhbat id'si
  locale: z.enum(locales).default("uz"),
  messages: z.array(z.custom<UIMessage>((m) => typeof m === "object" && m !== null && "role" in m && "parts" in m)).min(1).max(60),
});

// Xatolar kod ko'rinishida — matnni vidjet mijoz tilida ko'rsatadi.
export async function POST(req: Request) {
  if (!hasAi) return Response.json({ error: "ai_unavailable" }, { status: 503 });
  const parsed = body.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return Response.json({ error: "bad_request" }, { status: 400 });
  const { id, locale, messages } = parsed.data;
  const last = messages.at(-1)!;
  const text = last.parts.map((p) => (p.type === "text" ? p.text : "")).join("");
  if (last.role !== "user" || text.length > 1500) return Response.json({ error: "bad_request" }, { status: 400 });

  const clientHash = hashClient(req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local");
  if (await overLimit(clientHash)) return Response.json({ error: "rate_limited" }, { status: 429 });

  const supabase = await createClient();
  const { data: claims } = await supabase.auth.getClaims();
  const userId = (claims?.claims.sub as string | undefined) ?? null;
  const convo = await loadConversation("web", id, { locale, userId });

  const started = Date.now();
  let run: RunSummary | null = null;
  const agent = createSalesAgent({
    channel: "web", model: AGENT_MODEL, locale, siteUrl, conversationId: convo?.id,
    items: agentItems, index: catalogIndex, storeInfo,
    orders: userId ? () => ordersOf(userId) : undefined,
    handoff: (h) => handoff(convo?.id ?? null, { ...h, channel: "web" }),
    onEnd: ({ steps, totalUsage }) => { run = summarizeRun(steps, totalUsage); },
  });

  // Oxirgi 20 ta xabar yetarli: uzun suhbatlarda xarajat o'smaydi.
  const recent = messages.slice(-20);
  return createAgentUIStreamResponse({
    agent,
    uiMessages: recent,
    originalMessages: recent as never, // mijozdan kelgan xabarlar; vosita tiplari serverda tekshiriladi
    abortSignal: req.signal,
    // Oqim tugagach saqlanadi: mijoz javobni kutib qolmaydi
    onFinish: async ({ messages: all }) => {
      if (!convo) return;
      await saveMessages(convo.id, all);
      await recordRun(convo.id, { ...(run ?? {}), latencyMs: Date.now() - started, clientHash, error: run ? undefined : "no_result" });
    },
    onError: (e) => {
      console.error("agent", e);
      return "agent_failed";
    },
  });
}
