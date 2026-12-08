import { Suspense } from "react";
import { assignCourier, setOrderStatus } from "@/features/admin/actions";
import { requireAdmin, sum } from "@/features/admin/guard";
import { adminT } from "@/features/admin/t";
import { Loading, Panel, S, Tab, btnGhost } from "@/features/admin/ui";
import { getDictionary, getLocale } from "@/i18n";

const STATUSES = ["pending", "paid", "shipped", "delivered", "cancelled", "refunded"] as const;
type Status = (typeof STATUSES)[number];
type Addr = { region?: string; city?: string; line1?: string; phone?: string };

async function Orders({ sp }: { sp: Promise<{ status?: string }> }) {
  const db = await requireAdmin();
  const [locale, d, { status }] = await Promise.all([getLocale(), getDictionary(), sp]);
  const t = adminT(locale);
  const filter = STATUSES.includes(status as Status) ? (status as Status) : null;
  let q = db.from("orders")
    .select("id, created_at, status, total, payment_method, shipping_address, order_items(title, size, quantity), delivery:deliveries(courier_id, status)")
    .order("created_at", { ascending: false }).limit(60);
  if (filter) q = q.eq("status", filter);
  const [{ data: orders }, { data: couriers }] = await Promise.all([q, db.from("couriers").select("id, full_name").eq("active", true).order("full_name")]);
  const base = `/${locale}/admin/orders`;
  return (
    <>
      <div className="flex flex-wrap gap-1">
        <Tab href={base} on={!filter}>{t.all}</Tab>
        {STATUSES.map((s) => <Tab key={s} href={`${base}?status=${s}`} on={filter === s}>{d.orders.status[s]}</Tab>)}
      </div>
      {!orders?.length && <p className="text-ink-soft">{t.none}</p>}
      <div className="flex flex-col gap-3">
        {orders?.map((o) => {
          const a = (o.shipping_address ?? {}) as Addr;
          const del = (Array.isArray(o.delivery) ? o.delivery[0] : o.delivery) as { courier_id: string | null; status: string } | null;
          return (
            <Panel key={o.id}>
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="min-w-0 text-sm">
                  <p className="font-medium">#{o.id.slice(0, 8)} · {sum(o.total)} {d.currency} · {d.checkout[o.payment_method as "cash"] ?? o.payment_method}</p>
                  <p className="text-ink-soft">{new Date(o.created_at).toLocaleString(locale === "en" ? "en-GB" : "ru-RU", { timeZone: "Asia/Tashkent", dateStyle: "short", timeStyle: "short" })} · {a.phone} · {[a.region, a.city, a.line1].filter(Boolean).join(", ")}</p>
                  <p className="mt-1 text-ink-soft">{o.order_items.map((i) => `${i.title}${i.size ? ` (${i.size})` : ""} ×${i.quantity}`).join(", ")}</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <form action={setOrderStatus} className="flex gap-2">
                    <input type="hidden" name="id" value={o.id} />
                    <S name="status" defaultValue={o.status} aria-label={t.status}>{STATUSES.map((s) => <option key={s} value={s}>{d.orders.status[s]}</option>)}</S>
                    <button className={btnGhost}>{t.save}</button>
                  </form>
                  <form action={assignCourier} className="flex gap-2">
                    <input type="hidden" name="id" value={o.id} />
                    <S name="courier" defaultValue={del?.courier_id ?? ""} aria-label={t.courier}>
                      <option value="">{t.noCourier}</option>
                      {couriers?.map((c) => <option key={c.id} value={c.id}>{c.full_name}</option>)}
                    </S>
                    <button className={btnGhost}>{t.save}</button>
                  </form>
                </div>
              </div>
              {del && <p className="mt-2 text-xs text-ink-soft">{d.courier.status[del.status as keyof typeof d.courier.status]}</p>}
            </Panel>
          );
        })}
      </div>
    </>
  );
}

export default function AdminOrders({ searchParams }: { searchParams: Promise<{ status?: string }> }) {
  return <Suspense fallback={<Loading />}><Orders sp={searchParams} /></Suspense>;
}
