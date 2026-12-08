import Link from "next/link";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { formatMoney, type Locale, type Messages } from "@enzo/core/i18n";
import { LiveRefresh } from "@/features/delivery/LiveRefresh";
import { daysLeft } from "@/features/returns/window";
import { OrderSuccess, type ServerOrder } from "@/features/orders/OrderSuccess";
import { hasSupabase } from "@/lib/supabase/env";
import { createClient } from "@/lib/supabase/server";
import { getDictionary, getLocale } from "@/i18n";

type Order = { id: string; status: string; total: number; created_at: string; updated_at: string; payment_method: string; deliveries: { status: string; updated_at: string } | null; returns: { status: string }[]; order_items: { title: string; size: string | null; quantity: number }[] };
const STAGE: Record<string, number> = { shipped: 2, picked_up: 2, on_the_way: 2, delivered: 3 };

function ReturnLink({ x, t, locale }: { x: Order; t: Messages; locale: Locale }) {
  const cur = (x.returns ?? []).find((r) => r.status !== "rejected");
  if (cur) return <Link href={`/${locale}/returns`} className={`ord-chip rt-chip is-${cur.status}`}>{t.ret.status[cur.status as keyof typeof t.ret.status]}</Link>;
  const left = daysLeft(x);
  if (!left) return null;
  return (
    <span className="flex flex-wrap items-center gap-3">
      <Link href={`/${locale}/returns?order=${x.id}`} className="rt-link">{t.ret.cta}<i aria-hidden>→</i></Link>
      <span className="text-xs text-ink-soft">{t.ret.left.replace("{n}", String(left))}</span>
    </span>
  );
}

function List({ orders, t, locale, title }: { orders: Order[]; t: Messages; locale: Locale; title: string }) {
  const o = t.orders;
  const steps = o.journey.split("|");
  return (
    <section className="mt-20">
      <h2 className="font-display text-4xl leading-none font-light md:text-6xl">
        {title.split(" ").map((w, k) => <span key={k} className="shop-mask"><span style={{ ["--d" as string]: 1 + k }}>{w}</span></span>)}
      </h2>
      {!orders.length && (
        <p className="mt-8 text-sm text-ink-soft">{o.empty} · <Link href={`/${locale}/catalog`} className="link-underline">{t.nav.catalog}</Link></p>
      )}
      <ul className="mt-10 grid gap-4">
        {orders.map((x, k) => {
          const bad = x.status === "cancelled" || x.status === "refunded";
          const stage = STAGE[x.deliveries?.status ?? ""] ?? STAGE[x.status] ?? 1;
          return (
            <li key={x.id} data-reveal="card" style={{ ["--d" as string]: k * 80, ["--p" as string]: stage / 3 }} className={`ord-card ${bad ? "is-off" : ""}`}>
              <div className="flex flex-wrap items-baseline justify-between gap-3">
                <span className="font-display text-xl tracking-[0.08em] tabular-nums">#{x.id.slice(0, 8).toUpperCase()}</span>
                <span className="ord-chip">{x.deliveries && x.status !== "delivered" ? t.courier.status[x.deliveries.status as keyof typeof t.courier.status] : o.status[x.status as keyof typeof o.status] ?? x.status}</span>
              </div>
              <p className="mt-1 text-xs text-ink-soft">{new Date(x.created_at).toLocaleString(locale)}</p>
              {!bad && (
                <div className="ord-track" aria-label={steps[stage]}>
                  <span className="ord-track-fill" />
                  {steps.map((s, i) => <i key={i} className={i <= stage ? "is-on" : ""} title={s} />)}
                </div>
              )}
              <ul className="mt-4 flex flex-wrap gap-2 text-xs text-ink-soft">
                {x.order_items.map((i, j) => <li key={j} className="bag-pay">{i.title}{i.size ? ` · ${i.size}` : ""} × {i.quantity}</li>)}
              </ul>
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                <ReturnLink x={x} t={t} locale={locale} />
                <p className="ml-auto font-display text-2xl tabular-nums">{formatMoney(x.total, locale)}</p>
              </div>
              {x.status === "pending" && x.payment_method === "uzum" && <p className="mt-1 text-xs text-ink-soft">{o.uzumHint} {x.id}</p>}
            </li>
          );
        })}
      </ul>
    </section>
  );
}

async function Orders({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const [sp, locale, t] = await Promise.all([searchParams, getLocale(), getDictionary()]);
  const success = typeof sp.success === "string" ? sp.success : null;
  let orders: Order[] = [];
  if (hasSupabase) {
    const supabase = await createClient();
    const { data: claims } = await supabase.auth.getClaims();
    if (!claims) redirect(`/${locale}/login`);
    const { data } = await supabase.from("orders")
      .select("id, status, total, created_at, updated_at, payment_method, deliveries(status, updated_at), returns(status), order_items(title, size, quantity)")
      .order("created_at", { ascending: false }).limit(50);
    orders = (data ?? []) as unknown as Order[];
  }
  const cur = success ? orders.find((x) => x.id === success) : undefined;
  const server: ServerOrder = cur ? { status: cur.status, total: cur.total, payment_method: cur.payment_method, delivery: cur.deliveries?.status ?? null, items: cur.order_items } : null;
  const rest = success ? orders.filter((x) => x.id !== success) : orders;
  return (
    <>
      {hasSupabase && <LiveRefresh tables={["orders", "deliveries", "returns"]} />}
      {success && <OrderSuccess id={success} locale={locale} t={t.orders} tc={t.checkout} regions={t.regions} server={server} />}
      {(!success || rest.length > 0) && <List orders={rest} t={t} locale={locale} title={success ? t.orders.history : t.orders.title} />}
    </>
  );
}

export default function OrdersPage({ searchParams }: PageProps<"/[lang]/orders">) {
  return (
    <main className="bag mx-auto w-full max-w-[1360px] px-4 pt-8 pb-24 md:px-8">
      <Suspense fallback={<div className="min-h-[60vh]" />}><Orders searchParams={searchParams} /></Suspense>
    </main>
  );
}
