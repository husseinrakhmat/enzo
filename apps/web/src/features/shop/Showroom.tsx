"use client";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { formatMoney, type Locale, type Messages } from "@enzo/core/i18n";
import { cart } from "@/features/cart/store";
import type { LookDef, ShopItem } from "./data";
import { ShopCard, type CardT } from "./ShopCard";
import { flyToCart } from "./wish";

type T = Messages["shop"];
type Look = LookDef & { items: ShopItem[] };
const fill = (s: string, o: Record<string, string | number>) => s.replace(/\{(\w+)\}/g, (_, k) => String(o[k] ?? ""));
const pad = (n: number) => String(n).padStart(2, "0");

// Halqa: modellar elliptik "pol" ustida aylanadi; oldingisi katta va aniq, orqadagilari kichik va xira
function Ring({ looks, active, onActive, onOpen, t }: { looks: Look[]; active: number; onActive: (k: number) => void; onOpen: () => void; t: T }) {
  const N = looks.length;
  const stage = useRef<HTMLDivElement>(null);
  const els = useRef<(HTMLButtonElement | null)[]>([]);
  const st = useRef({ pos: 0, target: 0, vel: 0, drag: false, x0: 0, p0: 0, moved: 0, hover: false, last: 0, w: 1000, vis: true, stop: false });
  const cb = useRef(onActive);
  useEffect(() => { cb.current = onActive; }, [onActive]);

  useEffect(() => {
    let raf = 0, cur = -1, t0 = performance.now();
    const ro = new ResizeObserver(([e]) => { st.current.w = e.contentRect.width; });
    if (stage.current) ro.observe(stage.current);
    // Avto-aylanish faqat halqa ko'rinib turganda va foydalanuvchi hali tegmagan bo'lsa
    const io = new IntersectionObserver(([e]) => { st.current.vis = e.isIntersecting; });
    if (stage.current) io.observe(stage.current);
    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      const q = st.current, k = Math.min(3, (now - t0) / 16.67); t0 = now;
      if (q.vis && !q.stop && !q.drag && !q.hover && now - q.last > 6000) { q.target += 1; q.last = now; }
      if (!q.drag) { q.vel += (q.target - q.pos) * 0.04 * k; q.vel *= Math.pow(0.8, k); q.pos += q.vel * k; }
      const R = Math.min(q.w * 0.42, 560);
      els.current.forEach((el, i) => {
        if (!el) return;
        let d = (i - q.pos) % N; if (d > N / 2) d -= N; if (d < -N / 2) d += N;
        const th = (d / N) * Math.PI * 2, x = Math.sin(th) * R, z = Math.cos(th);
        const depth = (z + 1) / 2; // 1 old, 0 orqa
        el.style.transform = `translate3d(calc(-50% + ${x.toFixed(1)}px), ${((1 - depth) * -46).toFixed(1)}px, 0) scale(${(0.42 + depth * 0.58).toFixed(3)})`;
        el.style.zIndex = String(Math.round(depth * 100));
        el.style.opacity = (0.25 + depth * 0.75).toFixed(3);
        el.style.filter = depth > 0.97 ? "none" : `blur(${((1 - depth) * 5).toFixed(2)}px) saturate(${(0.6 + depth * 0.4).toFixed(2)})`;
        el.style.setProperty("--depth", depth.toFixed(3));
      });
      const a = ((Math.round(q.pos) % N) + N) % N;
      if (a !== cur) { cur = a; cb.current(a); }
    };
    raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); };
  }, [N]);

  // Tashqaridan (nuqta/strelka) o'tish
  useEffect(() => {
    const q = st.current, a = ((Math.round(q.target) % N) + N) % N;
    if (a === active) return;
    let d = active - a; if (d > N / 2) d -= N; if (d < -N / 2) d += N;
    q.target += d; q.last = performance.now();
  }, [active, N]);

  const step = (d: number) => { const q = st.current; q.stop = true; q.target = Math.round(q.target) + d; q.last = performance.now(); };

  return (
    <div className="room-ring" ref={stage} tabIndex={0}
      onKeyDown={(e) => { if (e.key === "ArrowLeft") step(-1); if (e.key === "ArrowRight") step(1); }}
      onPointerEnter={() => { st.current.hover = true; }} onPointerLeave={() => { st.current.hover = false; }}
      onPointerDown={(e) => { const q = st.current; q.stop = true; q.drag = true; q.x0 = e.clientX; q.p0 = q.pos; q.moved = 0; }}
      onPointerMove={(e) => { const q = st.current; if (!q.drag) return; const dx = e.clientX - q.x0; q.moved = Math.max(q.moved, Math.abs(dx)); q.pos = q.p0 - dx / (q.w * 0.16); }}
      onPointerUp={() => { const q = st.current; if (!q.drag) return; q.drag = false; q.target = Math.round(q.pos); q.vel = 0; q.last = performance.now(); }}
      onPointerCancel={() => { st.current.drag = false; }}>
      <span className="room-floor" aria-hidden />
      <span className="room-spot" aria-hidden />
      {looks.map((l, i) => (
        <button key={l.id} ref={(el) => { els.current[i] = el; }} type="button" className={`room-model ${i === active ? "is-front" : ""}`} aria-label={l.name}
          onClick={() => { if (st.current.moved > 6) return; if (i === active) onOpen(); else onActive(i); }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={l.model} alt="" draggable={false} />
          <span className="room-feet" aria-hidden />
        </button>
      ))}
      <button type="button" onClick={() => step(-1)} className="room-arrow left-2 md:left-6" aria-label="‹">‹</button>
      <button type="button" onClick={() => step(1)} className="room-arrow right-2 md:right-6" aria-label="›">›</button>
      <span className="room-hint">{t.drag2}</span>
    </div>
  );
}

