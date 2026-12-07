"use client";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { formatMoney, type Locale, type Messages } from "@enzo/core/i18n";
import { cart } from "@/features/cart/store";
import type { ShowcaseItem } from "@/features/showcase/repository";

type T = Messages["looks"];
type S = Messages["showcase"];
const N = 7;
const pad = (n: number) => String(n).padStart(2, "0");
// Halqa bo'yicha eng qisqa masofa: [-N/2, N/2)
const wrap = (d: number) => ((((d + N / 2) % N) + N) % N) - N / 2;

// Cover Flow geometriyasi: markazdagi karta to'liq, yon kartalar akkordeon tasmalardek qisilib, perspektivada buriladi
function layout(d: number, w: number) {
  const a = Math.abs(d), s = Math.sign(d), near = Math.min(a, 1);
  const strip = w * 0.2;
  const x = s * (near * w * 0.66 + Math.max(0, a - 1) * strip);
  const ry = -s * near * 42;
  const sc = 1 - Math.min(a, 3) * 0.05;
  return {
    transform: `translate3d(${x.toFixed(1)}px,0,${(-near * 140 - Math.max(0, a - 1) * 40).toFixed(1)}px) rotateY(${ry.toFixed(2)}deg) scale(${sc.toFixed(3)})`,
    zIndex: 100 - Math.round(a * 10),
    a,
  };
}

type Props = { items: ShowcaseItem[]; t: T; s: S; addToCart: string; added: string; locale: Locale };

