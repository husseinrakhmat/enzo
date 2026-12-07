"use client";
import Link from "next/link";
import { useRef, useState } from "react";
import { formatMoney, type Locale } from "@enzo/core/i18n";
import { cart } from "@/features/cart/store";
import type { ShopItem } from "./data";
import { flyToCart, useWish, wish } from "./wish";

export type CardT = { new: string; hit: string; sale: string; added: string; turn: string; wish: string };

export function Stars({ value, className = "" }: { value: number; className?: string }) {
  return (
    <span className={`shop-stars ${className}`} style={{ ["--v" as string]: `${(value / 5) * 100}%` }} aria-label={`${value}/5`}>
      <span aria-hidden>★★★★★</span><span aria-hidden className="shop-stars-on">★★★★★</span>
    </span>
  );
}

// Atelye plitasi: kiyim ilgichda suzadi; ustiga kelinsa 3D aylanib orqasini ko'rsatadi
export function ShopCard({ item, locale, t, i = 0 }: { item: ShopItem; locale: Locale; t: CardT; i?: number }) {
  const card = useRef<HTMLDivElement>(null);
  const img = useRef<HTMLImageElement>(null);
  const liked = useWish().includes(item.slug);
  const [done, setDone] = useState<string | null>(null);
  const off = item.compare ? Math.round((1 - item.price / item.compare) * 100) : 0;
  const href = `/${locale}/p/${item.slug}`;

  const tilt = (e: React.PointerEvent) => {
    const r = card.current!.getBoundingClientRect();
    card.current!.style.setProperty("--px", ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
    card.current!.style.setProperty("--py", ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
  };
  const add = (v: ShopItem["variants"][number]) => {
    cart.add({ variantId: v.id, slug: item.slug, title: item.title, size: v.size, price: item.price, image: item.image });
    flyToCart(img.current);
    setDone(v.id);
    setTimeout(() => setDone(null), 1600);
  };

  return (
    <article className="shop-card" style={{ ["--i" as string]: i, ["--tone" as string]: item.hex }}>
      <div ref={card} className={`shop-tile ${item.back ? "can-turn" : ""}`} onPointerMove={tilt}
        onPointerLeave={() => { card.current!.style.setProperty("--px", "0"); card.current!.style.setProperty("--py", "0"); }}>
        <Link href={href} className="shop-turn" aria-label={item.title}>
          <span className="shop-side">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img ref={img} src={item.image} alt={item.title} loading="lazy" draggable={false} className={`shop-img ${item.cat === "acc" ? "is-acc" : ""}`} />
          </span>
          {item.back && (
            <span className="shop-side shop-side-back" aria-hidden>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={item.back} alt="" loading="lazy" draggable={false} className="shop-img" />
            </span>
          )}
        </Link>
        <span className="shop-floor" aria-hidden />
        <div className="pointer-events-none absolute top-3 left-3 z-10 flex flex-col items-start gap-1.5">
          {off > 0 && <span className="shop-badge is-sale">−{off}%</span>}
          {item.badge && <span className="shop-badge">{item.badge === "new" ? t.new : t.hit}</span>}
        </div>
        <button type="button" onClick={() => wish.toggle(item.slug)} aria-pressed={liked} aria-label={t.wish} className={`shop-heart ${liked ? "is-on" : ""}`}>
          <svg viewBox="0 0 24 24" className="size-[18px]"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z" /></svg>
          <span className="shop-heart-burst" aria-hidden />
        </button>
        {item.back && <span className="shop-turn-hint" aria-hidden>↻ {t.turn}</span>}
        <div className="shop-quick">
          {item.variants.map((v) => (
            <button key={v.id} type="button" disabled={v.stock === 0} onClick={() => add(v)} className={`shop-size ${done === v.id ? "is-done" : ""}`}>
              {done === v.id ? "✓" : v.size ?? "+"}
            </button>
          ))}
        </div>
        {done && <span className="shop-toast" aria-live="polite">{t.added}</span>}
      </div>
      <div className="shop-meta">
        <div className="flex items-start justify-between gap-3">
          <Link href={href} className="shop-title">{item.title}</Link>
          <span className="shop-dot" style={{ background: item.hex }} title={item.color} />
        </div>
        <div className="mt-1.5 flex items-center justify-between gap-3 text-sm">
          <p className="tabular-nums">
            <span className={off ? "text-danger" : ""}>{formatMoney(item.price, locale)}</span>
            {off > 0 && <s className="ml-2 text-xs text-ink-soft/70">{formatMoney(item.compare!, locale)}</s>}
          </p>
          <span className="flex items-center gap-1 text-[11px] text-ink-soft"><Stars value={item.rating} />{item.rating}</span>
        </div>
      </div>
    </article>
  );
}
