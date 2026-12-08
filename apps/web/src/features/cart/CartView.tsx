"use client";
import Link from "next/link";
import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import { formatMoney, type Locale, type Messages } from "@enzo/core/i18n";
import type { ShopItem } from "@/features/shop/data";
import { ShopCard, type CardT } from "@/features/shop/ShopCard";
import { flyTo, wish } from "@/features/shop/wish";
import type { Zone } from "@/features/orders/CheckoutForm";
import { Odometer } from "./Odometer";
import { Steps } from "./Steps";
import { cart, useCart, type CartLine } from "./store";

/*
  Savat — "Shisha javon".
  Har bir buyum shisha tokchada turadi (aksi bilan), soni oshsa orqasida "taxlam" paydo bo'ladi,
  xulosa — chop etilayotgan shisha chek. Motion: A17 niqobli sarlavha · A19 sanagich · A36 stagger ·
  A54 o'lcham "tabletka"si · A55 toast + qaytarish halqasi · A59 bo'sh holat · B01 prujina · B12 3D egilish ·
  B33 suyuq shisha yaltirog'i · B48 xoreografiya · B54 fon dreyfi · B55 magnit tugma.
*/
type Info = Pick<ShopItem, "slug" | "hex" | "color" | "compare" | "variants" | "cat">;
const fill = (s: string, v: Record<string, string | number>) => s.replace(/\{(\w+)\}/g, (_, k) => String(v[k]));
const v = (o: Record<string, string | number>) => o as CSSProperties;
const still = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
const fine = () => matchMedia("(pointer: fine)").matches && !still();
const SPRING = "cubic-bezier(.34,1.56,.64,1)";

// Shisha yaltirog'i kursor ortidan
const glare = (e: React.PointerEvent<HTMLElement>) => {
  const el = e.currentTarget, r = el.getBoundingClientRect();
  el.style.setProperty("--lx", `${e.clientX - r.left}px`);
  el.style.setProperty("--ly", `${e.clientY - r.top}px`);
};
// B01: bosilganda prujina
const press = (el: Element | null, k = 0.94) => {
  if (!el || still()) return;
  (el as HTMLElement).animate([{ scale: 1 }, { scale: k }, { scale: 1.04 }, { scale: 1 }], { duration: 480, easing: SPRING });
};

/** A54: o'lchamlar — faol o'lcham ostida "tabletka" yuguradi */
function Sizes({ l, sizes, label }: { l: CartLine; sizes: Info["variants"]; label: string }) {
  const box = useRef<HTMLDivElement>(null);
  const idx = Math.max(0, sizes.findIndex((s) => s.id === l.variantId));
  useLayoutEffect(() => {
    const b = box.current?.querySelectorAll<HTMLButtonElement>("button")[idx];
    if (b && box.current) { box.current.style.setProperty("--x", `${b.offsetLeft}px`); box.current.style.setProperty("--w", `${b.offsetWidth}px`); }
  }, [idx]);
  return (
    <div className="ct-sizes">
      <span className="ct-cap">{label}</span>
      <div ref={box} className="ct-seg" role="radiogroup" aria-label={label}>
        <span className="ct-seg-pill" aria-hidden />
        {sizes.map((s) => (
          <button key={s.id} type="button" role="radio" disabled={s.stock === 0} aria-checked={s.id === l.variantId}
            onClick={() => s.id !== l.variantId && cart.replace(l.variantId, { ...l, variantId: s.id, size: s.size })}>{s.size}</button>
        ))}
      </div>
    </div>
  );
}

