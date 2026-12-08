"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { formatMoney, type Locale, type Messages } from "@enzo/core/i18n";
import { cart } from "@/features/cart/store";
import type { ShopItem } from "./data";
import { ShopCard, Stars, type CardT } from "./ShopCard";
import { flyToCart, useWish, wish } from "./wish";
import { ReviewForm } from "@/features/reviews/ReviewForm";
import type { RealReview } from "@/features/reviews/repository";

type T = Messages["shop"];
type Review = { name: string; stars: number; months: number; title: string; text: string };
const fill = (s: string, o: Record<string, string | number>) => s.replace(/\{(\w+)\}/g, (_, k) => String(o[k] ?? ""));

// Aylanma stol: old/orqa — sudrab aylantiriladi, qo'yib yuborilsa eng yaqin tomonga prujinadek qaytadi
function Turntable({ item, t }: { item: ShopItem; t: T }) {
  const views = [{ k: "front", src: item.image }, ...(item.back ? [{ k: "back", src: item.back }] : []), ...(item.body ? [{ k: "model", src: item.body }] : [])];
  const [view, setView] = useState(0);
  const spin = useRef<HTMLDivElement>(null);
  const st = useRef({ a: 0, target: 0, v: 0, drag: false, x: 0, a0: 0 });
  const hasBack = !!item.back;

  useEffect(() => {
    let raf = 0;
    const loop = () => {
      raf = requestAnimationFrame(loop);
      const q = st.current;
      if (!q.drag) { q.v += (q.target - q.a) * 0.06; q.v *= 0.78; q.a += q.v; }
      spin.current?.style.setProperty("--a", `${q.a.toFixed(2)}deg`);
      spin.current?.style.setProperty("--s", Math.abs(Math.cos((q.a * Math.PI) / 180)).toFixed(3));
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);

  const go = (k: number) => {
    setView(k);
    if (views[k].k !== "model") st.current.target = Math.round(st.current.target / 360) * 360 + (views[k].k === "back" ? 180 : 0);
  };
  const isModel = views[view]?.k === "model";

  return (
    <div className="pdp-gallery" style={{ ["--tone" as string]: item.hex }}>
      <div className={`pdp-stage ${isModel ? "is-model" : ""}`}
        onPointerDown={(e) => { if (isModel || !hasBack) return; const q = st.current; q.drag = true; q.x = e.clientX; q.a0 = q.a; (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId); }}
        onPointerMove={(e) => { const q = st.current; if (q.drag) q.a = q.a0 + (e.clientX - q.x) * 0.5; }}
        onPointerUp={() => {
          const q = st.current; if (!q.drag) return; q.drag = false; q.target = Math.round(q.a / 180) * 180;
          const back = Math.round(q.target / 180) % 2 !== 0;
          setView(views.findIndex((v) => v.k === (back ? "back" : "front")));
        }}>
        <span className="pdp-halo" aria-hidden />
        <div ref={spin} className="pdp-spin">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={item.image} alt={item.title} draggable={false} className={`pdp-face ${item.cat === "acc" ? "is-acc" : ""}`} />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          {item.back && <img src={item.back} alt="" draggable={false} className="pdp-face pdp-face-back" />}
        </div>
        <span className="pdp-shadow" aria-hidden />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {item.body && <img src={item.body} alt="" className="pdp-model" draggable={false} />}
        {hasBack && !isModel && <span className="pdp-drag">↔ {t.drag}</span>}
        {views.length > 1 && <>
          <button type="button" className="pdp-arrow left-4" onClick={() => go((view - 1 + views.length) % views.length)} aria-label="‹">‹</button>
          <button type="button" className="pdp-arrow right-4" onClick={() => go((view + 1) % views.length)} aria-label="›">›</button>
        </>}
      </div>
      <div className="mt-4 flex gap-3">
        {views.map((v, k) => (
          <button key={v.k} type="button" onClick={() => go(k)} className={`pdp-thumb ${view === k ? "is-on" : ""}`} style={{ ["--k" as string]: k }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={v.src} alt="" className={v.k === "model" ? "object-cover" : "object-contain p-2"} />
            <span>{v.k === "front" ? t.front : v.k === "back" ? t.back : t.onModel}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

function SizeGuide({ t, onClose }: { t: T; onClose: () => void }) {
  const head = t.guideHead.split("|");
  const rows = [["XS", "80–84", "62–66", "155–162"], ["S", "86–90", "68–72", "160–167"], ["M", "92–96", "74–78", "165–172"], ["L", "98–102", "80–84", "170–178"], ["XL", "104–110", "86–92", "175–185"]];
  useEffect(() => { const k = (e: KeyboardEvent) => e.key === "Escape" && onClose(); addEventListener("keydown", k); return () => removeEventListener("keydown", k); }, [onClose]);
  return (
    <div className="pdp-modal" role="dialog" aria-modal="true" aria-label={t.guide}>
      <button type="button" className="absolute inset-0 bg-ink/40 backdrop-blur-sm" onClick={onClose} aria-label="×" />
      <div className="pdp-modal-card">
        <div className="mb-6 flex items-center justify-between"><h3 className="font-display text-2xl">{t.guide}</h3><button type="button" onClick={onClose} className="grid size-9 place-items-center rounded-full bg-ink/5 transition hover:rotate-90 hover:bg-ink/10">×</button></div>
        <table className="w-full text-sm">
          <thead><tr>{head.map((h) => <th key={h} className="bg-sage/15 px-3 py-2.5 text-left text-[11px] font-medium tracking-[0.12em] uppercase first:rounded-l-lg last:rounded-r-lg">{h}</th>)}</tr></thead>
          <tbody>{rows.map((r, k) => <tr key={r[0]} className="pdp-row border-b border-line" style={{ ["--k" as string]: k }}>{r.map((c, j) => <td key={j} className={`px-3 py-3 tabular-nums ${j === 0 ? "font-medium" : "text-ink-soft"}`}>{c}</td>)}</tr>)}</tbody>
        </table>
      </div>
    </div>
  );
}

type Row = { key: string; name: string; stars: number; ago: number; when: string; title: string; text: string; photos: string[]; verified: boolean; size: string | null; fit: number | null };

/** Rasmni kattalashtirish: ←/→ va Esc, fon bosilsa yopiladi */
function Lightbox({ list, at, onClose }: { list: string[]; at: number; onClose: () => void }) {
  const [i, setI] = useState(at);
  useEffect(() => {
    const k = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); if (e.key === "ArrowRight") setI((x) => (x + 1) % list.length); if (e.key === "ArrowLeft") setI((x) => (x - 1 + list.length) % list.length); };
    addEventListener("keydown", k);
    return () => removeEventListener("keydown", k);
  }, [list.length, onClose]);
  return (
    <div className="rv-lb" role="dialog" aria-modal onClick={onClose}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img key={list[i]} src={list[i]} alt="" onClick={(e) => e.stopPropagation()} />
      {list.length > 1 && <p className="rv-lb-n tabular-nums">{i + 1} / {list.length}</p>}
    </div>
  );
}

function Reviews({ item, reviews, real, t, rv, locale }: { item: ShopItem; reviews: Review[]; real: RealReview[]; t: T; rv: Messages["rv"]; locale: Locale }) {
  const [sort, setSort] = useState<"new" | "top" | "photo">("new");
  const [n, setN] = useState(3);
  const [lb, setLb] = useState<{ list: string[]; at: number } | null>(null);
  const fits = rv.fits.split("|");
  const rows: Row[] = [
    ...real.map((r, i) => ({ key: r.id, name: r.name, stars: r.stars, ago: i / 1000, // bazadan yangisi birinchi keladi
      when: new Date(r.date).toLocaleDateString(locale, { day: "numeric", month: "long" }), title: r.title, text: r.text, photos: r.photos, verified: r.verified, size: r.size, fit: r.fit })),
    ...reviews.map((v) => ({ key: v.name, name: v.name, stars: v.stars, ago: v.months * 30, when: fill(t.ago, { n: v.months }), title: v.title, text: v.text, photos: [], verified: true, size: null, fit: null })),
  ];
  // Umumiy baho: namunaviy statistika + haqiqiy sharhlar
  const count = item.reviews + real.length;
  const r = count ? (item.rating * item.reviews + real.reduce((a, x) => a + x.stars, 0)) / count : 0;
  const base = [Math.round((item.rating - 4) * 100), Math.round((5 - item.rating) * 70), 4, 2, 1].map((x) => Math.max(1, x));
  const bs = base.reduce((a, b) => a + b, 0);
  const dist = base.map((d, k) => (item.reviews ? (d / bs) * item.reviews : 0) + real.filter((x) => x.stars === 5 - k).length);
  const sum = dist.reduce((a, b) => a + b, 0) || 1;
  const pics = real.flatMap((x) => x.photos);
  const list = rows.filter((x) => sort !== "photo" || x.photos.length).sort((a, b) => (sort === "top" ? b.stars - a.stars : a.ago - b.ago));
  return (
    <div>
      <div className="grid items-center gap-8 border-b border-line pb-10 md:grid-cols-[260px_1px_minmax(0,1fr)] md:gap-12">
        <div className="text-center">
          <p className="font-display text-6xl font-light">{r.toFixed(1)}<span className="ml-2 font-sans text-sm text-ink-soft">{t.outOf}</span></p>
          <Stars value={r} className="mt-3 text-xl" />
          <p className="mt-2 text-xs text-ink-soft">{fill(t.reviewsN, { n: count })}</p>
        </div>
        <span className="hidden h-full bg-line md:block" />
        <ul className="grid gap-2.5">
          {dist.map((d, k) => (
            <li key={k} className="flex items-center gap-3 text-xs">
              <span className="w-14 shrink-0 text-ink-soft">{5 - k} {t.star}</span>
              <span className="pdp-bar"><span style={{ ["--w" as string]: `${(d / sum) * 100}%`, ["--k" as string]: k }} /></span>
            </li>
          ))}
        </ul>
      </div>
      <div className="mt-8"><ReviewForm slug={item.slug} sizes={item.variants.map((v) => v.size).filter((x): x is string => !!x)} t={rv} locale={locale} /></div>
      {pics.length > 0 && (
        <div className="mt-10">
          <p className="eyebrow text-ink-soft">{rv.gallery}</p>
          <ul className="rv-strip mt-4">
            {pics.map((u, k) => (
              <li key={u} style={{ ["--k" as string]: k }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <button type="button" onClick={() => setLb({ list: pics, at: k })}><img src={u} alt="" loading="lazy" /></button>
              </li>
            ))}
          </ul>
        </div>
      )}
      <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
        <div><h3 className="font-display text-2xl">{t.list}</h3><p className="mt-1 text-xs text-ink-soft">{fill(t.showing, { n: count, k: Math.min(n, list.length) })}</p></div>
        <div className="flex gap-2">
          {(["new", "top", "photo"] as const).filter((s) => s !== "photo" || pics.length).map((s) => (
            <button key={s} type="button" onClick={() => setSort(s)} className={`shop-chip ${sort === s ? "is-on" : ""}`}>{s === "new" ? t.newest : s === "top" ? t.top : rv.withPhotos}</button>
          ))}
        </div>
      </div>
      <ul className="mt-6 grid gap-4">
        {list.slice(0, n).map((v, k) => (
          <li key={v.key} className="pdp-review" style={{ ["--k" as string]: k }}>
            <div className="flex items-center gap-4">
              <span className="pdp-avatar" style={{ ["--h" as string]: (v.name.charCodeAt(0) * 37) % 360 }}>{v.name.split(" ").map((x) => x[0]).join("")}</span>
              <div><p className="text-sm font-medium">{v.name}</p>{v.verified && <p className="text-[11px] text-sage">✓ {t.verified}</p>}</div>
              <span className="ml-auto text-xs text-ink-soft">{v.when}</span>
            </div>
            {v.title && <p className="mt-4 font-medium">{v.title}</p>}
            <p className="mt-1.5 text-sm leading-relaxed whitespace-pre-line text-ink-soft">{v.text}</p>
            {v.photos.length > 0 && (
              <ul className="rv-pics mt-4">
                {v.photos.map((u, i) => (
                  <li key={u} style={{ ["--i" as string]: i }}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <button type="button" onClick={() => setLb({ list: v.photos, at: i })}><img src={u} alt="" loading="lazy" /></button>
                  </li>
                ))}
              </ul>
            )}
            <p className="mt-3 flex flex-wrap items-center gap-2 text-xs"><Stars value={v.stars} />{v.stars.toFixed(1)}
              {v.size && <span className="rv-tag">{fill(rv.took, { s: v.size })}</span>}
              {v.fit != null && <span className="rv-tag">{fits[v.fit + 1]}</span>}
            </p>
          </li>
        ))}
      </ul>
      {n < list.length && <button type="button" onClick={() => setN(list.length)} className="shop-btn mt-6">{t.more}</button>}
      {lb && <Lightbox list={lb.list} at={lb.at} onClose={() => setLb(null)} />}
    </div>
  );
}

export function ProductView({ item, related, reviews, real, rv, t, tp, cardT, locale, catName }: { item: ShopItem; related: ShopItem[]; reviews: Review[]; real: RealReview[]; rv: Messages["rv"]; t: T; tp: Messages["product"]; cardT: CardT; locale: Locale; catName: string }) {
  const router = useRouter();
  const avg = item.reviews + real.length ? (item.rating * item.reviews + real.reduce((a, x) => a + x.stars, 0)) / (item.reviews + real.length) : 0;
  const liked = useWish().includes(item.slug);
  const [size, setSize] = useState<string | null>(item.variants.length === 1 ? item.variants[0].id : null);
  const [qty, setQty] = useState(1);
  const [warn, setWarn] = useState(0);
  const [added, setAdded] = useState(false);
  const [tab, setTab] = useState(0);
  const [guide, setGuide] = useState(false);
  const [copied, setCopied] = useState(false);
  const sizes = useRef<HTMLDivElement>(null);
  const tabs = useRef<HTMLDivElement>(null);
  const rail = useRef<HTMLDivElement>(null);
  const v = item.variants.find((x) => x.id === size);
  const off = item.compare ? Math.round((1 - item.price / item.compare) * 100) : 0;

  // Tanlangan o'lcham / tab ostidagi siljuvchi ko'rsatkich
  useEffect(() => {
    for (const box of [sizes.current, tabs.current]) {
      const b = box?.querySelector<HTMLElement>("[aria-pressed=true],[aria-selected=true]");
      if (box) { box.style.setProperty("--pl", `${b?.offsetLeft ?? 0}px`); box.style.setProperty("--pw", `${b?.offsetWidth ?? 0}px`); box.style.setProperty("--po", b ? "1" : "0"); }
    }
  }, [size, tab]);

  const add = (then?: () => void) => {
    if (!v) { setWarn((w) => w + 1); return; }
    cart.add({ variantId: v.id, slug: item.slug, title: item.title, size: v.size, price: item.price, image: item.image }, qty);
    flyToCart(document.querySelector(".pdp-face"));
    setAdded(true); setTimeout(() => setAdded(false), 2200);
    then?.();
  };
  const share = async () => { await navigator.clipboard?.writeText(location.href); setCopied(true); setTimeout(() => setCopied(false), 1600); };
  const tabNames = [t.desc, t.info, `${t.reviews} (${item.reviews + real.length})`];

  return (
    <main className="pdp mx-auto w-full max-w-[1360px] px-4 pt-6 pb-24 md:px-8">
      <nav className="pdp-crumbs" aria-label="breadcrumb">
        {[[t.home, `/${locale}`], [t.shop, `/${locale}/catalog`], [catName, `/${locale}/catalog?category=${item.cat}`]].map(([l, h], k) => (
          <span key={k} style={{ ["--k" as string]: k }}><Link href={h} className="link-underline">{l}</Link><i>/</i></span>
        ))}
        <span style={{ ["--k" as string]: 3 }} className="text-ink">{item.title}</span>
      </nav>

      <div className="mt-6 grid grid-cols-[minmax(0,1fr)] gap-10 md:grid-cols-[minmax(0,1.08fr)_minmax(0,1fr)] lg:gap-16">
        <Turntable item={item} t={t} />

        <div className="pdp-info">
          <p className="pdp-in text-[11px] tracking-[0.3em] text-ink-soft uppercase" style={{ ["--k" as string]: 0 }}>{catName}</p>
          <h1 className="mt-3 font-display text-4xl leading-[1.05] font-light md:text-5xl">
            {item.title.split(" ").map((w, k) => <span key={k} className="shop-mask"><span style={{ ["--d" as string]: 1 + k }}>{w}</span></span>)}
          </h1>
          <button type="button" onClick={() => { setTab(2); tabs.current?.scrollIntoView({ behavior: "smooth", block: "center" }); }} className="pdp-in mt-4 flex items-center gap-2 text-xs text-ink-soft hover:text-ink" style={{ ["--k" as string]: 2 }}>
            <Stars value={avg} className="text-sm" />{avg.toFixed(1)} · {fill(t.reviewsN, { n: item.reviews + real.length })}
          </button>
          <p className="pdp-in mt-6 flex items-baseline gap-3" style={{ ["--k" as string]: 3 }}>
            <span className={`whitespace-nowrap text-2xl tabular-nums md:text-3xl ${off ? "text-danger" : ""}`}>{formatMoney(item.price * qty, locale)}</span>
            {off > 0 && <><s className="text-base text-ink-soft/70 tabular-nums">{formatMoney(item.compare! * qty, locale)}</s><span className="shop-badge is-sale">−{off}%</span></>}
          </p>
          <p className="pdp-in mt-5 max-w-md leading-relaxed text-ink-soft" style={{ ["--k" as string]: 4 }}>{item.description}</p>

          <div className="pdp-in mt-8 flex items-center gap-3 text-sm" style={{ ["--k" as string]: 5 }}>
            <span className="text-ink-soft">{t.color}:</span><span>{item.color}</span>
            <span className="shop-swatch is-on ml-1" style={{ ["--c" as string]: item.hex }} />
          </div>

          {item.variants[0]?.size && (
            <div className="pdp-in mt-6" style={{ ["--k" as string]: 6 }}>
              <div className="flex items-center justify-between text-sm"><span className="text-ink-soft">{t.size}{v?.size && <b className="ml-1 font-medium text-ink">{v.size}</b>}</span>
                <button type="button" onClick={() => setGuide(true)} className="link-underline text-xs">{t.guide}</button></div>
              <div ref={sizes} key={warn} className={`pdp-sizes mt-3 ${warn ? "is-warn" : ""}`}>
                <span className="pdp-size-bg" aria-hidden />
                {item.variants.map((x) => (
                  <button key={x.id} type="button" disabled={x.stock === 0} aria-pressed={x.id === size} onClick={() => { setSize(x.id); setWarn(0); }} className="pdp-size">{x.size}</button>
                ))}
              </div>
              <p className={`mt-2 h-4 text-xs ${warn ? "text-danger" : v && v.stock <= 5 ? "text-[#b07a3c]" : "text-sage"}`}>
                {warn && !v ? tp.chooseSize : v ? (v.stock <= 5 ? `${t.few}: ${v.stock}` : `● ${t.inStock}`) : ""}
              </p>
            </div>
          )}

          <div className="pdp-in mt-5 flex flex-wrap items-center gap-3" style={{ ["--k" as string]: 7 }}>
            <div className="pdp-qty">
              <button type="button" onClick={() => setQty(Math.max(1, qty - 1))} aria-label="−">−</button>
              <span key={qty} className="pdp-qty-n tabular-nums">{qty}</span>
              <button type="button" onClick={() => setQty(Math.min(9, qty + 1))} aria-label="+">+</button>
            </div>
            <button type="button" onClick={() => add()} className={`pdp-add ${added ? "is-done" : ""}`}>
              <span className="pdp-add-fill" aria-hidden />
              <span className="relative">{added ? `✓ ${tp.added}` : tp.addToCart}</span>
            </button>
            <button type="button" onClick={() => add(() => router.push(`/${locale}/checkout`))} className="shop-btn">{t.buy}</button>
            <button type="button" onClick={() => wish.toggle(item.slug)} aria-pressed={liked} aria-label={t.wish} className={`shop-heart static ${liked ? "is-on" : ""}`}>
              <svg viewBox="0 0 24 24" className="size-[18px]"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z" /></svg><span className="shop-heart-burst" aria-hidden />
            </button>
          </div>

          <dl className="pdp-in mt-8 grid gap-2 border-t border-line pt-6 text-xs" style={{ ["--k" as string]: 8 }}>
            <div className="flex gap-2"><dt className="text-ink-soft">{t.sku}:</dt><dd>{item.sku}</dd></div>
            <div className="flex gap-2"><dt className="text-ink-soft">{t.tags}:</dt><dd>{catName}, {item.color}, ENZO</dd></div>
            <div className="flex items-center gap-2"><dt className="text-ink-soft">{t.share}:</dt>
              <dd className="flex gap-2">
                <button type="button" className="pdp-share" onClick={() => open(`https://t.me/share/url?url=${encodeURIComponent(location.href)}`, "_blank", "noopener")} aria-label="Telegram">
                  <svg viewBox="0 0 24 24" className="size-3.5" fill="currentColor"><path d="M21 4 3 11l5 2 2 6 3-4 5 4 3-15ZM9 13l8-6-6 7" /></svg></button>
                <button type="button" onClick={share} className="pdp-share" aria-label={t.share}>{copied ? "✓" : <svg viewBox="0 0 24 24" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M10 14a4 4 0 0 0 5.6 0l3-3a4 4 0 0 0-5.6-5.6l-1 1M14 10a4 4 0 0 0-5.6 0l-3 3a4 4 0 0 0 5.6 5.6l1-1" /></svg>}</button>
              </dd>
            </div>
          </dl>
        </div>
      </div>

      {/* Tablar */}
      <section className="mt-24">
        <div ref={tabs} className="pdp-tabs" role="tablist">
          <span className="pdp-tab-line" aria-hidden />
          {tabNames.map((n, k) => <button key={k} type="button" role="tab" aria-selected={tab === k} onClick={() => setTab(k)} className="pdp-tab">{n}</button>)}
        </div>
        <div key={tab} className="pdp-panel mt-10">
          {tab === 0 && (
            <div className="grid gap-10 md:grid-cols-2">
              <p className="font-display text-2xl leading-snug font-light md:text-3xl">{item.description}</p>
              <ul className="grid content-start gap-4 text-sm text-ink-soft">
                {[`${t.material}: ${item.material}`, `${t.care}: ${t.careV}`, `${t.origin}: ${t.originV}`].map((x, k) => <li key={k} className="pdp-row flex gap-3 border-b border-line pb-4" style={{ ["--k" as string]: k }}><span className="text-sage">✦</span>{x}</li>)}
              </ul>
            </div>
          )}
          {tab === 1 && (
            <table className="w-full overflow-hidden rounded-2xl text-sm ring-1 ring-line">
              <thead><tr className="bg-sage text-ivory"><th className="px-5 py-3.5 text-left text-[11px] font-medium tracking-[0.18em] uppercase">{t.feature}</th><th className="px-5 py-3.5 text-left text-[11px] font-medium tracking-[0.18em] uppercase">{t.value}</th></tr></thead>
              <tbody>
                {[[t.material, item.material], [t.sizes, item.variants.map((x) => x.size).filter(Boolean).join(", ") || "—"], [t.color, item.color], [t.origin, t.originV], [t.brand, "ENZO"], [t.care, t.careV]].map(([a, b], k) => (
                  <tr key={k} className="pdp-row odd:bg-surface/60 even:bg-mist/40" style={{ ["--k" as string]: k }}><td className="w-1/3 px-5 py-3.5 text-ink-soft">{a}</td><td className="px-5 py-3.5">{b}</td></tr>
                ))}
              </tbody>
            </table>
          )}
          {tab === 2 && <Reviews item={item} reviews={reviews} real={real} t={t} rv={rv} locale={locale} />}
        </div>
      </section>

      {/* O'xshashlar */}
      {related.length > 0 && (
        <section className="mt-28">
          <div className="flex items-end justify-between gap-6">
            <div><p data-reveal className="text-[11px] tracking-[0.35em] text-ink-soft uppercase">{t.related}</p><h2 data-reveal className="mt-3 font-display text-4xl font-light md:text-5xl">{t.relatedTitle}</h2></div>
            <div className="flex gap-2">
              {[-1, 1].map((d) => <button key={d} type="button" onClick={() => rail.current?.scrollBy({ left: d * rail.current.clientWidth * 0.7, behavior: "smooth" })} className="pdp-arrow static translate-y-0" aria-label={d < 0 ? "‹" : "›"}>{d < 0 ? "‹" : "›"}</button>)}
            </div>
          </div>
          <div ref={rail} className="pdp-rail mt-10" data-lenis-prevent-horizontal>
            {related.map((p, k) => <div key={p.slug} data-reveal="card" style={{ ["--d" as string]: k * 90 }} className="w-[68vw] shrink-0 snap-start sm:w-[42vw] md:w-[300px]"><ShopCard item={p} locale={locale} t={cardT} i={k} /></div>)}
          </div>
        </section>
      )}

      {guide && <SizeGuide t={t} onClose={() => setGuide(false)} />}
    </main>
  );
}
