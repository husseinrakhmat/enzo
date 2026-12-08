import Link from "next/link";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { formatMoney } from "@enzo/core/i18n";
import { LiveRefresh } from "@/features/delivery/LiveRefresh";
import { ReturnForm, type RetItem } from "@/features/returns/ReturnForm";
import { daysLeft } from "@/features/returns/window";
import { hasSupabase } from "@/lib/supabase/env";
import { createClient } from "@/lib/supabase/server";
import { getDictionary, getLocale } from "@/i18n";

type Ret = { id: string; order_id: string; status: string; created_at: string; refund_amount: number; admin_note: string | null; reason: string; items: { title: string; size: string | null; qty: number }[] };
const STAGE: Record<string, number> = { requested: 0, approved: 1, in_transit: 2, received: 3, refunded: 4 };

async function Returns({ sp }: { sp: Promise<Record<string, string | string[] | undefined>> }) {
  const [q, locale, t] = await Promise.all([sp, getLocale(), getDictionary()]);
  const r = t.ret;
  const orderId = typeof q.order === "string" ? q.order : null;
  let list: Ret[] = [];
  let form: { items: RetItem[]; left: number } | null = null;
  if (hasSupabase) {
    const db = await createClient();
    const { data: claims } = await db.auth.getClaims();
    if (!claims) redirect(`/${locale}/login?next=${encodeURIComponent(`/${locale}/returns${orderId ? `?order=${orderId}` : ""}`)}`);
    const [{ data }, ord] = await Promise.all([
      db.from("returns").select("id, order_id, status, created_at, refund_amount, admin_note, reason, items").order("created_at", { ascending: false }).limit(50),
      orderId && /^[0-9a-f-]{36}$/.test(orderId)
        ? db.from("orders").select("id, status, updated_at, deliveries(updated_at), order_items(id, title, size, quantity, unit_price)").eq("id", orderId).maybeSingle()
        : Promise.resolve({ data: null }),
    ]);
    list = (data ?? []) as unknown as Ret[];
    const o = ord.data as unknown as (Parameters<typeof daysLeft>[0] & { order_items: RetItem[] }) | null;
    const left = o ? daysLeft(o) : 0;
    if (o && left > 0) form = { items: o.order_items, left };
  }
  const steps = r.steps.split("|");
  return (
    <>
      {hasSupabase && <LiveRefresh tables={["returns"]} />}
      <header className="inf-hero">
        <p className="eyebrow text-sage">{orderId ? `${r.order} #${orderId.slice(0, 8).toUpperCase()}` : r.title}</p>
        <h1 className="mt-5 font-display text-5xl leading-[0.95] font-light md:text-7xl">
          {(orderId ? r.new : r.title).split(" ").map((w, k) => <span key={k} className="shop-mask"><span style={{ ["--d" as string]: 1 + k }}>{w}</span></span>)}
        </h1>
        <p className="inf-lead mt-5 max-w-xl text-ink-soft">{r.lead} <Link href={`/${locale}/help/returns`} className="link-underline">{r.policy}</Link></p>
      </header>

      {orderId && (form
        ? <div className="mt-14"><ReturnForm order={orderId} items={form.items} left={form.left} t={r} rv={t.rv} locale={locale} /></div>
        : <p className="rf-err mt-10" role="alert">{r.err.closed}</p>)}

      <section className="mt-20">
        {orderId && <h2 className="mb-8 font-display text-3xl">{r.all}</h2>}
        {!list.length && <p className="text-sm text-ink-soft">{r.empty} · <Link href={`/${locale}/orders`} className="link-underline">{t.nav.orders}</Link></p>}
        <ul className="grid gap-4">
          {list.map((x, k) => {
            const off = x.status === "rejected";
            const st = STAGE[x.status] ?? 0;
            return (
              <li key={x.id} className={`rt-card ord-card ${off ? "is-off" : ""}`} data-reveal="card" style={{ ["--d" as string]: k * 80, ["--p" as string]: st / 4 }}>
                <div className="flex flex-wrap items-baseline justify-between gap-3">
                  <span className="font-display text-xl tracking-[0.08em] tabular-nums">#{x.order_id.slice(0, 8).toUpperCase()}</span>
                  <span className={`ord-chip rt-chip is-${x.status}`}>{r.status[x.status as keyof typeof r.status] ?? x.status}</span>
                </div>
                <p className="mt-1 text-xs text-ink-soft">{new Date(x.created_at).toLocaleString(locale)} · {r.reasons[x.reason as keyof typeof r.reasons]}</p>
                {!off && (
                  <ol className="rt-steps">
                    {steps.map((s, i) => <li key={s} className={i <= st ? "is-on" : ""} style={{ ["--i" as string]: i }}><i /><span>{s}</span></li>)}
                  </ol>
                )}
                <ul className="mt-4 flex flex-wrap gap-2 text-xs text-ink-soft">
                  {x.items.map((i, j) => <li key={j} className="bag-pay">{i.title}{i.size ? ` · ${i.size}` : ""} × {i.qty}</li>)}
                </ul>
                {x.admin_note && <p className="rt-note mt-4 text-sm"><span className="eyebrow text-ink-soft">{r.note}</span>{x.admin_note}</p>}
                <p className="mt-4 text-right font-display text-2xl tabular-nums">{formatMoney(x.refund_amount, locale)}</p>
              </li>
            );
          })}
        </ul>
      </section>
    </>
  );
}

export default function ReturnsPage({ searchParams }: PageProps<"/[lang]/returns">) {
  return (
    <main className="inf mx-auto w-full max-w-[1200px] px-6 pt-16 pb-24 md:px-12 md:pt-20">
      <Suspense fallback={<div className="min-h-[60vh]" />}><Returns sp={searchParams} /></Suspense>
    </main>
  );
}