/** Bitta qator — shisha tokcha */
function Line({ l, info, t, locale, k, onRemove }: { l: CartLine; info?: Info; t: Messages["cart"]; locale: Locale; k: number; onRemove: (l: CartLine) => void }) {
  const [out, setOut] = useState<"" | "x" | "wish">("");
  const [dir, setDir] = useState(1);
  const pic = useRef<HTMLImageElement>(null);
  const gone = (mode: "x" | "wish") => {
    if (mode === "wish") { wish.toggle(l.slug); flyTo(pic.current, 'header a[href$="/wishlist"]'); }
    setOut(mode);
    setTimeout(() => onRemove(l), still() ? 0 : 560);
  };
  const qty = (d: number, e: React.MouseEvent<HTMLButtonElement>) => {
    press(e.currentTarget, 0.85);
    setDir(d);
    if (l.quantity + d < 1) return gone("x");
    cart.setQuantity(l.variantId, l.quantity + d);
    if (d > 0 && pic.current && !still()) pic.current.animate([{ translate: "0 0" }, { translate: "0 -10px" }, { translate: "0 0" }], { duration: 520, easing: SPRING });
  };
  // B12: tokchadagi buyum kursorga qarab buriladi
  const tilt = (e: React.PointerEvent<HTMLAnchorElement>) => {
    if (e.pointerType !== "mouse" || !fine()) return;
    const el = e.currentTarget, r = el.getBoundingClientRect();
    el.style.setProperty("--tx", String((e.clientX - r.left) / r.width - 0.5));
    el.style.setProperty("--ty", String((e.clientY - r.top) / r.height - 0.5));
  };
  const rest = (e: React.PointerEvent<HTMLAnchorElement>) => { e.currentTarget.style.setProperty("--tx", "0"); e.currentTarget.style.setProperty("--ty", "0"); };
  const sizes = info?.variants.filter((x) => x.size) ?? [];
  const acc = info?.cat === "acc";
  return (
    <li className={`ct-line ${out ? `is-out is-${out}` : ""}`} style={v({ "--k": k, "--tone": info?.hex ?? "#c9bdaf" })}>
      <div className="ct-card" onPointerMove={glare}>
        <span className="ct-glint" aria-hidden />
        <Link href={`/${locale}/p/${l.slug}`} className="ct-shelf" onPointerMove={tilt} onPointerLeave={rest} style={v({ "--q": Math.min(l.quantity - 1, 2) })}>
          <span className="ct-stack" aria-hidden><i /><i /></span>
          <span className="ct-stage">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img ref={pic} src={l.image ?? ""} alt={l.title} className={`ct-img ${acc ? "is-acc" : ""}`} draggable={false} />
          </span>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={l.image ?? ""} alt="" aria-hidden className={`ct-mirror ${acc ? "is-acc" : ""}`} draggable={false} />
          {l.quantity > 1 && <span key={l.quantity} className="ct-badge">×{l.quantity}</span>}
        </Link>

        <div className="ct-body">
          <div className="ct-top">
            <div className="min-w-0">
              <Link href={`/${locale}/p/${l.slug}`} className="ct-title">{l.title}</Link>
              {info && <p className="ct-color"><i style={{ background: info.hex }} />{info.color}</p>}
            </div>
            <button type="button" onClick={() => gone("x")} className="ct-x" aria-label={t.remove}>
              <svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18" /></svg>
            </button>
          </div>

          {sizes.length > 1 ? <Sizes l={l} sizes={sizes} label={t.size} /> : l.size && <p className="ct-cap mt-3">{t.size}: {l.size}</p>}

          <div className="ct-foot">
            <div className="ct-qty" role="group" aria-label={t.qty}>
              <button type="button" onClick={(e) => qty(-1, e)} aria-label="−"><svg viewBox="0 0 24 24"><path d="M6 12h12" /></svg></button>
              <span className="ct-qty-n" aria-live="polite"><span key={l.quantity} style={v({ "--d": dir })}>{l.quantity}</span></span>
              <button type="button" onClick={(e) => qty(1, e)} aria-label="+"><svg viewBox="0 0 24 24"><path d="M6 12h12M12 6v12" /></svg></button>
            </div>
            <button type="button" onClick={() => gone("wish")} className="ct-wish">
              <svg viewBox="0 0 24 24"><path d="M12 20s-7-4.4-9-9.2C1.7 7.6 4 4.5 7.2 4.5c2 0 3.6 1.2 4.8 2.8 1.2-1.6 2.8-2.8 4.8-2.8 3.2 0 5.5 3.1 4.2 6.3C19 15.6 12 20 12 20Z" /></svg>
              <span>{t.toWish}</span>
            </button>
            <p className="ct-price">
              {info?.compare && <s>{formatMoney(info.compare * l.quantity, locale)}</s>}
              <Odometer value={l.price * l.quantity} locale={locale} className={info?.compare ? "is-sale" : ""} />
            </p>
          </div>
        </div>
      </div>
    </li>
  );
}

