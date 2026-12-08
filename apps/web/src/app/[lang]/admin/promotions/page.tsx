import { Suspense } from "react";
import { createPromotion, togglePromotion } from "@/features/admin/actions";
import { requireAdmin, sum } from "@/features/admin/guard";
import { adminT } from "@/features/admin/t";
import { F, Loading, Panel, S, btn, btnGhost } from "@/features/admin/ui";
import { getDictionary, getLocale } from "@/i18n";

async function Promotions() {
  const db = await requireAdmin();
  const [locale, d] = await Promise.all([getLocale(), getDictionary()]);
  const t = adminT(locale);
  const { data: promos } = await db.from("promotions").select("id, code, title, kind, value, min_order, ends_at, usage_limit, used_count, active").order("created_at", { ascending: false }).limit(100);
  return (
    <>
      <Panel index="01" title={t.add}>
        <form action={createPromotion} className="flex flex-wrap gap-2">
          <F name="title" placeholder={t.name} required minLength={2} className="min-w-48 flex-1" />
          <F name="code" placeholder={t.code} className="w-52 uppercase" />
          <S name="kind" defaultValue="percent">{(["percent", "fixed"] as const).map((k) => <option key={k} value={k}>{t.kind[k]}</option>)}</S>
          <F name="value" type="number" min={1} placeholder={t.value} required className="w-28" />
          <F name="min" type="number" min={0} placeholder={t.minOrder} className="w-36" />
          <F name="limit" type="number" min={1} placeholder={t.limit} className="w-24" />
          <label className="flex items-center gap-2 text-xs text-ink-soft">{t.ends}<F name="ends" type="date" /></label>
          <button className={btn}>{t.add}</button>
        </form>
      </Panel>
      {!promos?.length && <p className="text-ink-soft">{t.none}</p>}
      <div className="grid gap-3 md:grid-cols-2">
        {promos?.map((p) => (
          <Panel key={p.id} className={p.active ? "" : "opacity-60"}>
            <div className="flex items-start justify-between gap-3">
              <div className="text-sm">
                <p className="font-medium">{p.title} {p.code && <span className="ml-1 rounded-full bg-mist px-2 py-0.5 text-xs tracking-wider">{p.code}</span>}</p>
                <p className="text-ink-soft">
                  {p.kind === "percent" ? `${p.value}%` : `${sum(p.value)} ${d.currency}`}
                  {p.min_order > 0 && ` · ${t.minOrder} ${sum(p.min_order)}`}
                  {p.ends_at && ` · ${t.ends} ${p.ends_at.slice(0, 10)}`}
                  {` · ${t.used} ${p.used_count}${p.usage_limit ? `/${p.usage_limit}` : ""}`}
                </p>
              </div>
              <form action={togglePromotion}>
                <input type="hidden" name="id" value={p.id} />
                <input type="hidden" name="active" value={p.active ? "0" : "1"} />
                <button className={btnGhost}>{p.active ? t.active : t.off}</button>
              </form>
            </div>
          </Panel>
        ))}
      </div>
    </>
  );
}

export default function AdminPromotions() {
  return <Suspense fallback={<Loading />}><Promotions /></Suspense>;
}
