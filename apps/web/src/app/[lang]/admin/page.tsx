import { Suspense } from "react";
import { requireAdmin, sum } from "@/features/admin/guard";
import { adminT } from "@/features/admin/t";
import { Loading, Panel, Stat } from "@/features/admin/ui";
import { getLocale } from "@/i18n";

const DAY = 864e5;
const TZ = 5 * 36e5; // Toshkent UTC+5
const todayStart = () => Math.floor((Date.now() + TZ) / DAY) * DAY - TZ;

async function Overview() {
  const db = await requireAdmin();
  const t = adminT(await getLocale());
  const today = todayStart();
  const from = new Date(today - 6 * DAY).toISOString();
  const [{ data: orders }, { count: pending }, { data: low }] = await Promise.all([
    db.from("orders").select("total, status, created_at").gte("created_at", from).limit(5000),
    db.from("orders").select("id", { count: "exact", head: true }).eq("status", "pending"),
    db.from("product_variants").select("id, sku, size, color, stock, product:products(title)").lte("stock", 3).order("stock").limit(12),
  ]);
  const ok = (orders ?? []).filter((o) => o.status !== "cancelled" && o.status !== "refunded");
  const days = Array.from({ length: 7 }, (_, i) => {
    const s = today - (6 - i) * DAY;
    return { s, v: ok.filter((o) => { const m = Date.parse(o.created_at); return m >= s && m < s + DAY; }).reduce((a, o) => a + o.total, 0) };
  });
  const max = Math.max(1, ...days.map((d) => d.v));
  const todayN = (orders ?? []).filter((o) => Date.parse(o.created_at) >= today).length;
  return (
    <>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        <Stat label={t.today} value={todayN} />
        <Stat label={t.revenue} value={sum(days[6].v)} />
        <Stat label={t.pending} value={pending ?? 0} />
        <Stat label={t.lowStock} value={low?.length ?? 0} />
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <Panel index="01" title={t.week}>
          <div className="flex h-40 items-end gap-2">
            {days.map((d) => (
              <div key={d.s} className="flex flex-1 flex-col items-center gap-2" title={sum(d.v)}>
                <div className="w-full rounded-t-lg bg-sage/80" style={{ height: `${Math.max(2, (d.v / max) * 120)}px` }} />
                <span className="text-xs text-ink-soft">{new Date(d.s + TZ).getUTCDate()}</span>
              </div>
            ))}
          </div>
        </Panel>
        <Panel index="02" title={t.lowStock}>
          {low?.length ? (
            <ul className="divide-y divide-line text-sm">
              {low.map((v) => (
                <li key={v.id} className="flex justify-between gap-3 py-2">
                  <span className="truncate">{(v.product as unknown as { title: string } | null)?.title} · {[v.size, v.color].filter(Boolean).join(" / ") || v.sku}</span>
                  <span className={v.stock === 0 ? "font-medium text-red-700" : "text-ink-soft"}>{v.stock}</span>
                </li>
              ))}
            </ul>
          ) : <p className="text-sm text-ink-soft">{t.none}</p>}
        </Panel>
      </div>
    </>
  );
}

export default function AdminHome() {
  return <Suspense fallback={<Loading />}><Overview /></Suspense>;
}
