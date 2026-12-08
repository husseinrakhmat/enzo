"use client";
import Link from "next/link";
import { Fragment, useEffect, useRef, useState } from "react";
import type { Locale, Messages } from "@enzo/core/i18n";
import { Odometer } from "@/features/cart/Odometer";
import { readLastOrder, type LastOrder } from "./lastOrder";

export type ServerOrder = { status: string; total: number; payment_method: string; delivery: string | null; items: { title: string; size: string | null; quantity: number }[] } | null;

const fill = (s: string, v: Record<string, string | number>) => s.replace(/\{(\w+)\}/g, (_, k) => String(v[k]));
const STAGE: Record<string, number> = { shipped: 2, picked_up: 2, on_the_way: 2, delivered: 3 };

// 3D quti: buyumlar ichiga tushadi, qopqoqlar yopiladi, lenta bog'lanadi, raqamli yorliq tebranadi
function Parcel({ items, tag, hint }: { items: { image: string | null; title: string }[]; tag: string; hint: string }) {
  const rot = useRef<HTMLDivElement>(null);
  const st = useRef({ ry: -32, rx: -18, v: 0, drag: false, x: 0, y: 0, raf: 0 });

  useEffect(() => {
    const s = st.current;
    const set = () => rot.current?.style.setProperty("--ry", `${s.ry}deg`);
    // qo'yib yuborilgach inersiya bilan sekinlashadi
    const coast = () => { if (s.drag) return; s.ry += s.v; s.v *= 0.94; set(); if (Math.abs(s.v) > 0.05) s.raf = requestAnimationFrame(coast); };
    const el = rot.current?.parentElement; if (!el) return;
    const down = (e: PointerEvent) => { s.drag = true; s.x = e.clientX; s.y = e.clientY; s.v = 0; cancelAnimationFrame(s.raf); el.setPointerCapture(e.pointerId); el.classList.add("is-drag"); };
    const move = (e: PointerEvent) => {
      if (!s.drag) return;
      const dx = e.clientX - s.x, dy = e.clientY - s.y; s.x = e.clientX; s.y = e.clientY;
      s.v = dx * 0.5; s.ry += s.v; s.rx = Math.max(-40, Math.min(-6, s.rx - dy * 0.3));
      rot.current?.style.setProperty("--ry", `${s.ry}deg`); rot.current?.style.setProperty("--rx", `${s.rx}deg`);
    };
    const up = () => { if (!s.drag) return; s.drag = false; el.classList.remove("is-drag"); s.raf = requestAnimationFrame(coast); };
    el.addEventListener("pointerdown", down); el.addEventListener("pointermove", move); el.addEventListener("pointerup", up); el.addEventListener("pointercancel", up);
    return () => { cancelAnimationFrame(s.raf); el.removeEventListener("pointerdown", down); el.removeEventListener("pointermove", move); el.removeEventListener("pointerup", up); el.removeEventListener("pointercancel", up); };
  }, []);

  const shown = items.slice(0, 4);
  return (
    <div className="os-stage" aria-hidden>
      <div className="os-floor" />
      <div ref={rot} className="os-rot">
        <div className="os-sway">
          <div className="os-box">
            {shown.map((it, k) => (
              <span key={k} className="os-item" style={{ ["--k" as string]: k, ["--x" as string]: `${(k - (shown.length - 1) / 2) * 34}px` }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                {it.image ? <img src={it.image} alt="" /> : <i />}
              </span>
            ))}
            <i className="os-f os-back" /><i className="os-f os-left" /><i className="os-f os-right" /><i className="os-f os-bottom" />
            <span className="os-f os-front"><b className="os-band" /><em className="os-stamp">ENZO</em><span className="os-tag"><span className="os-string" /><span className="os-label"><i className="os-hole" /><small>№</small>{tag}</span></span></span>
            <span className="os-top">
              <i className="os-flap is-l" /><i className="os-flap is-r" /><i className="os-flap is-f" /><i className="os-flap is-b" />
              <b className="os-band is-x" /><b className="os-band is-y" />
            </span>
            <span className="os-bow"><i /><i /><b /></span>
          </div>
        </div>
      </div>
      <p className="os-hint">{hint}</p>
    </div>
  );
}

export function OrderSuccess({ id, locale, t, tc, regions, server }: {
  id: string; locale: Locale; t: Messages["orders"]; tc: Messages["checkout"]; regions: Messages["regions"]; server: ServerOrder;
}) {
  const [snap, setSnap] = useState<LastOrder | null>(null);
  const [ready, setReady] = useState(false);
  const [now, setNow] = useState(0);
  const [copied, setCopied] = useState(false);
  // sessionStorage faqat klientda — o'qib bo'lgach sahna bir vaqtda boshlanadi
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => { setSnap(readLastOrder(id)); setNow(Date.now()); setReady(true); }, [id]);

  const code = id.slice(0, 8).toUpperCase();
  const items = snap?.items ?? server?.items.map((i) => ({ ...i, price: 0, image: null })) ?? [];
  const total = server?.total ?? snap?.total ?? 0;
  const payment = server?.payment_method ?? snap?.payment ?? "cash";
  const stage = STAGE[server?.delivery ?? ""] ?? STAGE[server?.status ?? ""] ?? 1;
  const payWait = server?.status === "pending" && !["cash", "card_terminal"].includes(payment);
  const steps = t.journey.split("|");
  const at = new Date(snap?.at ?? now);
  const day = (n: number) => new Date(at.getTime() + n * 864e5);
  const eta = new Intl.DateTimeFormat(locale, { day: "numeric", month: "long" }).formatRange(day(1), day(3));
  const count = items.reduce((n, i) => n + i.quantity, 0);

  const copy = async () => {
    try { await navigator.clipboard.writeText(id); } catch {}
    setCopied(true); setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="os" style={{ ["--c" as string]: `${1.5 + Math.min(4, items.length) * 0.28}s` }}>
      <section className="os-hero">
        <div className="os-copy">
          <p className="os-eyebrow"><span>01.</span>{t.success}</p>
          <h1 className="os-title" aria-label={t.thanks}>
            {t.thanks.split(" ").map((w, j, all) => {
              const k0 = all.slice(0, j).join(" ").length + (j ? 1 : 0);
              return <Fragment key={j}>{j > 0 && " "}<span className="os-word" aria-hidden>{[...w].map((c, k) => <span key={k} className="os-ch" style={{ ["--k" as string]: k0 + k }}>{c}</span>)}</span></Fragment>;
            })}
          </h1>
          <svg viewBox="0 0 420 24" className="os-stitch" fill="none" aria-hidden>
            <defs><mask id="os-m"><path d="M2 14 C 70 2, 130 24, 210 12 S 350 4, 418 14" stroke="#fff" strokeWidth="6" pathLength={1} className="os-stitch-draw" /></mask></defs>
            <path d="M2 14 C 70 2, 130 24, 210 12 S 350 4, 418 14" stroke="currentColor" strokeWidth="1.6" strokeDasharray="7 6" strokeLinecap="round" mask="url(#os-m)" />
          </svg>
          <p className="os-lead">{t.lead}</p>

          <div className="os-num">
            <span className="text-[10px] tracking-[0.3em] text-ink-soft uppercase">{t.number}</span>
            <span className="font-display text-2xl tracking-[0.12em] tabular-nums">#{code}</span>
            <button type="button" onClick={copy} className={`os-copybtn ${copied ? "is-on" : ""}`} aria-live="polite">
              <span className="os-copy-ic" aria-hidden>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><rect x="8" y="8" width="12" height="12" rx="2" /><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" /></svg>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m5 12 5 5 9-10" pathLength={1} /></svg>
              </span>
              <span className="os-copy-t"><span>{t.copy}</span><span>{t.copied}</span></span>
            </button>
          </div>

          <div className="os-actions">
            <Link href={`/${locale}/orders`} className="pdp-add bag-go os-go"><span className="relative flex items-center justify-center gap-3">{t.mine}<span aria-hidden className="bag-go-arrow">→</span></span></Link>
            <Link href={`/${locale}/catalog`} className="shop-btn">{t.shop}<span aria-hidden>→</span></Link>
          </div>
        </div>

        <div className="os-scene">
          {ready ? <Parcel items={items} tag={code.slice(0, 6)} hint={t.drag} /> : <div className="os-stage" />}
          <figure className="os-note" aria-hidden>
            <span className="os-note-clip" />
            <p className="os-note-t">{t.note}</p>
            <p className="os-note-s">— {t.sign}</p>
          </figure>
        </div>
      </section>

      <section className="os-journey" style={{ ["--p" as string]: stage / 3 }}>
        <div className="os-track"><span className="os-track-fill" /><span className="os-needle" aria-hidden><svg viewBox="0 0 40 12" fill="none" stroke="currentColor" strokeWidth="1.3"><path d="M1 6h30" /><ellipse cx="34" cy="6" rx="4" ry="2.2" /><path d="M38 6h1" /></svg></span></div>
        <ol>
          {steps.map((s, k) => (
            <li key={k} className={k < stage ? "is-done" : k === stage ? "is-now" : ""} style={{ ["--k" as string]: k }}>
              <span className="os-dot">{k < stage && <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4"><path d="m6 12 4 4 8-9" pathLength={1} /></svg>}</span>
              <span className="os-step">{s}</span>
              {k === stage && <span className="os-now">{payWait && k === 1 ? t.payWait : t.now}</span>}
            </li>
          ))}
        </ol>
      </section>

      <section className="os-grid">
        <div className="os-card" style={{ ["--k" as string]: 0 }}>
          <p className="co-h"><span>02.</span>{fill(t.items, { n: count })}</p>
          <ul className="co-items">
            {items.map((it, k) => (
              <li key={k} style={{ ["--k" as string]: k }}>
                <span className="co-thumb">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  {it.image ? <img src={it.image} alt="" /> : <i className="os-swatch" />}
                  <b>{it.quantity}</b>
                </span>
                <span className="min-w-0 flex-1"><span className="block truncate text-sm">{it.title}</span>{it.size && <span className="text-xs text-ink-soft">{it.size}</span>}</span>
              </li>
            ))}
          </ul>
          <div className="bag-sum-total">
            <span className="text-[11px] tracking-[0.25em] uppercase">{t.total}</span>
            <Odometer value={ready ? total : 0} locale={locale} className="font-display text-3xl" />
          </div>
        </div>

        <dl className="os-card os-facts" style={{ ["--k" as string]: 1 }}>
          <p className="co-h"><span>03.</span>{t.eta}</p>
          <div className="os-eta">{ready ? eta : "\u00a0"}</div>
          <div className="os-fact"><dt>{t.pay}</dt><dd>{tc[payment as keyof typeof tc] as string ?? payment}{payWait && <span className="os-chip">{t.payWait}</span>}</dd></div>
          {snap && <div className="os-fact"><dt>{t.addr}</dt><dd>{[regions[snap.address.region as keyof typeof regions], snap.address.city, snap.address.line1].filter(Boolean).join(", ")}<span className="block text-xs text-ink-soft tabular-nums">{snap.address.phone}</span></dd></div>}
          <p className="os-call"><svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" /></svg>{t.call}</p>
          {payment === "uzum" && <p className="mt-3 text-xs text-ink-soft">{t.uzumHint} <b className="font-medium text-ink">{id}</b></p>}
        </dl>
      </section>
    </div>
  );
}
