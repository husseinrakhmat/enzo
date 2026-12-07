"use client";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { formatMoney, type Locale } from "@enzo/core/i18n";
import type { ProductCardData } from "@/features/catalog/types";

type T = { eyebrow: string; title: string; all: string; sale: string; view: string; prev: string; next: string };
const pad = (n: number) => String(n).padStart(2, "0");
// Vitrina kiyimi bo'lsa — model kiygan surat (body-NN), aks holda mahsulot surati
const photo = (src: string) => {
  const m = src.match(/^\/showcase\/(\d{2})-[a-z-]+\.webp$/);
  return m && +m[1] <= 11 ? `/showcase/body-${m[1]}.webp` : src;
};

// 3D triptix: markazdagi karta to'g'ri, yonlari "parda" kabi ichkariga buklanadi; fon — faol suratning xira nusxasi
function pose(d: number) {
  const a = Math.abs(d), s = Math.sign(d);
  if (a === 0) return { transform: "translate3d(-50%,0,0) rotateY(0deg) scale(1)", opacity: 1, z: 30 };
  if (a === 1) return { transform: `translate3d(calc(-50% + ${s * 82}%),0,-180px) rotateY(${s * 38}deg) scale(0.84)`, opacity: 1, z: 20 };
  if (a === 2) return { transform: `translate3d(calc(-50% + ${s * 150}%),0,-360px) rotateY(${s * 55}deg) scale(0.7)`, opacity: 0, z: 10 };
  return { transform: "translate3d(-50%,0,-500px) scale(0.6)", opacity: 0, z: 0 };
}

