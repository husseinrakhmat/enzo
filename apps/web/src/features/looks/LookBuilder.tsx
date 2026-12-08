"use client";
import { useState } from "react";
import { formatMoney, type Locale, type Messages } from "@enzo/core/i18n";
import { MannequinSheet } from "@/features/mannequin/MannequinSheet";
import type { ShopItem } from "@/features/shop/data";

type Look = { name: string; items: { slug: string; reason: string }[] };

/** Katalogdagi "AI obraz": mijoz vaziyatni yozadi → AI do'kondagi kiyimlardan obraz yig'adi */
export function LookBuilder({ items, locale, t, tm, gender, onLook }: {
  items: ShopItem[]; locale: Locale; t: Messages["look"]; tm: Messages["mannequin"]; gender: "men" | "women" | null;
  onLook: (slugs: string[] | null) => void;
}) {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const [look, setLook] = useState<Look | null>(null);
  const [tryOn, setTryOn] = useState(false);
  const by = new Map(items.map((i) => [i.slug, i]));
  const picked = (look?.items ?? []).map((x) => by.get(x.slug)).filter((x): x is ShopItem => !!x);
  const money = (n: number) => formatMoney(n, locale);

  async function ask(text: string) {
    if (text.trim().length < 2 || busy) return;
    setBusy(true); setErr(null);
    try {
      const res = await fetch("/api/look", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ query: text, locale, gender }) });
      const data = (await res.json()) as Look & { error?: string };
      if (!res.ok || data.error) throw new Error(data.error);
      if (!data.items.length) { setErr(t.empty); return; }
      setLook(data); setOpen(false); onLook(data.items.map((x) => x.slug));
    } catch { setErr(t.error); } finally { setBusy(false); }
  }
  const reset = () => { setLook(null); onLook(null); };

  return (
    <>
      {!look && !open && (
        <button type="button" onClick={() => setOpen(true)}
          className="fixed bottom-5 left-1/2 z-40 flex -translate-x-1/2 items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm text-ivory shadow-lg transition hover:scale-[1.03]">
          <span aria-hidden>✦</span>{t.open}
        </button>
      )}

      {open && (
        <div className="fixed inset-0 z-50 grid place-items-end" role="dialog" aria-modal aria-label={t.title}>
          <button type="button" className="absolute inset-0 bg-ink/30" onClick={() => setOpen(false)} aria-label={t.close} />
          <form onSubmit={(e) => { e.preventDefault(); void ask(q); }} className="relative mx-auto w-full max-w-xl rounded-t-3xl bg-ivory p-5 pb-7 shadow-2xl">
            <span className="mx-auto mb-4 block h-1 w-10 rounded-full bg-ink/15" />
            <h2 className="font-display text-xl">{t.title}</h2>
            <p className="mt-1 text-xs text-ink-soft">{t.lead}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {t.chips.split("|").map((c) => (
                <button key={c} type="button" disabled={busy} onClick={() => { setQ(c); void ask(c); }} className="rounded-full border border-sand bg-surface px-3 py-1.5 text-xs hover:bg-white">{c}</button>
              ))}
            </div>
            <div className="mt-4 flex items-center gap-2 rounded-full border border-sand bg-white p-1.5 pl-4">
              <input value={q} onChange={(e) => setQ(e.target.value)} maxLength={300} placeholder={t.placeholder} aria-label={t.title} className="min-w-0 flex-1 bg-transparent text-sm outline-none" autoFocus />
              <button type="submit" disabled={busy || q.trim().length < 2} aria-label={t.go} className="grid size-9 place-items-center rounded-full bg-ink text-ivory disabled:opacity-40">{busy ? "…" : "↑"}</button>
            </div>
            {busy && <p className="mt-3 text-xs text-ink-soft">{t.busy}</p>}
            {err && <p className="mt-3 text-xs text-danger">{err}</p>}
          </form>
        </div>
      )}

      {look && (
        <div className="fixed inset-x-3 bottom-4 z-40 mx-auto max-w-2xl rounded-3xl bg-ink p-4 text-ivory shadow-2xl md:inset-x-auto md:left-1/2 md:w-[640px] md:-translate-x-1/2">
          <div className="flex items-center gap-3">
            <div className="min-w-0 flex-1">
              <p className="truncate font-display text-lg">{look.name}</p>
              <p className="text-xs text-ivory/60">{t.total}: {money(picked.reduce((s, i) => s + i.price, 0))}</p>
            </div>
            <div className="flex -space-x-3">
              {picked.map((i) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img key={i.slug} src={i.cutout ?? i.image} alt={i.title} title={i.title} className="size-11 rounded-full bg-ivory object-contain p-1 ring-2 ring-ink" />
              ))}
            </div>
            <button type="button" onClick={reset} aria-label={t.reset} className="grid size-8 place-items-center rounded-full text-ivory/70 hover:bg-white/10">✕</button>
          </div>
          <div className="mt-3 flex gap-2">
            <button type="button" onClick={() => setTryOn(true)} className="flex-1 rounded-full bg-ivory px-4 py-2.5 text-sm text-ink">{t.try}</button>
            <button type="button" onClick={() => setOpen(true)} className="rounded-full border border-ivory/30 px-4 py-2.5 text-sm">{t.again}</button>
          </div>
        </div>
      )}

      {tryOn && picked.length > 0 && <MannequinSheet items={picked} t={tm} locale={locale} money={money} onClose={() => setTryOn(false)} />}
    </>
  );
}
