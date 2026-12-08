import { Suspense } from "react";
import { addCourier, toggleCourier } from "@/features/admin/actions";
import { requireAdmin } from "@/features/admin/guard";
import { adminT } from "@/features/admin/t";
import { F, Loading, Panel, btn, btnGhost } from "@/features/admin/ui";
import { getLocale } from "@/i18n";

async function Couriers({ sp }: { sp: Promise<{ err?: string }> }) {
  const db = await requireAdmin();
  const [locale, { err }] = await Promise.all([getLocale(), sp]);
  const t = adminT(locale);
  const { data: list } = await db.from("couriers").select("id, full_name, phone, active").order("active", { ascending: false }).order("full_name");
  return (
    <>
      <Panel index="01" title={t.add}>
        <form action={addCourier} className="flex flex-wrap gap-2">
          <input type="hidden" name="back" value={`/${locale}/admin/couriers`} />
          <F name="phone" type="tel" placeholder={t.phone} required minLength={7} className="min-w-56 flex-1" />
          <button className={btn}>{t.add}</button>
        </form>
        {err === "phone" && <p className="mt-3 text-sm text-red-700">{t.notFound}</p>}
      </Panel>
      {!list?.length && <p className="text-ink-soft">{t.none}</p>}
      <div className="grid gap-3 md:grid-cols-2">
        {list?.map((c) => (
          <Panel key={c.id} className={c.active ? "" : "opacity-60"}>
            <div className="flex items-center justify-between gap-3 text-sm">
              <div><p className="font-medium">{c.full_name}</p><p className="text-ink-soft">{c.phone}</p></div>
              <form action={toggleCourier}>
                <input type="hidden" name="id" value={c.id} />
                <input type="hidden" name="active" value={c.active ? "0" : "1"} />
                <button className={btnGhost}>{c.active ? t.active : t.off}</button>
              </form>
            </div>
          </Panel>
        ))}
      </div>
    </>
  );
}

export default function AdminCouriers({ searchParams }: { searchParams: Promise<{ err?: string }> }) {
  return <Suspense fallback={<Loading />}><Couriers sp={searchParams} /></Suspense>;
}
