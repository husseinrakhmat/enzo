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
  const st = useRef({ pos: 0, target: 0, vel: 0, drag: false, x0: 0, p0: 0, moved: 0, hover: false, w: 300 });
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
      if (!q.drag) {
        const f = (q.target - q.pos) * 0.0009 * dt * 16;
        q.vel = (q.vel + f) * Math.pow(0.78, dt / 16);
        q.pos += q.vel * dt / 16;
      }
      for (let i = 0; i < cards.current.length; i++) {
        const el = cards.current[i]; if (!el) continue;
        const L = layout(wrap(i - q.pos), q.w);
        el.style.transform = L.transform;
        el.style.zIndex = String(L.zIndex);
        el.style.setProperty("--a", (1 - Math.min(L.a, 1)).toFixed(3));
        el.style.setProperty("--dim", (Math.min(L.a, 3) * 0.12).toFixed(3));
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
  };
  const move = (e: React.PointerEvent) => {
    const q = st.current; if (!q.drag) return;
    const dx = e.clientX - q.x0; q.moved = Math.max(q.moved, Math.abs(dx));
    if (q.moved > 4 && !(e.currentTarget as HTMLElement).hasPointerCapture(e.pointerId)) (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    q.pos = q.p0 - dx / (q.w * 0.55);
  };
  const up = () => {
    const q = st.current; if (!q.drag) return;
    q.drag = false; q.target = Math.round(q.pos);
  };
  const click = (i: number) => {
    if (st.current.moved > 6) return;
    if (i !== active) to(i); else setOpen(i);
  };
  const wheel = (e: React.WheelEvent) => {
    if (Math.abs(e.deltaX) < Math.abs(e.deltaY) || Math.abs(e.deltaX) < 8) return;
    const q = st.current; q.target = Math.round(q.pos + Math.sign(e.deltaX));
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
          onClose={() => setOpen(null)} />
      )}
    </section>
  );
}

