import { Suspense } from "react";
import { requireAdmin, sum } from "@/features/admin/guard";
import { adminT } from "@/features/admin/t";
import { Loading, Panel, Stat, Tab } from "@/features/admin/ui";
import { getLocale } from "@/i18n";

type Msg = { role: string; content?: unknown; parts?: { type: string; text?: string; toolName?: string }[] };
type Line = { role: "user" | "assistant"; text: string; tools: string[] };

/** Web (UIMessage) va Telegram (ModelMessage) xabarlarini bir xil qatorlarga aylantiradi. */
function transcript(raw: unknown): Line[] {
  const out: Line[] = [];
  for (const m of (Array.isArray(raw) ? raw : []) as Msg[]) {
    if (m.role !== "user" && m.role !== "assistant") continue;
    const parts = m.parts ?? (Array.isArray(m.content) ? (m.content as Msg["parts"]) : [{ type: "text", text: String(m.content ?? "") }]) ?? [];
    const text = parts.filter((p) => p.type === "text").map((p) => p.text ?? "").join("").trim();
    const tools = parts.flatMap((p) => (p.type === "tool-call" ? [p.toolName ?? ""] : p.type.startsWith("tool-") ? [p.type.slice(5)] : []));
    const prev = out.at(-1);
    if (prev && prev.role === m.role && m.role === "assistant") { prev.text = [prev.text, text].filter(Boolean).join("\n"); prev.tools.push(...tools); }
    else if (text || tools.length) out.push({ role: m.role, text, tools });
  }
  return out;
}

// So'rov vaqtidagi sana (server komponent bir marta ishlaydi)
const daysAgo = (n: number) => new Date(Date.now() - n * 864e5).toISOString();
const pct = (a: number, b: number) => (b ? `${Math.round((100 * a) / b)}%` : "—");