export function Sale({ items, t, locale }: { items: ProductCardData[]; t: T; locale: Locale }) {
  const list = items.filter((p) => p.image && p.compare_at_price && p.compare_at_price > p.price).slice(0, 7);
  const n = list.length;
  const [active, setActive] = useState(0);
  const root = useRef<HTMLElement>(null);
  const hover = useRef(false);
  const x0 = useRef<number | null>(null);

  const go = useCallback((d: number) => setActive((a) => (((a + d) % n) + n) % n), [n]);

  // Avtomatik aylanish: ko'rinib tursa va ustida turilmasa
  useEffect(() => {
    if (n < 2) return;
    let visible = false;
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; }, { threshold: 0.3 });
    if (root.current) io.observe(root.current);
    const id = setInterval(() => { if (visible && !hover.current && document.visibilityState === "visible") go(1); }, 5200);
    return () => { clearInterval(id); io.disconnect(); };
  }, [go, n]);

  if (n < 3) return null;
  const wrap = (d: number) => { const h = Math.floor(n / 2); return ((((d + h) % n) + n) % n) - h; };
  const cur = list[active];
  const off = Math.round((1 - cur.price / cur.compare_at_price!) * 100);

  return (
    <section ref={root} className="sale relative isolate overflow-hidden text-ivory"
      onPointerEnter={() => { hover.current = true; }} onPointerLeave={() => { hover.current = false; }}
      onKeyDown={(e) => { if (e.key === "ArrowLeft") go(-1); if (e.key === "ArrowRight") go(1); }}>
      {/* Fon: barcha suratlar ustma-ust, faoli ko'rinadi — almashganda yumshoq o'tish */}
      <div className="absolute inset-0 -z-10" aria-hidden>
        {list.map((p, i) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img key={p.id} src={photo(p.image!)} alt="" loading="lazy" className={`sale-bg ${i === active ? "is-on" : ""}`} />
        ))}
        <span className="sale-vignette" />
      </div>

      <div className="mx-auto flex max-w-[1400px] flex-wrap items-end justify-between gap-6 px-6 pt-20 md:px-12 md:pt-24">
        <div>
          <p data-reveal className="flex items-center gap-3 text-[11px] tracking-[0.35em] text-ivory/70 uppercase">
            <span className="sale-dot" />{t.eyebrow}
          </p>
          <h2 data-reveal className="mt-5 font-display text-4xl font-light md:text-6xl">{t.title}</h2>
        </div>
        <div data-reveal className="flex items-center gap-6">
          <span className="font-display text-5xl font-light tabular-nums md:text-6xl">{pad(active + 1)}<span className="text-lg text-ivory/50"> / {pad(n)}</span></span>
          <Link href={`/${locale}/catalog`} className="group flex items-center gap-2 border-b border-ivory/40 pb-1 text-[11px] tracking-[0.25em] uppercase hover:border-ivory">
            {t.all}<span className="transition group-hover:translate-x-1">→</span>
          </Link>
        </div>
      </div>

      <div className="sale-wrap relative mx-auto mt-10 max-w-[1400px] touch-pan-y select-none md:mt-12"
        onPointerDown={(e) => { x0.current = e.clientX; }}
        onPointerUp={(e) => { if (x0.current === null) return; const dx = e.clientX - x0.current; x0.current = null; if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1); }}>
        <div className="sale-stage absolute inset-0">
          {list.map((p, i) => {
            const d = wrap(i - active), P = pose(d);
            const center = d === 0;
            return (
              <div key={p.id} className="sale-card absolute top-0 left-1/2 h-full" aria-hidden={!center && Math.abs(d) > 1}
                style={{ transform: P.transform, opacity: P.opacity, zIndex: P.z, pointerEvents: Math.abs(d) > 1 ? "none" : "auto" }}>
                {center ? (
                  <Link href={`/${locale}/p/${p.slug}`} className="sale-face block size-full" aria-label={`${p.title} — ${t.view}`}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={photo(p.image!)} alt={p.title} draggable={false} className="sale-img" />
                    <span className="sale-shine" aria-hidden />
                    {/* Markaz kartasi ustidagi ma'lumot — har almashishda navbat bilan chiqadi */}
                    <div key={cur.id} className="sale-info pointer-events-none absolute inset-x-0 bottom-0 z-10 px-5 pb-6">
                      <span className="sale-badge" style={{ ["--i" as string]: 0 }}>−{off}% · {t.sale}</span>
                      <h3 className="mt-3 text-xl font-semibold tracking-[0.14em] uppercase md:text-2xl" style={{ ["--i" as string]: 1 }}>{cur.title}</h3>
                      <p className="mt-2 flex items-center gap-3 text-sm" style={{ ["--i" as string]: 2 }}>
                        <span className="h-px w-5 bg-ivory" />
                        <span className="font-medium tabular-nums">{formatMoney(cur.price, locale)}</span>
                        <s className="text-xs text-ivory/60 tabular-nums">{formatMoney(cur.compare_at_price!, locale)}</s>
                      </p>
                      <p className="mt-3 text-[10px] tracking-[0.25em] text-ivory/80 uppercase" style={{ ["--i" as string]: 3 }}>{t.view} ↗</p>
                    </div>
                  </Link>
                ) : (
                  <button type="button" onClick={() => go(d)} className="sale-face block size-full" aria-label={p.title} tabIndex={Math.abs(d) === 1 ? 0 : -1}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={photo(p.image!)} alt="" draggable={false} className="sale-img" />
                  </button>
                )}
                <span className="sale-dim" style={{ opacity: center ? 0 : 0.45 }} aria-hidden />
              </div>
            );
          })}
        </div>

        <button type="button" onClick={() => go(-1)} aria-label={t.prev} className="sale-arrow left-[max(1rem,calc(50%-min(36vw,330px)))]">‹</button>
        <button type="button" onClick={() => go(1)} aria-label={t.next} className="sale-arrow right-[max(1rem,calc(50%-min(36vw,330px)))]">›</button>
      </div>

      {/* Nuqtalar + avtomatik aylanish chizig'i */}
      <div className="mx-auto flex max-w-[1400px] items-center justify-center gap-2 px-6 pt-24 pb-20 md:pt-10 md:pb-24">
        {list.map((p, i) => (
          <button key={p.id} type="button" onClick={() => setActive(i)} aria-label={p.title} aria-current={i === active}
            className={`sale-pip ${i === active ? "is-on" : ""}`}><span key={i === active ? active : -1} /></button>
        ))}
      </div>
    </section>
  );
}
