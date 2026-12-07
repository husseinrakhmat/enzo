"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { formatMoney, type Locale, type Messages } from "@enzo/core/i18n";
import type { ShopItem } from "@/features/shop/data";
import { ShopCard, type CardT } from "@/features/shop/ShopCard";
import { wish } from "@/features/shop/wish";
import type { Zone } from "@/features/orders/CheckoutForm";
import { Odometer } from "./Odometer";
import { Steps } from "./Steps";
import { cart, useCart, type CartLine } from "./store";

type Info = Pick<ShopItem, "slug" | "hex" | "color" | "compare" | "variants" | "cat">;
const fill = (s: string, v: Record<string, string | number>) => s.replace(/\{(\w+)\}/g, (_, k) => String(v[k]));

// Bitta qator: rasm "postament"da, o'lchamni joyida almashtirish, soni, sevimlilarga ko'chirish
function Line({ l, info, t, locale, k, onRemove }: { l: CartLine; info?: Info; t: Messages["cart"]; locale: Locale; k: number; onRemove: (l: CartLine, toWish?: boolean) => void }) {
  const [out, setOut] = useState(false);
  const gone = (toWish?: boolean) => { setOut(true); setTimeout(() => onRemove(l, toWish), 480); };
  const sizes = info?.variants.filter((v) => v.size) ?? [];
  return (
    <li className={`bag-line ${out ? "is-out" : ""}`} style={{ ["--k" as string]: k, ["--tone" as string]: info?.hex ?? "#c9bdaf" }}>
      <div className="bag-line-in">
        <Link href={`/${locale}/p/${l.slug}`} className="bag-pic">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={l.image ?? ""} alt={l.title} className={info?.cat === "acc" ? "is-acc" : ""} />
        </Link>
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0">
              <Link href={`/${locale}/p/${l.slug}`} className="shop-title text-lg md:text-xl">{l.title}</Link>
              {info && <p className="mt-1 flex items-center gap-2 text-xs text-ink-soft"><span className="shop-dot mt-0 size-2.5" style={{ background: info.hex }} />{info.color}</p>}
            </div>
            <button type="button" onClick={() => gone()} className="bag-x" aria-label={t.remove}>×</button>
          </div>
          {sizes.length > 1 ? (
            <div className="mt-3 flex flex-wrap items-center gap-1.5">
              <span className="mr-1 text-[10px] tracking-[0.2em] text-ink-soft uppercase">{t.size}</span>
              {sizes.map((v) => (
                <button key={v.id} type="button" disabled={v.stock === 0} aria-pressed={v.id === l.variantId}
                  onClick={() => v.id !== l.variantId && cart.replace(l.variantId, { ...l, variantId: v.id, size: v.size })}
                  className={`shop-chip px-2.5 py-1 text-[11px] ${v.id === l.variantId ? "is-on" : ""}`}>{v.size}</button>
              ))}
            </div>
          ) : l.size && <p className="mt-3 text-xs text-ink-soft">{t.size}: {l.size}</p>}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <div className="pdp-qty h-10">
              <button type="button" onClick={() => (l.quantity > 1 ? cart.setQuantity(l.variantId, l.quantity - 1) : gone())} aria-label="−">−</button>
              <span key={l.quantity} className="pdp-qty-n text-sm tabular-nums">{l.quantity}</span>
              <button type="button" onClick={() => cart.setQuantity(l.variantId, l.quantity + 1)} aria-label="+">+</button>
            </div>
            <button type="button" onClick={() => { wish.toggle(l.slug); gone(true); }} className="link-underline text-[11px] text-ink-soft">♡ {t.toWish}</button>
            <p className="ml-auto text-right">
              {info?.compare && <s className="mr-2 text-xs text-ink-soft/70 tabular-nums">{formatMoney(info.compare * l.quantity, locale)}</s>}
              <Odometer value={l.price * l.quantity} locale={locale} className={info?.compare ? "text-danger" : ""} />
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
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  const remove = (l: CartLine) => {
    cart.setQuantity(l.variantId, 0);
    clearTimeout(timer.current);
    setUndo((u) => ({ l, n: (u?.n ?? 0) + 1 }));
    timer.current = setTimeout(() => setUndo(null), 5000);
  };
  const restore = () => { if (!undo) return; const { quantity, ...rest } = undo.l; cart.add(rest, quantity); setUndo(null); };

  const count = lines.reduce((n, l) => n + l.quantity, 0);
  const subtotal = lines.reduce((s, l) => s + l.price * l.quantity, 0);
  const saved = lines.reduce((s, l) => s + Math.max(0, (info[l.slug]?.compare ?? l.price) - l.price) * l.quantity, 0);
  const freeFrom = zone?.free_from ?? null;
  const fee = !zone ? 0 : freeFrom != null && subtotal >= freeFrom ? 0 : zone.fee;
  const inBag = new Set(lines.map((l) => l.slug));
  const rec = pairs.filter((p) => !inBag.has(p.slug)).slice(0, 8);
  const words = t.bag.split(" ");

  return (
    <main className="bag mx-auto w-full max-w-[1360px] px-4 pt-8 pb-24 md:px-8">
      <Steps labels={t.steps} current={0} />
      <header className="mt-10 flex flex-wrap items-end justify-between gap-4">
        <h1 className="font-display text-5xl leading-none font-light md:text-7xl">
          {words.map((w, k) => <span key={k} className="shop-mask"><span style={{ ["--d" as string]: 1 + k }}>{w}</span></span>)}
        </h1>
        <span key={count} className="bag-count">{fill(t.items, { n: count })}</span>
      </header>

      {!lines.length ? (
        <section className="bag-empty">
          <svg viewBox="0 0 120 90" className="bag-empty-hanger" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
            <path pathLength={1} d="M60 20a8 8 0 1 0-8-8M60 20v8L10 70h100L60 28" />
          </svg>
          <p className="mt-8 font-display text-3xl font-light md:text-4xl">{t.empty}</p>
          <p className="mt-3 max-w-sm text-sm text-ink-soft">{t.emptyText}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href={`/${locale}/catalog`} className="shop-btn is-fill">{t.continue}<span aria-hidden>→</span></Link>
            <Link href={`/${locale}/looks`} className="shop-btn">{t.showroom}<span aria-hidden>→</span></Link>
          </div>
        </section>
      ) : (
        <div className="mt-10 grid grid-cols-[minmax(0,1fr)] items-start gap-10 lg:grid-cols-[minmax(0,1fr)_400px] lg:gap-14">
          <div>
            {freeFrom != null && (
              <div className={`bag-free ${subtotal >= freeFrom ? "is-full" : ""}`} style={{ ["--p" as string]: Math.min(1, subtotal / freeFrom) }}>
                <p className="flex items-center gap-2 text-sm">
                  <svg viewBox="0 0 24 24" className="size-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M3 7h11v9H3zM14 10h4l3 3v3h-7M6.5 19a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3ZM17.5 19a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z" /></svg>
                  <span key={subtotal >= freeFrom ? "y" : "n"} className="bag-free-t">{subtotal >= freeFrom ? t.freeYes : fill(t.freeLeft, { x: formatMoney(freeFrom - subtotal, locale) })}</span>
                </p>
                <span className="bag-free-bar"><span /></span>
              </div>
            )}
            <ul className="grid gap-4">
              {lines.map((l, k) => <Line key={l.variantId} l={l} info={info[l.slug]} t={t} locale={locale} k={k} onRemove={remove} />)}
            </ul>
          </div>

          <aside className="bag-sum lg:sticky lg:top-28">
            <p className="text-[11px] tracking-[0.3em] uppercase">{t.summary}</p>
            <dl className="mt-6 grid gap-3 text-sm">
              <div className="flex justify-between"><dt className="text-ink-soft">{t.subtotal} · {count}</dt><dd><Odometer value={subtotal} locale={locale} /></dd></div>
              {saved > 0 && <div className="flex justify-between text-sage-dark"><dt>{t.savings}</dt><dd>− <Odometer value={saved} locale={locale} /></dd></div>}
              <div className="flex justify-between"><dt className="text-ink-soft">{t.delivery}</dt><dd>{fee ? formatMoney(fee, locale) : <span className="bag-free-tag">{tc.free}</span>}</dd></div>
            </dl>
            <div className="bag-sum-total">
              <span className="text-[11px] tracking-[0.25em] uppercase">{t.total}</span>
              <Odometer value={subtotal + fee} locale={locale} className="font-display text-3xl" />
            </div>
            <Link href={`/${locale}/checkout`} className="pdp-add bag-go">
              <span className="relative flex items-center justify-center gap-3">{t.checkout}<span aria-hidden className="bag-go-arrow">→</span></span>
            </Link>
            <ul className="mt-6 grid gap-2.5 text-xs text-ink-soft">
              {[t.eta, t.ret, t.secure].map((x, k) => <li key={k} className="flex items-center gap-2.5"><span className="text-sage">✦</span>{x}</li>)}
            </ul>
            <div className="mt-6 flex flex-wrap gap-2">{["Click", "Payme", "Uzum", "Cash"].map((p) => <span key={p} className="bag-pay">{p}</span>)}</div>
          </aside>
        </div>
      )}

      {rec.length > 0 && (
        <section className="mt-28">
          <p data-reveal className="text-[11px] tracking-[0.35em] text-ink-soft uppercase">{t.pairs}</p>
          <h2 data-reveal className="mt-3 font-display text-4xl font-light md:text-5xl">{t.pairsTitle}</h2>
          <div className="pdp-rail mt-10" data-lenis-prevent-horizontal>
            {rec.map((p, k) => <div key={p.slug} data-reveal="card" style={{ ["--d" as string]: k * 90 }} className="w-[68vw] shrink-0 snap-start sm:w-[42vw] md:w-[280px]"><ShopCard item={p} locale={locale} t={cardT} i={k} /></div>)}
          </div>
        </section>
      )}

      {undo && (
        <div key={undo.n} className="bag-undo" role="status">
          <span className="truncate"><b className="font-medium">{undo.l.title}</b> {t.removed}</span>
          <button type="button" onClick={restore} className="bag-undo-btn">{t.undo}</button>
          <span className="bag-undo-bar" aria-hidden />
        </div>
      )}
    </main>
  );
}