async function Agent({ sp }: { sp: Promise<{ status?: string; c?: string }> }) {
  const db = await requireAdmin();
  const [locale, { status, c }] = await Promise.all([getLocale(), sp]);
  const t = adminT(locale);
  const a = t.ai;
  const since = daysAgo(30);
  const filter = status === "handoff" || status === "open" ? status : null;

  let list = db.from("agent_conversations").select("id, channel, status, customer, locale, cart_opened_at, updated_at, messages")
    .gte("updated_at", since).order("updated_at", { ascending: false }).limit(40);
  if (filter) list = list.eq("status", filter);
  const [{ data: runs }, { data: convos }, { count: total }, { count: opened }] = await Promise.all([
    db.from("agent_runs").select("conversation_id, latency_ms, input_tokens, output_tokens, products_shown, cart_link, handoff, error, tools").gte("created_at", since).limit(5000),
    list,
    db.from("agent_conversations").select("id", { count: "exact", head: true }).gte("updated_at", since),
    db.from("agent_conversations").select("id", { count: "exact", head: true }).gte("updated_at", since).not("cart_opened_at", "is", null),
  ]);

  const r = runs ?? [];
  const per = (f: (x: (typeof r)[number]) => boolean) => new Set(r.filter(f).map((x) => x.conversation_id)).size;
  const ok = r.filter((x) => !x.error);
  const avg = ok.length ? Math.round(ok.reduce((s, x) => s + (x.latency_ms ?? 0), 0) / ok.length) : 0;
  const tin = ok.reduce((s, x) => s + (x.input_tokens ?? 0), 0), tout = ok.reduce((s, x) => s + (x.output_tokens ?? 0), 0);
  const conv = total ?? 0;
  const withProducts = per((x) => x.products_shown > 0), withCart = per((x) => x.cart_link), handoffs = per((x) => x.handoff);
  const toolUse = Object.entries(r.flatMap((x) => x.tools ?? []).reduce<Record<string, number>>((m, k) => ({ ...m, [k]: (m[k] ?? 0) + 1 }), {})).sort((x, y) => y[1] - x[1]);
  const selected = convos?.find((x) => x.id === c) ?? null;
  const base = `/${locale}/admin/agent`;
  const when = (d: string) => new Date(d).toLocaleString(locale === "en" ? "en-GB" : "ru-RU", { timeZone: "Asia/Tashkent", dateStyle: "short", timeStyle: "short" });

  return (
    <>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        <Stat label={a.convos} value={conv} />
        <Stat label={a.replies} value={r.length} />
        <Stat label={a.latency} value={avg ? `${(avg / 1000).toFixed(1)} s` : "—"} />
        <Stat label={a.errors} value={`${r.length - ok.length} · ${pct(r.length - ok.length, r.length)}`} />
      </div>

      <Panel title={a.funnel}>
        <div className="grid gap-3 sm:grid-cols-5">
          {[[a.convos, conv], [a.products, withProducts], [a.carts, withCart], [a.opened, opened ?? 0], [a.handoffs, handoffs]].map(([label, n], i) => (
            <div key={i} className="rounded-2xl bg-ivory p-4">
              <p className="text-xs text-ink-soft">{label}</p>
              <p className="mt-1 text-2xl font-semibold">{n}</p>
              {i > 0 && i < 4 && <p className="text-xs text-sage">{pct(Number(n), conv)}</p>}
            </div>
          ))}
        </div>
        <p className="mt-4 text-sm text-ink-soft">{a.cost}: {sum(tin)} / {sum(tout)} · {a.tools}: {toolUse.map(([k, n]) => `${k} ${n}`).join(", ") || "—"}</p>
      </Panel>

      <div className="flex flex-wrap gap-1">
        <Tab href={base} on={!filter}>{t.all}</Tab>
        <Tab href={`${base}?status=handoff`} on={filter === "handoff"}>{a.handoff}</Tab>
        <Tab href={`${base}?status=open`} on={filter === "open"}>{a.open}</Tab>
      </div>

      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)]">
        <div className="flex flex-col gap-2">
          {!convos?.length && <p className="text-ink-soft">{t.none}</p>}
          {convos?.map((x) => {
            const lines = transcript(x.messages);
            const first = lines.find((l) => l.role === "user")?.text ?? "";
            const who = (x.customer as { username?: string; name?: string }) ?? {};
            return (
              <a key={x.id} href={`${base}?${new URLSearchParams({ ...(filter ? { status: filter } : {}), c: x.id })}`}
                className={`rounded-2xl border p-4 text-sm transition hover:bg-white ${x.id === c ? "border-moss bg-white" : "border-line bg-surface"}`}>
                <p className="flex items-center justify-between gap-2 text-xs text-ink-soft">
                  <span>{x.channel === "telegram" ? a.telegram : a.web}{who.username ? ` · @${who.username}` : who.name ? ` · ${who.name}` : ""} · {lines.length} {a.messages}</span>
                  <span>{when(x.updated_at)}</span>
                </p>
                <p className="mt-1 line-clamp-2">{first || a.empty}</p>
                <p className="mt-2 flex gap-2 text-xs">
                  {x.status === "handoff" && <span className="rounded-full bg-danger/10 px-2 py-0.5 text-danger">{a.handoff}</span>}
                  {x.cart_opened_at && <span className="rounded-full bg-mist px-2 py-0.5 text-sage-dark">{a.opened}</span>}
                </p>
              </a>
            );
          })}
        </div>
        {selected && (
          <Panel title={`${selected.channel === "telegram" ? a.telegram : a.web} · ${when(selected.updated_at)}`}>
            <div className="flex max-h-[70vh] flex-col gap-3 overflow-y-auto">
              {transcript(selected.messages).map((l, i) => (
                <div key={i} className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm ${l.role === "user" ? "self-end bg-ink text-ivory" : "self-start bg-ivory"}`}>
                  {l.text && <p className="whitespace-pre-wrap">{l.text}</p>}
                  {l.tools.length > 0 && <p className="mt-1 font-mono text-[10px] text-ink-soft">⚙ {l.tools.join(" → ")}</p>}
                </div>
              ))}
            </div>
          </Panel>
        )}
      </div>
    </>
  );
}

export default function AgentAdminPage({ searchParams }: { searchParams: Promise<{ status?: string; c?: string }> }) {
  return <Suspense fallback={<Loading />}><Agent sp={searchParams} /></Suspense>;
}
