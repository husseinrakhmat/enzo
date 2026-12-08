"use client";
import { useEffect, useState } from "react";
import { formatMoney, type Locale, type Messages } from "@enzo/core/i18n";
import { MannequinSheet } from "@/features/mannequin/MannequinSheet";
import type { ShopItem } from "@/features/shop/data";
import { Letters, Spark, css, useCount, useExit } from "./fx";

type Look = { name: string; items: { slug: string; reason: string }[] };

function Sheet({ t, busy, err, q, setQ, ask, onClose }: { t: Messages["look"]; busy: boolean; err: string | null; q: string; setQ: (s: string) => void; ask: (s: string) => void; onClose: () => void }) {
  const [out, close] = useExit(onClose);
  return (
    <div className={`lk-modal ${out ? "is-out" : ""}`} role="dialog" aria-modal aria-label={t.title}>
      <button type="button" className="lk-veil" onClick={close} aria-label={t.close} />
      <form onSubmit={(e) => { e.preventDefault(); ask(q); }} className={`lk-sheet ${busy ? "is-busy" : ""}`} aria-busy={busy}>
        <span className="lk-grip" aria-hidden />
        <div className="lk-st">
          <p className="lk-eyebrow" style={css({ "--i": 0 })}><Spark />{t.open}</p>
          <h2 className="font-display text-2xl" style={css({ "--i": 1 })}>{t.title}</h2>
          <p className="mt-1 text-xs text-ink-soft" style={css({ "--i": 2 })}>{t.lead}</p>
        </div>
        <div className="lk-chips">
          {t.chips.split("|").map((c, i) => (
            <button key={c} type="button" disabled={busy} style={css({ "--i": i })} onClick={() => { setQ(c); ask(c); }} className={q === c && busy ? "is-on" : ""}>{c}</button>
          ))}
        </div>
        <div className="lk-field">
          <input value={q} onChange={(e) => setQ(e.target.value)} maxLength={300} placeholder={t.placeholder} aria-label={t.title} autoFocus />
          <button type="submit" disabled={busy || q.trim().length < 2} aria-label={t.go} className="lk-go">
            <svg viewBox="0 0 24 24" aria-hidden><path d="M12 19V5M6 11l6-6 6 6" /></svg>
          </button>
        </div>
        <div className="lk-status" aria-live="polite">
          {busy && <p className="lk-busy"><span className="lk-thread" aria-hidden /><span className="lk-shimmer">{t.busy}</span></p>}
          {err && !busy && <p className="lk-err" key={err}>{err}</p>}
        </div>
      </form>
    </div>
  );
}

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
  const [leaving, setLeaving] = useState(false);
  const [tryOn, setTryOn] = useState(false);
  const by = new Map(items.map((i) => [i.slug, i]));
  const picked = (look?.items ?? []).map((x) => by.get(x.slug)).filter((x): x is ShopItem => !!x);
  const money = (n: number) => formatMoney(n, locale);
  const total = useCount(picked.reduce((s, i) => s + i.price, 0));

  // Profildan "AI obraz yig'ish" havolasi: /catalog#ai-look
  useEffect(() => {
    if (location.hash !== "#ai-look") return;
    const id = setTimeout(() => { history.replaceState(null, "", location.pathname + location.search); setOpen(true); }, 700);
    return () => clearTimeout(id);
  }, []);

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
  const reset = () => {
    setLeaving(true);
    setTimeout(() => { setLook(null); setLeaving(false); onLook(null); }, matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 420);
  };

  return (
    <>
      {!look && !open && (
        <button type="button" onClick={() => setOpen(true)} className="lk-fab">
          <span className="lk-fab-in"><Spark />{t.open}</span>
        </button>
      )}

      {open && <Sheet t={t} busy={busy} err={err} q={q} setQ={setQ} ask={(s) => void ask(s)} onClose={() => setOpen(false)} />}

      {look && (
        <div className={`lk-dock ${leaving ? "is-out" : ""}`} key={look.name}>
          <span className="lk-dock-glow" aria-hidden />
          <div className="flex items-center gap-3">
            <div className="min-w-0 flex-1">
              <p className="lk-eyebrow lk-eyebrow-dark"><Spark />{t.open}</p>
              <p className="truncate font-display text-lg"><Letters text={look.name} delay={200} /></p>
              <p className="text-xs text-ivory/60">{t.total}: <span className="tabular-nums text-ivory">{money(total)}</span></p>
            </div>
            <ul className="lk-thumbs">
              {picked.map((i, n) => (
                <li key={i.slug} style={css({ "--i": n, "--r": `${(n % 2 ? 1 : -1) * (4 + n * 2)}deg` })} title={i.title}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={i.cutout ?? i.image} alt={i.title} />
                </li>
              ))}
            </ul>
            <button type="button" onClick={reset} aria-label={t.reset} className="fx-x fx-x-dark"><span /></button>
          </div>
          <div className="mt-3 flex gap-2">
            <button type="button" onClick={() => setTryOn(true)} className="lk-try"><span>{t.try}</span><i aria-hidden>→</i></button>
            <button type="button" onClick={() => setOpen(true)} className="lk-again"><Spark />{t.again}</button>
          </div>
        </div>
      )}

      {tryOn && picked.length > 0 && <MannequinSheet items={picked} name={look?.name} t={tm} locale={locale} money={money} onClose={() => setTryOn(false)} />}
    </>
  );
}