export function CartView({ t, tc, locale, info, zone, pairs, cardT }: {
  t: Messages["cart"]; tc: Messages["checkout"]; locale: Locale; info: Record<string, Info>; zone: Zone | null; pairs: ShopItem[]; cardT: CardT;
}) {
  const lines = useCart();
  const [undo, setUndo] = useState<{ l: CartLine; n: number } | null>(null);
  const [ready, setReady] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const go = useRef<HTMLAnchorElement>(null);
  useEffect(() => () => clearTimeout(timer.current), []);
  // Birinchi kirish xoreografiyasidan keyin yangi qatorlar kechikishsiz kiradi
  useEffect(() => { const id = setTimeout(() => setReady(true), 1800); return () => clearTimeout(id); }, []);

  const remove = (l: CartLine) => {
    cart.setQuantity(l.variantId, 0);
    clearTimeout(timer.current);
    setUndo((u) => ({ l, n: (u?.n ?? 0) + 1 }));
    timer.current = setTimeout(() => setUndo(null), 5000);
  };
  const restore = () => { if (!undo) return; const { quantity, ...rest } = undo.l; cart.add(rest, quantity); setUndo(null); clearTimeout(timer.current); };

  const count = lines.reduce((n, l) => n + l.quantity, 0);
  const subtotal = lines.reduce((s, l) => s + l.price * l.quantity, 0);
  const saved = lines.reduce((s, l) => s + Math.max(0, (info[l.slug]?.compare ?? l.price) - l.price) * l.quantity, 0);
  const freeFrom = zone?.free_from ?? null;
  const fee = !zone ? 0 : freeFrom != null && subtotal >= freeFrom ? 0 : zone.fee;
  const full = freeFrom != null && subtotal >= freeFrom;
  const inBag = new Set(lines.map((l) => l.slug));
  const rec = pairs.filter((p) => !inBag.has(p.slug)).slice(0, 8);
  const words = t.bag.split(" ");
  const tones = lines.map((l) => info[l.slug]?.hex).filter(Boolean).slice(0, 2) as string[];
  // Bir xil mahsulotning turli o'lchamlari uchun barqaror kalit (o'lcham almashsa qator qayta tug'ilmaydi)
  const seen = new Map<string, number>();
  const keys = lines.map((l) => { const n = seen.get(l.slug) ?? 0; seen.set(l.slug, n + 1); return `${l.slug}#${n}`; });

  // B55: magnit tugma
  const magnet = (e: React.PointerEvent<HTMLAnchorElement>) => {
    glare(e);
    if (e.pointerType !== "mouse" || !fine()) return;
    const el = e.currentTarget, r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${((e.clientX - r.left) / r.width - 0.5) * 10}px`);
    el.style.setProperty("--my", `${((e.clientY - r.top) / r.height - 0.5) * 8}px`);
  };
  const unmagnet = (e: React.PointerEvent<HTMLAnchorElement>) => { e.currentTarget.style.setProperty("--mx", "0px"); e.currentTarget.style.setProperty("--my", "0px"); };

  return (
    <main className="ct relative isolate mx-auto w-full max-w-[1360px] px-4 pt-8 pb-24 md:px-8" style={tones.length ? v({ "--t1": tones[0], "--t2": tones[1] ?? tones[0] }) : undefined}>
      {/* B54: fon — savatdagi buyumlar rangida sekin suzadi */}
      <div className="ct-amb" aria-hidden><i /><i /><i /></div>

      <Steps labels={t.steps} current={0} />
      <header className="ct-hero">
        <div>
          <p className="pf-label pf-label-hero"><span>01.</span> {t.title}</p>
          <h1 className="ct-h1" aria-label={t.bag}>
            {words.map((w, k) => <span key={k} className="ct-wm" aria-hidden><span style={v({ "--k": k })}>{w}</span></span>)}
          </h1>
        </div>
        <span className="ct-count"><span key={count}>{fill(t.items, { n: count })}</span></span>
      </header>

      {!lines.length ? (
        <section className="ct-empty">
          <svg viewBox="0 0 120 90" className="ct-hanger" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
            <path pathLength={1} d="M60 20a8 8 0 1 0-8-8M60 20v8L10 70h100L60 28" />
          </svg>
          <span className="ct-hanger-shadow" aria-hidden />
          <h2>{t.empty}</h2>
          <p>{t.emptyText}</p>
          <div className="ct-empty-cta">
            <Link href={`/${locale}/catalog`} className="ct-btn is-fill" onPointerMove={glare}>{t.continue}<span aria-hidden>→</span></Link>
            <Link href={`/${locale}/looks`} className="ct-btn" onPointerMove={glare}>{t.showroom}<span aria-hidden>→</span></Link>
          </div>
        </section>
      ) : (
        <div className="ct-grid">
          <div>
            {freeFrom != null && (
              <div className={`ct-free ${full ? "is-full" : ""}`} style={v({ "--p": Math.min(1, subtotal / freeFrom) })} onPointerMove={glare}>
                <span className="ct-glint" aria-hidden />
                <p className="ct-free-t">
                  <span className="ct-free-ico" aria-hidden>
                    {full
                      ? <svg key="y" viewBox="0 0 24 24"><path pathLength={1} d="M5 12.5 10 17 19 7" /></svg>
                      : <svg key="n" viewBox="0 0 24 24"><path d="M3 7h11v9H3zM14 10h4l3 3v3h-7M6.5 19a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3ZM17.5 19a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z" /></svg>}
                  </span>
                  <span key={full ? "y" : "n"} className="ct-swap">{full ? t.freeYes : fill(t.freeLeft, { x: formatMoney(freeFrom - subtotal, locale) })}</span>
                </p>
                <span className="ct-tube"><span className="ct-liquid" /><span className="ct-tip" /></span>
              </div>
            )}
            <ul className={`ct-list ${ready ? "is-ready" : ""}`}>
              {lines.map((l, k) => <Line key={keys[k]} l={l} info={info[l.slug]} t={t} locale={locale} k={k} onRemove={remove} />)}
            </ul>
          </div>

          {/* Shisha chek — yuqoridan pastga "chop etiladi" */}
          <aside className="ct-sum lg:sticky lg:top-28" onPointerMove={glare}>
            <span className="ct-glint" aria-hidden />
            <p className="ct-cap">{t.summary}</p>
            <dl className="ct-rows">
              <div style={v({ "--k": 0 })}><dt>{t.subtotal} · {count}</dt><dd><Odometer value={subtotal} locale={locale} /></dd></div>
              {saved > 0 && <div className="is-save" style={v({ "--k": 1 })}><dt>{t.savings}</dt><dd>− <Odometer value={saved} locale={locale} /></dd></div>}
              <div style={v({ "--k": 2 })}><dt>{t.delivery}</dt><dd>{fee ? formatMoney(fee, locale) : <span key="free" className="ct-free-tag">{tc.free}</span>}</dd></div>
            </dl>
            <div className="ct-total">
              <span className="ct-cap">{t.total}</span>
              <Odometer value={subtotal + fee} locale={locale} className="ct-total-n" />
            </div>
            <Link ref={go} href={`/${locale}/checkout`} className="ct-go" onPointerMove={magnet} onPointerLeave={unmagnet} onPointerDown={() => press(go.current, 0.96)}>
              <span className="ct-go-glint" aria-hidden />
              <span className="ct-go-t">{t.checkout}<span aria-hidden className="ct-go-arrow">→</span></span>
            </Link>
            <ul className="ct-perks">
              {[t.eta, t.ret, t.secure].map((x, k) => <li key={k} style={v({ "--k": k })}><span aria-hidden>✦</span>{x}</li>)}
            </ul>
            <div className="ct-pays">{["Click", "Payme", "Uzum", "Cash"].map((p, k) => <span key={p} className="ct-pay" style={v({ "--k": k })}>{p}</span>)}</div>
          </aside>
        </div>
      )}

      {rec.length > 0 && (
        <section className="mt-28">
          <p data-reveal className="pf-label"><span>02.</span> {t.pairs}</p>
          <h2 data-reveal className="mt-3 font-display text-4xl font-light md:text-5xl">{t.pairsTitle}</h2>
          <div className="pdp-rail mt-10" data-lenis-prevent-horizontal>
            {rec.map((p, k) => <div key={p.slug} data-reveal="card" style={{ ["--d" as string]: k * 90 }} className="w-[68vw] shrink-0 snap-start sm:w-[42vw] md:w-[280px]"><ShopCard item={p} locale={locale} t={cardT} i={k} /></div>)}
          </div>
        </section>
      )}

      {/* A55: qaytarish — shisha toast, halqa 5 soniyada tugaydi */}
      {undo && (
        <div key={undo.n} className="ct-undo" role="status">
          <svg className="ct-ring" viewBox="0 0 36 36" aria-hidden><circle cx="18" cy="18" r="15" pathLength={1} /></svg>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          {undo.l.image && <img src={undo.l.image} alt="" className="ct-undo-img" />}
          <span className="truncate"><b className="font-medium">{undo.l.title}</b> {t.removed}</span>
          <button type="button" onClick={restore} className="ct-undo-btn">{t.undo}</button>
        </div>
      )}
    </main>
  );
}