// Obraz bo'laklari: kartalar modeldan "uchib" chiqadi; har biriga o'lcham, so'ng butun obrazni savatga
function Pieces({ look, t, locale }: { look: Look; t: T; locale: Locale }) {
  const [sel, setSel] = useState<Record<string, string>>({});
  const [warn, setWarn] = useState(0);
  const [done, setDone] = useState(false);
  const [hot, setHot] = useState<number | null>(null);
  const total = look.items.reduce((s, i) => s + i.price, 0);
  const pick = (slug: string, id: string) => { setSel((s) => ({ ...s, [slug]: id })); setDone(false); };
  const need = look.items.filter((i) => i.variants.length > 1 && !sel[i.slug]);

  const addAll = () => {
    if (need.length) { setWarn((w) => w + 1); return; }
    look.items.forEach((i, k) => {
      const v = i.variants.find((x) => x.id === sel[i.slug]) ?? i.variants[0];
      cart.add({ variantId: v.id, slug: i.slug, title: i.title, size: v.size, price: i.price, image: i.image });
      setTimeout(() => flyToCart(document.querySelector(`[data-piece="${i.slug}"] img`)), k * 180);
    });
    setDone(true);
  };
  const dots = [{ x: 50, y: 30 }, { x: 46, y: 68 }, { x: 64, y: 44 }];

  return (
    <div className="grid grid-cols-[minmax(0,1fr)] items-start gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
      <div className="room-solo lg:sticky lg:top-24">
        <span className="room-solo-bg" aria-hidden />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img key={look.id} src={look.model} alt={look.name} className="room-solo-img" />
        {look.items.map((i, k) => (
          <span key={`${look.id}-${i.slug}`} className={`room-dot ${hot === k ? "is-hot" : ""}`} style={{ left: `${dots[k]?.x ?? 50}%`, top: `${dots[k]?.y ?? 50}%`, ["--k" as string]: k }}>{k + 1}</span>
        ))}
      </div>
      <div>
        <ul key={look.id} className="grid gap-4">
          {look.items.map((i, k) => {
            const miss = warn > 0 && need.includes(i);
            return (
              <li key={i.slug} data-piece={i.slug} className={`room-piece ${miss ? "is-miss" : ""}`} style={{ ["--k" as string]: k, ["--tone" as string]: i.hex }}
                onPointerEnter={() => setHot(k)} onPointerLeave={() => setHot(null)}>
                <span className="room-piece-n">{pad(k + 1)}</span>
                <Link href={`/${locale}/p/${i.slug}`} className="room-piece-img">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={i.image} alt={i.title} loading="lazy" />
                </Link>
                <div className="min-w-0 flex-1">
                  <Link href={`/${locale}/p/${i.slug}`} className="font-display text-xl leading-tight hover:text-sage">{i.title}</Link>
                  <p className="mt-1 text-sm text-ink-soft tabular-nums">{formatMoney(i.price, locale)} · {i.color}</p>
                  {i.variants.length > 1 && (
                    <div key={miss ? warn : 0} className={`mt-3 flex flex-wrap gap-1.5 ${miss ? "room-shake" : ""}`}>
                      {i.variants.map((v) => (
                        <button key={v.id} type="button" disabled={v.stock === 0} onClick={() => pick(i.slug, v.id)} className={`shop-chip px-3 py-1.5 text-xs ${sel[i.slug] === v.id ? "is-on" : ""}`}>{v.size}</button>
                      ))}
                    </div>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
        <div className="room-bar mt-6">
          <div><p className="text-[10px] tracking-[0.3em] text-ink-soft uppercase">{t.total} · {fill(t.items, { n: look.items.length })}</p><p key={total} className="room-total font-display text-3xl tabular-nums">{formatMoney(total, locale)}</p></div>
          <button type="button" onClick={addAll} className={`pdp-add ml-auto ${done ? "is-done" : ""}`}>
            <span className="pdp-add-fill" aria-hidden /><span className="relative">{done ? `✓ ${t.lookAdded}` : t.addLook}</span>
          </button>
        </div>
        <p className={`mt-3 h-4 text-xs text-danger transition-opacity ${warn && need.length ? "opacity-100" : "opacity-0"}`}>{t.pickSizes}</p>
      </div>
    </div>
  );
}

export function Showroom({ looks, items, t, cardT, locale }: { looks: Look[]; items: ShopItem[]; t: T; cardT: CardT; locale: Locale }) {
  const [active, setActive] = useState(0);
  const [tab, setTab] = useState(0);
  const pieces = useRef<HTMLElement>(null);
  const tabsBox = useRef<HTMLDivElement>(null);
  const look = looks[active];
  const tabs = t.tabs.split("|");
  const groups: ((i: ShopItem) => boolean)[] = [() => true, (i) => i.cat === "shirts" || i.cat === "knit", (i) => i.cat === "bottoms", (i) => i.cat === "outer", (i) => i.cat === "acc"];
  const list = items.filter(groups[tab]);
  const onActive = useCallback((k: number) => setActive(k), []);
  const open = () => {
    const l = (window as unknown as { __lenis?: { scrollTo: (el: Element, o?: object) => void } }).__lenis;
    if (pieces.current) { if (l) l.scrollTo(pieces.current, { offset: -80 }); else pieces.current.scrollIntoView({ behavior: "smooth" }); }
  };
  const switchTab = (k: number) => {
    const d = document as Document & { startViewTransition?: (cb: () => void) => unknown };
    if (d.startViewTransition) d.startViewTransition(() => flushSync(() => setTab(k))); else setTab(k);
  };
  useEffect(() => {
    const b = tabsBox.current?.querySelector<HTMLElement>("[aria-pressed=true]");
    if (b) { tabsBox.current!.style.setProperty("--pl", `${b.offsetLeft}px`); tabsBox.current!.style.setProperty("--pw", `${b.offsetWidth}px`); }
  }, [tab]);

  return (
    <main className="room w-full pb-24">
      <section className="room-hero">
        <div className="relative z-10 mx-auto flex max-w-[1440px] flex-wrap items-end justify-between gap-6 px-6 pt-10 md:px-12">
          <div>
            <p className="shop-hero-in flex items-center gap-3 text-[11px] tracking-[0.35em] text-ink-soft uppercase" style={{ ["--d" as string]: 0 }}><span className="room-live" />{t.roomEyebrow}</p>
            <h1 className="mt-4 font-display text-5xl leading-none font-light md:text-7xl">
              {t.roomTitle.split(" ").map((w, k) => <span key={k} className="shop-mask"><span style={{ ["--d" as string]: 1 + k }}>{w}</span></span>)}
            </h1>
          </div>
          <p className="shop-hero-in max-w-sm text-sm leading-relaxed text-ink-soft" style={{ ["--d" as string]: 3 }}>{t.roomText}</p>
        </div>

        <Ring looks={looks} active={active} onActive={onActive} onOpen={open} t={t} />

        <div className="relative z-10 mx-auto -mt-6 flex max-w-[1440px] flex-wrap items-center justify-between gap-6 px-6 md:px-12">
          <div key={look.id} className="room-caption">
            <p className="text-[10px] tracking-[0.3em] text-ink-soft uppercase">{fill(t.items, { n: look.items.length })} · {formatMoney(look.items.reduce((s, i) => s + i.price, 0), locale)}</p>
            <h2 className="mt-1 font-display text-4xl font-light md:text-5xl">{look.name}</h2>
          </div>
          <div className="flex items-center gap-5">
            <span className="font-display text-3xl tabular-nums">{pad(active + 1)}<span className="text-base text-ink-soft"> / {pad(looks.length)}</span></span>
            <div className="hidden gap-1.5 sm:flex">
              {looks.map((l, k) => <button key={l.id} type="button" onClick={() => setActive(k)} aria-label={l.name} className={`room-pip ${k === active ? "is-on" : ""}`} />)}
            </div>
            <button type="button" onClick={open} className="shop-btn is-fill">{t.view}<span aria-hidden>↓</span></button>
          </div>
        </div>
      </section>

      <section ref={pieces} className="mx-auto mt-28 max-w-[1300px] scroll-mt-24 px-6 md:px-12">
        <p data-reveal className="text-[11px] tracking-[0.35em] text-ink-soft uppercase">{look.name}</p>
        <h2 data-reveal className="mt-3 font-display text-4xl font-light md:text-6xl">{t.pieces}</h2>
        <p data-reveal className="mt-4 max-w-lg text-ink-soft">{t.piecesText}</p>
        <div className="mt-12"><Pieces key={look.id} look={look} t={t} locale={locale} /></div>
      </section>

      <section className="mx-auto mt-32 max-w-[1440px] px-6 md:px-12">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 data-reveal className="font-display text-4xl font-light md:text-5xl">{t.shopAll}</h2>
          <div ref={tabsBox} className="shop-pills">
            <span className="shop-pill-bg" aria-hidden />
            {tabs.map((n, k) => <button key={k} type="button" aria-pressed={tab === k} onClick={() => switchTab(k)} className="shop-pill" style={{ ["--k" as string]: k }}>{n}</button>)}
          </div>
        </div>
        <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 md:gap-x-6 xl:grid-cols-4">
          {list.map((p, k) => (
            <div key={p.slug} data-reveal="card" style={{ viewTransitionName: `r-${p.slug}`, ["--d" as string]: (k % 4) * 80 }}>
              <ShopCard item={p} locale={locale} t={cardT} i={k} />
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
