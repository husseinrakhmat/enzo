"use client";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { formatMoney, type Locale, type Messages } from "@enzo/core/i18n";
import { Seg } from "@/features/looks/fx";
import { PhotoPicker } from "@/features/reviews/PhotoPicker";
import { uploadPhotos, type Pick } from "@/features/reviews/photos";
import { createReturn } from "./actions";

type T = Messages["ret"];
export type RetItem = { id: string; title: string; size: string | null; quantity: number; unit_price: number };
const REASONS = ["size", "quality", "not_as_pictured", "wrong_item", "changed_mind", "other"] as const;
const REFUNDS = ["original", "card", "cash"] as const;

/** Summa sanab boradi (eski qiymatdan yangisiga) */
function Count({ value, locale }: { value: number; locale: Locale }) {
  const [v, setV] = useState(value);
  const from = useRef(value);
  useEffect(() => {
    const a = from.current, t0 = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const k = Math.min(1, (t - t0) / 600), e = 1 - Math.pow(1 - k, 4);
      setV(Math.round(a + (value - a) * e));
      if (k < 1) raf = requestAnimationFrame(tick); else from.current = value;
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value]);
  return <span className="tabular-nums">{formatMoney(v, locale)}</span>;
}

export function ReturnForm({ order, items, left, t, rv, locale }: { order: string; items: RetItem[]; left: number; t: T; rv: Messages["rv"]; locale: Locale }) {
  const router = useRouter();
  const [pick, setPick] = useState<Record<string, number>>(items.length === 1 ? { [items[0].id]: 1 } : {});
  const [reason, setReason] = useState<(typeof REASONS)[number]>("size");
  const [refund, setRefund] = useState<(typeof REFUNDS)[number]>("original");
  const [comment, setComment] = useState("");
  const [photos, setPhotos] = useState<Pick[]>([]);
  const [state, setState] = useState<"idle" | "busy" | "done">("idle");
  const [err, setErr] = useState("");
  const total = items.reduce((a, i) => a + (pick[i.id] ?? 0) * i.unit_price, 0);

  const toggle = (i: RetItem) => setPick((p) => { const n = { ...p }; if (n[i.id]) delete n[i.id]; else n[i.id] = 1; return n; });
  const qty = (i: RetItem, d: number) => setPick((p) => ({ ...p, [i.id]: Math.min(i.quantity, Math.max(1, (p[i.id] ?? 1) + d)) }));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const sel = Object.entries(pick).map(([id, q]) => ({ id, qty: q }));
    if (!sel.length) { setErr(t.err.pick); return; }
    setErr(""); setState("busy");
    try {
      const paths = await uploadPhotos("returns", photos.map((p) => p.blob));
      const r = await createReturn({ order, items: sel, reason, comment, refund, photos: paths });
      if (!r.ok) throw new Error(r.error);
      setState("done");
      setTimeout(() => router.replace(`/${locale}/returns`), 2600);
    } catch (x) {
      const m = x instanceof Error ? x.message : "failed";
      setErr(m === "closed" ? t.err.closed : m === "big" ? rv.err.big : m === "auth" ? rv.err.auth : t.err.failed);
      setState("idle");
    }
  };

  if (state === "done") {
    return (
      <div className="rt-done glass" role="status">
        <div className="rf-done">
          <svg viewBox="0 0 52 52" aria-hidden><circle cx="26" cy="26" r="24" /><path d="m15 27 7 7 15-16" /></svg>
          <div><p className="font-display text-3xl">{t.sent}</p><p className="mt-1 text-sm text-ink-soft">{t.sentText}</p></div>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="rt-form">
      <div className="grid gap-10">
        <section>
          <p className="rf-l">{t.pick}</p>
          <ul className="grid gap-3">
            {items.map((i, k) => {
              const on = !!pick[i.id];
              return (
                <li key={i.id} className={`rt-item ${on ? "is-on" : ""}`} style={{ ["--k" as string]: k }}>
                  <button type="button" className="rt-check" role="checkbox" aria-checked={on} onClick={() => toggle(i)}>
                    <svg viewBox="0 0 20 20" aria-hidden><path d="m5 10.5 3.2 3.2L15 7" /></svg>
                  </button>
                  <button type="button" className="min-w-0 flex-1 text-left" onClick={() => toggle(i)}>
                    <p className="truncate font-medium">{i.title}</p>
                    <p className="text-xs text-ink-soft">{i.size ? `${i.size} · ` : ""}{formatMoney(i.unit_price, locale)}</p>
                  </button>
                  {on && i.quantity > 1 && (
                    <span className="rt-qty">
                      <button type="button" onClick={() => qty(i, -1)} aria-label="−">−</button>
                      <span key={pick[i.id]} className="tabular-nums">{pick[i.id]}</span>
                      <button type="button" onClick={() => qty(i, 1)} aria-label="+">+</button>
                    </span>
                  )}
                </li>
              );
            })}
          </ul>
        </section>
        <section>
          <p className="rf-l">{t.reason}</p>
          <div className="flex flex-wrap gap-2">
            {REASONS.map((r) => <button key={r} type="button" onClick={() => setReason(r)} className={`shop-chip ${reason === r ? "is-on" : ""}`}>{t.reasons[r]}</button>)}
          </div>
        </section>
        <label className="rf-field">
          <span className="rf-l">{t.comment}</span>
          <textarea value={comment} onChange={(e) => setComment(e.target.value)} rows={3} maxLength={1000} placeholder={t.commentHint} />
        </label>
        <section><p className="rf-l">{t.photos}</p><PhotoPicker value={photos} onChange={setPhotos} max={6} t={rv} onError={(m) => setErr(m === "big" ? rv.err.big : t.err.failed)} /></section>
        <section>
          <p className="rf-l">{t.refund}</p>
          <Seg label={t.refund} value={refund} onChange={setRefund} options={REFUNDS.map((k) => ({ k, label: t.refunds[k] }))} />
        </section>
      </div>
      <aside className="rt-sum glass">
        <p className="rf-l">{t.total}</p>
        <p className="font-display text-4xl"><Count value={total} locale={locale} /></p>
        <p className="mt-2 text-xs text-ink-soft">{t.left.replace("{n}", String(left))}</p>
        {err && <p key={err} className="rf-err mt-4" role="alert">{err}</p>}
        <button type="submit" className={`inf-cta mt-6 w-full justify-center ${state === "busy" ? "is-busy" : ""}`} disabled={state === "busy" || !total}>
          {state === "busy" ? <><span className="rf-spin" aria-hidden />{rv.sending}</> : t.send}
        </button>
      </aside>
    </form>
  );
}
