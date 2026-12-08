import { Suspense } from "react";
import { requireAdmin, sum } from "@/features/admin/guard";
import { adminT } from "@/features/admin/t";
import { Loading, Panel, S, Tab, btnGhost, field } from "@/features/admin/ui";
import { setReturn } from "@/features/returns/actions";
import { getDictionary, getLocale } from "@/i18n";

const STATUSES = ["requested", "approved", "in_transit", "received", "refunded", "rejected"] as const;
type Status = (typeof STATUSES)[number];
type Item = { title: string; size: string | null; qty: number; price: number };

async function Returns({ sp }: { sp: Promise<{ status?: string }> }) {
  const db = await requireAdmin();
  const [locale, d, { status }] = await Promise.all([getLocale(), getDictionary(), sp]);
  const t = adminT(locale);
  const r = d.ret;
  const filter = STATUSES.includes(status as Status) ? (status as Status) : null;
  let q = db.from("returns").select("id, order_id, created_at, status, reason, comment, photos, refund_method, refund_amount, admin_note, items")
    .order("created_at", { ascending: false }).limit(60);
  if (filter) q = q.eq("status", filter);
  const { data } = await q;
  const paths = (data ?? []).flatMap((x) => (x.photos ?? []) as string[]);
  const signed = paths.length ? (await db.storage.from("returns").createSignedUrls(paths, 3600)).data ?? [] : [];
  const url = new Map(signed.flatMap((s) => (s.path && s.signedUrl ? [[s.path, s.signedUrl] as const] : [])));
  const base = `/${locale}/admin/returns`;
  return (
    <>
      <div className="flex flex-wrap gap-1">
        <Tab href={base} on={!filter}>{t.all}</Tab>
        {STATUSES.map((s) => <Tab key={s} href={`${base}?status=${s}`} on={filter === s}>{r.status[s]}</Tab>)}
      </div>
      {!data?.length && <p className="text-ink-soft">{t.none}</p>}
      <div className="flex flex-col gap-3">
        {data?.map((x) => (
          <Panel key={x.id}>
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="min-w-0 text-sm">
                <p className="font-medium">#{x.order_id.slice(0, 8)} · {t.refund}: {sum(x.refund_amount)} {d.currency} · {r.refunds[x.refund_method as keyof typeof r.refunds]}</p>
                <p className="text-ink-soft">{new Date(x.created_at).toLocaleString(locale === "en" ? "en-GB" : "ru-RU", { timeZone: "Asia/Tashkent", dateStyle: "short", timeStyle: "short" })} · {r.reasons[x.reason as keyof typeof r.reasons]}</p>
                <p className="mt-1 text-ink-soft">{(x.items as Item[]).map((i) => `${i.title}${i.size ? ` (${i.size})` : ""} ×${i.qty}`).join(", ")}</p>
                {x.comment && <p className="mt-2 max-w-xl">“{x.comment}”</p>}
                {(x.photos as string[] | null)?.length ? (
                  <div className="mt-3 flex flex-wrap gap-2" aria-label={t.photos}>
                    {(x.photos as string[]).map((p) => url.get(p) && (
                      <a key={p} href={url.get(p)} target="_blank" rel="noreferrer" className="block size-16 overflow-hidden rounded-lg border border-line">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={url.get(p)} alt="" className="size-full object-cover transition hover:scale-105" />
                      </a>
                    ))}
                  </div>
                ) : null}
              </div>
              <form action={setReturn} className="flex flex-wrap gap-2">
                <input type="hidden" name="id" value={x.id} />
                <S name="status" defaultValue={x.status} aria-label={t.status}>{STATUSES.map((s) => <option key={s} value={s}>{r.status[s]}</option>)}</S>
                <input name="note" defaultValue={x.admin_note ?? ""} placeholder={t.noteHint} maxLength={500} className={`${field} w-64`} />
                <button className={btnGhost}>{t.save}</button>
              </form>
            </div>
          </Panel>
        ))}
      </div>
    </>
  );
}

export default function AdminReturns({ searchParams }: { searchParams: Promise<{ status?: string }> }) {
  return <Suspense fallback={<Loading />}><Returns sp={searchParams} /></Suspense>;
}