// Ochilgan karta: tanlangan kartadan butun ekranga kattalashadi (FLIP), fon — shaffof shisha blur
function Expanded({ items, at, from, t, s, addToCart, added, locale, onStep, onClose }: {
  items: ShowcaseItem[]; at: number; from: () => HTMLElement | null; t: T; s: S; addToCart: string; added: string; locale: Locale;
  onStep: (d: number) => void; onClose: () => void;
}) {
  const p = items[at];
  const panel = useRef<HTMLDivElement>(null);
  const [closing, setClosing] = useState(false);
  const [size, setSize] = useState<string | null>(null);
  const [ok, setOk] = useState(false);
  const first = useRef(true);

  const flip = useCallback((reverse: boolean) => {
    const el = panel.current, src = from(); if (!el || !src) return null;
    const a = src.getBoundingClientRect(), b = el.getBoundingClientRect();
    const k = `translate(${a.left - b.left}px,${a.top - b.top}px) scale(${a.width / b.width},${a.height / b.height})`;
    const frames = [{ transform: k, borderRadius: "1.4rem" }, { transform: "none", borderRadius: "1.6rem" }];
    return el.animate(reverse ? frames.reverse() : frames, { duration: reverse ? 480 : 720, easing: "cubic-bezier(0.2, 0.8, 0.2, 1)", fill: "both" });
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
  const v = sizes.length ? p.variants.find((x) => x.size === size) : p.variants[0];

  return (
    <div className={`look-x fixed inset-0 z-[90] ${closing ? "is-closing" : ""}`} role="dialog" aria-modal="true" aria-label={p.title} data-lenis-prevent="">
      <button type="button" className="look-glass absolute inset-0 cursor-default" onClick={close} aria-label={t.close} />
      <div className="pointer-events-none relative mx-auto grid h-full max-w-[1300px] items-center gap-6 overflow-y-auto p-4 md:grid-cols-[1fr_1fr] md:gap-12 md:p-10">
        <div ref={panel} className="look-panel pointer-events-auto relative mx-auto aspect-[2/3] h-auto w-full max-w-[460px] overflow-hidden rounded-[1.6rem] bg-[#d9d4cc] shadow-2xl md:h-[min(86svh,760px)] md:w-auto md:max-w-none">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img key={p.slug} src={p.body!} alt={p.title} className="look-x-img absolute inset-0 size-full object-cover" />
          <span className="absolute top-4 left-4 rounded-full bg-white/85 px-3 py-1 text-[9px] tracking-[0.2em] uppercase">{pad(at + 1)} / {pad(N)}</span>
        </div>

        <div key={p.slug} className="look-info pointer-events-auto rounded-[1.6rem] bg-white/45 p-6 ring-1 ring-white/60 backdrop-blur-xl md:p-10">
          <p className="text-[10px] tracking-[0.3em] text-ink-soft uppercase" style={{ ["--i" as string]: 0 }}>{t.collection}</p>
          <h3 className="mt-3 font-display text-4xl font-light md:text-5xl" style={{ ["--i" as string]: 1 }}>{p.title}</h3>
          <p className="mt-3 text-xl tabular-nums" style={{ ["--i" as string]: 2 }}>{formatMoney(p.price, locale)}</p>
          <p className="mt-5 text-sm leading-relaxed text-ink-soft" style={{ ["--i" as string]: 3 }}>{p.description}</p>
          <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-ink/10 pt-5 text-xs" style={{ ["--i" as string]: 4 }}>
            <div><dt className="text-[9px] tracking-[0.25em] text-ink-soft uppercase">{s.material}</dt><dd className="mt-1">{p.material}</dd></div>
            <div><dt className="text-[9px] tracking-[0.25em] text-ink-soft uppercase">{s.color}</dt><dd className="mt-1">{p.color}</dd></div>
          </dl>
          {sizes.length > 0 && (
            <div className="mt-6" style={{ ["--i" as string]: 5 }}>
              <p className="text-[9px] tracking-[0.25em] text-ink-soft uppercase">{s.size}</p>
              <div className="mt-2 flex gap-2">
                {sizes.map((x) => (
                  <button key={x.id} type="button" onClick={() => { setSize(x.size); setOk(false); }} aria-pressed={size === x.size}
                    className={`grid h-10 min-w-10 place-items-center rounded-full px-3 text-xs ring-1 transition ${size === x.size ? "bg-ink text-ivory ring-ink" : "ring-ink/25 hover:ring-ink"}`}>{x.size}</button>
                ))}
              </div>
            </div>
          )}
          <div className="mt-7 flex flex-wrap items-center gap-4" style={{ ["--i" as string]: 6 }}>
            <button type="button" disabled={!v}
              onClick={() => { if (!v) return; cart.add({ variantId: v.id, slug: p.slug, title: p.title, size: v.size, price: p.price, image: p.image }); setOk(true); }}
              className="rounded-full bg-ink px-7 py-3.5 text-[11px] tracking-[0.22em] text-ivory uppercase transition disabled:opacity-40">
              {ok ? added : v ? addToCart : s.size}
            </button>
            <Link href={`/${locale}/p/${p.slug}`} className="border-b border-ink/40 pb-1 text-[11px] tracking-[0.22em] uppercase hover:border-ink">{s.product} ↗</Link>
          </div>
          <div className="mt-8 flex items-center gap-3" style={{ ["--i" as string]: 7 }}>
            <button type="button" onClick={() => onStep(-1)} aria-label={s.prev} className="grid size-10 place-items-center rounded-full ring-1 ring-ink/20 hover:bg-ink hover:text-ivory">←</button>
            <button type="button" onClick={() => onStep(1)} aria-label={s.next} className="grid size-10 place-items-center rounded-full ring-1 ring-ink/20 hover:bg-ink hover:text-ivory">→</button>
          </div>
        </div>
      </div>
      <button type="button" onClick={close} aria-label={t.close} className="look-close fixed top-5 right-5 z-10 grid size-12 place-items-center rounded-full bg-white/70 text-xl backdrop-blur-md hover:bg-white">×</button>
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