export function Lookbook({ items, t, s, addToCart, added, locale }: Props) {
  const looks = items.filter((p) => p.body).slice(0, N);
  const stage = useRef<HTMLDivElement>(null);
  const cards = useRef<(HTMLButtonElement | null)[]>([]);
  const st = useRef({ pos: 0, target: 0, vel: 0, drag: false, x0: 0, p0: 0, moved: 0, hover: false, w: 300, lx: 0, lt: 0, dv: 0, acc: 0 });
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState<number | null>(null);
  const openRef = useRef<number | null>(null);
  useEffect(() => { openRef.current = open; }, [open]);

  // Bitta rAF sikl: prujina bilan pos → target, har karta transformi to'g'ridan-to'g'ri DOMga
  useEffect(() => {
    let raf = 0, prev = performance.now(), visible = false, last = -1, idle = 0;
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
    if (stage.current) io.observe(stage.current);
    const measure = () => { const el = cards.current[0]; if (el) st.current.w = el.offsetWidth; };
    measure(); addEventListener("resize", measure);
    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      const dt = Math.min(48, now - prev); prev = now;
      if (!visible) return;
      const q = st.current;
      // Avtomatik aylanish: ko'rinib tursa, ustida turmasa va ochilmagan bo'lsa
      if (!q.drag && !q.hover && openRef.current === null) {
        idle += dt;
        if (idle > 3200) { idle = 0; q.target += 1; }
      } else idle = 0;
      // Kritik so'ndirilgan prujina: tez, lekin sakramasdan joyiga tushadi
      if (!q.drag) {
        const k = dt / 16;
        q.vel += (q.target - q.pos) * 0.045 * k;
        q.vel *= Math.pow(0.72, k);
        q.pos += q.vel * k;
        if (Math.abs(q.target - q.pos) < 0.0005 && Math.abs(q.vel) < 0.0005) { q.pos = q.target; q.vel = 0; }
      }
      for (let i = 0; i < cards.current.length; i++) {
        const el = cards.current[i]; if (!el) continue;
        const L = layout(wrap(i - q.pos), q.w);
        el.style.transform = L.transform;
        el.style.zIndex = String(L.zIndex);
        el.style.setProperty("--a", (1 - Math.min(L.a, 1)).toFixed(3));
        el.style.setProperty("--dim", (Math.min(L.a, 3) * 0.14).toFixed(3));
        // Halqaning orqa tomoni (|d|≈3.5) chap-o'ngga sakraydi — u yerda karta ko'rinmas bo'ladi
        const o = Math.max(0, Math.min(1, (3.45 - L.a) / 0.6));
        el.style.opacity = o.toFixed(3);
        el.style.visibility = o < 0.01 ? "hidden" : "visible";
      }
      const c = ((Math.round(q.pos) % N) + N) % N;
      if (c !== last) { last = c; setActive(c); }
    };
    raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); io.disconnect(); removeEventListener("resize", measure); };
  }, []);

  const go = useCallback((d: number) => { st.current.target = Math.round(st.current.target) + d; }, []);
  const to = (i: number) => { const q = st.current; q.target = Math.round(q.pos) + wrap(i - q.pos); };

  const down = (e: React.PointerEvent) => {
    const q = st.current; q.drag = true; q.x0 = e.clientX; q.p0 = q.pos; q.moved = 0; q.vel = 0;
    q.lx = e.clientX; q.lt = performance.now(); q.dv = 0;
  };
  const move = (e: React.PointerEvent) => {
    const q = st.current; if (!q.drag) return;
    const dx = e.clientX - q.x0; q.moved = Math.max(q.moved, Math.abs(dx));
    if (q.moved > 4 && !(e.currentTarget as HTMLElement).hasPointerCapture(e.pointerId)) (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    q.pos = q.p0 - dx / (q.w * 0.55);
    const now = performance.now(), ddt = Math.max(1, now - q.lt);
    q.dv = q.dv * 0.6 + (-(e.clientX - q.lx) / (q.w * 0.55) / ddt) * 0.4; q.lx = e.clientX; q.lt = now;
  };
  // Qo'yib yuborilganda inersiya: tez silkitilsa bir nechta karta o'tadi
  const up = () => {
    const q = st.current; if (!q.drag) return;
    q.drag = false;
    const fresh = performance.now() - q.lt < 80 ? q.dv : 0;
    const proj = q.pos + Math.max(-3, Math.min(3, fresh * 260));
    q.target = Math.round(proj); q.vel = fresh * 16 * 0.5;
  };
  const click = (i: number) => {
    if (st.current.moved > 6) return;
    if (i !== active) to(i); else setOpen(i);
  };
  const wheel = (e: React.WheelEvent) => {
    if (Math.abs(e.deltaX) < Math.abs(e.deltaY)) return;
    // Trackpad: deltaX yig'iladi, har ~80px bitta karta; maqsad joriy holatdan 2 tadan uzoqlashmaydi
    const q = st.current; q.acc += e.deltaX;
    while (Math.abs(q.acc) >= 80) {
      const d = Math.sign(q.acc); q.acc -= d * 80;
      if (Math.abs(q.target + d - q.pos) <= 2) q.target = Math.round(q.target) + d;
    }
  };

  if (looks.length < N) return null;
  const cur = looks[active];

  return (
    <section className="look relative overflow-hidden py-20 md:py-28">
      <div className="mx-auto max-w-[1400px] px-6 md:px-12">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p data-reveal className="flex items-center gap-3 text-[11px] tracking-[0.35em] text-ink-soft uppercase">
              <span className="h-px w-10 bg-ink/30" />{t.eyebrow}
            </p>
            <h2 data-reveal className="mt-5 font-display text-4xl font-light md:text-6xl">{t.title}</h2>
          </div>
          <div data-reveal className="flex items-center gap-3">
            <button type="button" onClick={() => go(-1)} aria-label={s.prev} className="look-nav grid size-11 place-items-center rounded-full ring-1 ring-ink/20 hover:bg-ink hover:text-ivory">←</button>
            <span className="w-16 text-center text-[11px] tracking-[0.2em] tabular-nums">{pad(active + 1)} / {pad(N)}</span>
            <button type="button" onClick={() => go(1)} aria-label={s.next} className="look-nav grid size-11 place-items-center rounded-full ring-1 ring-ink/20 hover:bg-ink hover:text-ivory">→</button>
          </div>
        </div>
      </div>

      <div ref={stage} data-reveal="scale" data-lenis-prevent-wheel=""
        onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}
        onPointerEnter={() => { st.current.hover = true; }} onPointerLeave={() => { st.current.hover = false; up(); }}
        onWheel={wheel}
        onKeyDown={(e) => { if (e.key === "ArrowLeft") go(-1); if (e.key === "ArrowRight") go(1); }}
        className="look-stage relative mx-auto mt-12 h-[min(72svh,560px)] max-w-[1400px] touch-pan-y select-none">
        {looks.map((p, i) => {
          const L = layout(wrap(i), 300);
          return (
            <button key={p.slug} ref={(el) => { cards.current[i] = el; }} type="button"
              onClick={() => click(i)} aria-label={`${p.title} — ${t.open}`} aria-current={i === active}
              className="look-card absolute top-0 left-1/2 h-full w-[min(68vw,360px)] -ml-[min(34vw,180px)] overflow-hidden rounded-[1.4rem] bg-[#d9d4cc] text-left"
              style={{ transform: L.transform, zIndex: L.zIndex, ["--a" as string]: String(1 - Math.min(L.a, 1)), ["--dim" as string]: String(Math.min(L.a, 3) * 0.12) }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.body!} alt={p.title} draggable={false} className="look-img absolute inset-0 size-full object-cover" />
              <span className="look-shade absolute inset-0" aria-hidden />
              <span className="look-ui absolute inset-0">
                <span className="absolute top-4 left-4 rounded-full bg-white/85 px-3 py-1 text-[9px] tracking-[0.2em] uppercase">{t.new}</span>
                <span className="look-vert absolute top-5 right-4 text-[10px] tracking-[0.25em] uppercase">{t.collection}</span>
                <span className="look-vert absolute right-4 bottom-24 max-h-[50%] truncate font-display text-lg">{p.title}</span>
                <span className="absolute right-4 bottom-4 text-right">
                  <span className="block text-[9px] tracking-[0.2em] text-ink-soft uppercase">{s.price}</span>
                  <span className="text-sm tabular-nums">{formatMoney(p.price, locale)}</span>
                </span>
              </span>
            </button>
          );
        })}
        <button type="button" onClick={() => setOpen(active)} aria-label={t.open}
          className="look-open absolute -bottom-6 left-1/2 z-[200] grid size-12 -translate-x-1/2 place-items-center rounded-full bg-ink text-ivory">
          <Bag />
        </button>
      </div>

      <p key={cur?.slug} className="look-caption mt-12 text-center text-[11px] tracking-[0.3em] text-ink-soft uppercase">
        {cur?.title} · <span className="text-ink">{t.hint}</span>
      </p>

      {open !== null && (
        <Expanded key="x" items={looks} at={open} from={() => cards.current[open] ?? null} t={t} s={s} addToCart={addToCart} added={added} locale={locale}
          onStep={(d) => { const n = (((open + d) % N) + N) % N; setOpen(n); to(n); }}
          onJump={(n) => { setOpen(n); to(n); }}
          onClose={() => setOpen(null)} />
      )}
    </section>
  );
}

// Ochilgan karta: tanlangan kartadan butun ekranga kattalashadi (FLIP), fon — shaffof shisha blur
function Expanded({ items, at, from, t, s, addToCart, added, locale, onStep, onJump, onClose }: {
  items: ShowcaseItem[]; at: number; from: () => HTMLElement | null; t: T; s: S; addToCart: string; added: string; locale: Locale;
  onStep: (d: number) => void; onJump: (i: number) => void; onClose: () => void;
}) {
  const p = items[at];
  const panel = useRef<HTMLDivElement>(null);
  const [closing, setClosing] = useState(false);
  const [pick, setPick] = useState<{ slug: string; size: string | null; ok: boolean; warn: number }>({ slug: p.slug, size: null, ok: false, warn: 0 });
  const cur = pick.slug === p.slug ? pick : { slug: p.slug, size: null, ok: false, warn: 0 };
  const first = useRef(true);
  const swipe = useRef<number | null>(null);

  const flip = useCallback((reverse: boolean) => {
    const el = panel.current, src = from(); if (!el || !src) return null;
    const a = src.getBoundingClientRect(), b = el.getBoundingClientRect();
    const k = `translate(${a.left - b.left}px,${a.top - b.top}px) scale(${a.width / b.width},${a.height / b.height})`;
    const frames = [{ transform: k, borderRadius: "1.4rem" }, { transform: "none", borderRadius: "2rem" }];
    return el.animate(reverse ? frames.reverse() : frames, { duration: reverse ? 520 : 820, easing: "cubic-bezier(0.16, 1, 0.3, 1)", fill: "both" });
  }, [from]);

  useEffect(() => {
    if (first.current) { first.current = false; flip(false); }
    const lenis = (window as unknown as { __lenis?: { stop: () => void; start: () => void } }).__lenis;
    lenis?.stop(); document.documentElement.style.overflow = "hidden";
    return () => { lenis?.start(); document.documentElement.style.overflow = ""; };
  }, [flip]);

  const close = useCallback(() => {
    if (closing) return;
    setClosing(true);
    const an = flip(true);
    if (an) an.onfinish = onClose; else onClose();
  }, [closing, flip, onClose]);

  useEffect(() => {
    const k = (e: KeyboardEvent) => { if (e.key === "Escape") close(); if (e.key === "ArrowRight") onStep(1); if (e.key === "ArrowLeft") onStep(-1); };
    addEventListener("keydown", k); return () => removeEventListener("keydown", k);
  }, [close, onStep]);

  const sizes = p.variants.filter((v) => v.size);
  const v = sizes.length ? p.variants.find((x) => x.size === cur.size) : p.variants[0];
  const si = sizes.findIndex((x) => x.size === cur.size);
  const buy = () => {
    if (!v) { setPick({ ...cur, warn: cur.warn + 1 }); return; }
    cart.add({ variantId: v.id, slug: p.slug, title: p.title, size: v.size, price: p.price, image: p.image });
    setPick({ ...cur, ok: true });
  };

  return (
    <div className={`look-x fixed inset-0 z-[90] overflow-y-auto ${closing ? "is-closing" : ""}`} role="dialog" aria-modal="true" aria-label={p.title} data-lenis-prevent="">
      {/* Ambient fon: mahsulot suratining o'zi, kuchli blur va shisha parda */}
      <div className="look-amb fixed inset-0" aria-hidden onClick={close}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img key={p.slug} src={p.body!} alt="" className="look-amb-img" />
        <span className="look-veil" />
      </div>

      <div className="relative mx-auto grid min-h-full max-w-[1440px] grid-cols-[minmax(0,1fr)] gap-6 p-3 md:h-full md:grid-cols-[auto_minmax(0,1fr)] md:gap-14 md:p-6">
        <div ref={panel} className="look-panel relative h-[64svh] overflow-hidden rounded-[2rem] bg-[#d9d4cc] shadow-[0_40px_80px_-30px_rgb(0_0_0/0.45)] md:aspect-[2/3] md:h-full md:max-h-[calc(100svh-3rem)] md:w-auto"
          onPointerDown={(e) => { swipe.current = e.clientX; }}
          onPointerUp={(e) => { if (swipe.current === null) return; const dx = e.clientX - swipe.current; swipe.current = null; if (Math.abs(dx) > 50) onStep(dx < 0 ? 1 : -1); }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img key={p.slug} src={p.body!} alt={p.title} draggable={false} className="look-x-img absolute inset-0 size-full object-cover object-[50%_8%] select-none" />
          <span className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/35 to-transparent" aria-hidden />
          <span key={`n${at}`} className="look-num absolute bottom-4 left-6 flex items-end gap-2 font-display font-light text-ivory">
            <span className="text-7xl leading-none md:text-[8rem]">{pad(at + 1)}</span>
            <span className="mb-3 text-sm tracking-[0.3em] opacity-80">/ {pad(N)}</span>
          </span>
          <span className="absolute top-5 left-5 rounded-full bg-white/80 px-3 py-1 text-[9px] tracking-[0.25em] uppercase backdrop-blur">{t.new}</span>
        </div>

        <div className="look-side relative flex min-w-0 flex-col md:py-6 md:pr-16">
          <div key={p.slug} className="look-info flex-1">
            <p className="flex items-center gap-3 text-[10px] tracking-[0.35em] text-ink-soft uppercase" style={{ ["--i" as string]: 0 }}>
              <span className="h-px w-8 bg-ink/30" />{t.collection}
            </p>
            <h3 className="look-title mt-5 font-display text-5xl leading-[1.02] font-light md:text-7xl" aria-label={p.title}>
              {p.title.split(" ").map((w, k) => (
                <span key={k} className="look-word"><span style={{ ["--i" as string]: k + 1 }}>{w}</span></span>
              ))}
            </h3>
            <p className="mt-5 text-2xl tabular-nums" style={{ ["--i" as string]: 3 }}>{formatMoney(p.price, locale)}</p>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-ink-soft" style={{ ["--i" as string]: 4 }}>{p.description}</p>

            <dl className="mt-8 grid max-w-md grid-cols-2 divide-x divide-ink/10 border-y border-ink/10 text-xs" style={{ ["--i" as string]: 5 }}>
              <div className="py-4 pr-4"><dt className="text-[9px] tracking-[0.25em] text-ink-soft uppercase">{s.material}</dt><dd className="mt-1.5">{p.material}</dd></div>
              <div className="py-4 pl-4"><dt className="text-[9px] tracking-[0.25em] text-ink-soft uppercase">{s.color}</dt><dd className="mt-1.5">{p.color}</dd></div>
            </dl>

            {sizes.length > 0 && (
              <div className="mt-7" style={{ ["--i" as string]: 6 }}>
                <p className={`text-[9px] tracking-[0.25em] uppercase transition-colors ${cur.warn && !v ? "text-danger" : "text-ink-soft"}`}>{cur.warn && !v ? t.pick : s.size}</p>
                <div key={cur.warn} className={`look-seg relative mt-3 inline-grid rounded-full bg-white/50 p-1 ring-1 ring-ink/10 backdrop-blur ${cur.warn && !v ? "look-shake" : ""}`}
                  style={{ gridTemplateColumns: `repeat(${sizes.length}, 3.25rem)` }}>
                  <span className="look-seg-pill absolute top-1 bottom-1 left-1 w-[3.25rem] rounded-full bg-ink"
                    style={{ translate: `${Math.max(si, 0) * 3.25}rem 0`, opacity: si < 0 ? 0 : 1 }} aria-hidden />
                  {sizes.map((x) => (
                    <button key={x.id} type="button" onClick={() => setPick({ ...cur, size: x.size, ok: false })} aria-pressed={cur.size === x.size}
                      className={`relative h-10 text-xs transition-colors ${cur.size === x.size ? "text-ivory" : "hover:text-ink"}`}>{x.size}</button>
                  ))}
                </div>
              </div>
            )}

            <div className="mt-7 flex max-w-md flex-col gap-4" style={{ ["--i" as string]: 7 }}>
              <button type="button" onClick={buy}
                className={`look-buy group relative flex items-center justify-between overflow-hidden rounded-full px-7 py-4 text-[11px] tracking-[0.22em] uppercase transition ${cur.ok ? "bg-sage text-ink" : "bg-ink text-ivory"}`}>
                <span className="relative flex items-center gap-3">{cur.ok ? <>✓ {added}</> : <><Bag />{addToCart}</>}</span>
                <span className="relative tabular-nums opacity-80">{formatMoney(p.price, locale)}</span>
              </button>
              <div className="flex flex-wrap gap-6"><Link href={`/${locale}/p/${p.slug}`} className="self-start border-b border-ink/40 pb-1 text-[11px] tracking-[0.22em] uppercase hover:border-ink">{s.product} ↗</Link><Link href={`/${locale}/looks`} className="self-start border-b border-ink/40 pb-1 text-[11px] tracking-[0.22em] uppercase hover:border-ink">Showroom ↗</Link></div>
            </div>
          </div>

          {/* Plyonka: 7 obraz, faol ramkada; progress chizig'i */}
          <div className="look-strip mt-10 pb-4 md:pb-0">
            <div className="mb-3 h-px bg-ink/10"><span className="block h-px bg-ink transition-[width] duration-700" style={{ width: `${((at + 1) / N) * 100}%` }} /></div>
            <div className="flex items-center gap-2">
              <button type="button" onClick={() => onStep(-1)} aria-label={s.prev} className="grid size-10 shrink-0 place-items-center rounded-full ring-1 ring-ink/20 transition hover:bg-ink hover:text-ivory">←</button>
              <div className="flex flex-1 gap-1.5 overflow-x-auto py-1">
                {items.map((x, k) => (
                  <button key={x.slug} type="button" onClick={() => onJump(k)} aria-label={x.title} aria-current={k === at}
                    className={`relative aspect-[2/3] w-11 shrink-0 overflow-hidden rounded-lg transition duration-500 md:w-12 ${k === at ? "-translate-y-1 ring-2 ring-ink" : "opacity-50 grayscale hover:opacity-100 hover:grayscale-0"}`}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={x.body!} alt="" className="size-full object-cover" />
                  </button>
                ))}
              </div>
              <button type="button" onClick={() => onStep(1)} aria-label={s.next} className="grid size-10 shrink-0 place-items-center rounded-full ring-1 ring-ink/20 transition hover:bg-ink hover:text-ivory">→</button>
            </div>
          </div>
        </div>
      </div>
      <button type="button" onClick={close} aria-label={t.close} className="look-close fixed top-5 right-5 z-10 grid size-12 place-items-center rounded-full bg-ink text-xl text-ivory shadow-lg transition hover:rotate-90">×</button>
    </div>
  );
}

function Bag() {
  return (
    <svg viewBox="0 0 24 24" className="w-4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M6 8h12l-1 12H7L6 8Z" /><path d="M9 8V6a3 3 0 0 1 6 0v2" />
    </svg>
  );
}
