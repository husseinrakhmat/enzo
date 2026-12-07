"use client";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { formatMoney, type Locale, type Messages } from "@enzo/core/i18n";
import type { ProductCardData } from "@/features/catalog/types";

type T = Messages["latest"];
const pad = (n: number) => String(n).padStart(2, "0");
// Kiyim "qalinligi": old va orqa yuz orasidagi qatlamlar (px)
const LAYERS = [-4, -2.5, -1, 1, 2.5, 4];

export function Latest({ items, t, locale }: { items: ProductCardData[]; t: T; locale: Locale }) {
  const list = items.filter((p) => p.image).slice(0, 3);
  if (!list.length) return null;
  return (
    <section className="latest relative overflow-hidden py-20 md:py-28">
      <div className="mx-auto max-w-[1400px] px-6 md:px-12">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p data-reveal className="flex items-center gap-3 text-[11px] tracking-[0.35em] text-ink-soft uppercase">
              <span className="h-px w-10 bg-ink/30" />{t.eyebrow}
            </p>
            <h2 data-reveal className="mt-5 font-display text-4xl font-light md:text-6xl">{t.title}</h2>
          </div>
          <div data-reveal className="flex items-center gap-6">
            <span className="latest-count font-display text-6xl font-light text-transparent md:text-8xl">{pad(list.length)}</span>
            <span className="flex flex-col gap-2 text-[11px] tracking-[0.25em] text-ink-soft uppercase">
              {t.fresh}
              <span className="flex items-center gap-2 text-ink"><RotateIcon />{t.hint}</span>
            </span>
          </div>
        </div>

        <div className="mt-14 grid gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((p, i) => <Spin key={p.id} p={p} i={i} t={t} locale={locale} />)}
        </div>

        <div className="mt-16 flex justify-center">
          <Link href={`/${locale}/catalog?sort=new`} className="group flex items-center gap-3 border-b border-ink/40 pb-1.5 text-[11px] tracking-[0.25em] uppercase hover:border-ink">
            {t.all}<span className="transition group-hover:translate-x-1">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}

// Bitta osilgan kiyim: ip, mayatnik tebranishi, sudrab aylantirish va inersiya
function Spin({ p, i, t, locale }: { p: ProductCardData; i: number; t: T; locale: Locale }) {
  const stage = useRef<HTMLDivElement>(null);
  const body = useRef<HTMLDivElement>(null);
  const front = useRef<HTMLImageElement>(null);
  const deg = useRef<HTMLSpanElement>(null);
  const side = useRef<HTMLSpanElement>(null);
  const st = useRef({ a: 0, v: 0, drag: false, lastX: 0, idle: 1, hx: 0, hy: 0 });

  useEffect(() => {
    let raf = 0;
    let prev = performance.now();
    let visible = true;
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
    if (stage.current) io.observe(stage.current);
    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      const dt = Math.min(48, now - prev); prev = now;
      if (!visible) return;
      const s = st.current;
      if (!s.drag) {
        s.a += s.v * dt / 16;
        s.v *= Math.pow(0.94, dt / 16);
        // Sekinlashgach eng yaqin yuzga (old/orqa) yumshoq qaytadi
        if (Math.abs(s.v) < 0.25) {
          s.idle = Math.min(1, s.idle + dt / 2200);
          const target = Math.round(s.a / 180) * 180;
          s.a += (target - s.a) * 0.035 * s.idle;
        }
      }
      // Mayatnik: jonli tebranish (har biri o'z fazasida)
      const tt = now / 1000 + i * 1.7;
      const sway = Math.sin(tt * 0.9) * 7 * s.idle;
      const swing = Math.sin(tt * 0.9 + 0.6) * 2.2;
      const bob = Math.sin(tt * 1.3) * 5;
      const a = s.a + sway;
      const el = body.current;
      if (el) el.style.transform = `translateY(${bob.toFixed(2)}px) rotateZ(${swing.toFixed(2)}deg) rotateX(${(s.hy * -6).toFixed(2)}deg) rotateY(${a.toFixed(2)}deg)`;
      const c = Math.cos(a * Math.PI / 180);
      if (front.current) front.current.style.filter = `brightness(${(0.82 + 0.18 * Math.abs(c)).toFixed(3)})`;
      stage.current?.style.setProperty("--shadow", (0.75 + 0.25 * Math.abs(c)).toFixed(3));
      stage.current?.style.setProperty("--bob", (1 - bob / 40).toFixed(3));
      const norm = ((Math.round(a) % 360) + 360) % 360;
      if (deg.current) deg.current.textContent = `${pad(norm).padStart(3, "0")}°`;
      if (side.current) side.current.textContent = c >= 0 ? t.front : t.back;
    };
    raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); io.disconnect(); };
  }, [i, t.front, t.back]);

  const down = (e: React.PointerEvent) => {
    const s = st.current;
    s.drag = true; s.lastX = e.clientX; s.v = 0; s.idle = 0;
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };
  const move = (e: React.PointerEvent) => {
    const s = st.current;
    if (s.drag) {
      const dx = e.clientX - s.lastX; s.lastX = e.clientX;
      s.a += dx * 0.7; s.v = dx * 0.7;
    } else if (e.pointerType === "mouse" && stage.current) {
      const r = stage.current.getBoundingClientRect();
      s.hy = (e.clientY - r.top) / r.height - 0.5;
    }
  };
  const up = () => { st.current.drag = false; };
  const key = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") st.current.v = -6;
    if (e.key === "ArrowRight") st.current.v = 6;
  };

  const img = p.image!;
  // Haqiqiy orqa surat (/showcase/NN-nom-back.webp); bo'lmasa avvalgidek old rasm
  const back = /^\/showcase\/\d+-[a-z-]+\.webp$/.test(img) ? img.replace(/\.webp$/, "-back.webp") : img;
  const sale = p.compare_at_price && p.compare_at_price > p.price;
  return (
    <article data-reveal style={{ transitionDelay: `${i * 140}ms` }} className="group">
      <div ref={stage} tabIndex={0} role="img" aria-label={`${p.title} — ${t.hint}`}
        onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}
        onPointerLeave={() => { st.current.hy = 0; }} onKeyDown={key}
        className="latest-stage relative aspect-[4/5] cursor-grab touch-pan-y select-none outline-none active:cursor-grabbing">
        {/* Ip va ilgak */}
        <span className="latest-thread" aria-hidden />
        <div className="latest-blend absolute inset-x-[10%] top-[9%] bottom-[12%]" style={{ perspective: "1100px" }}>
          <div ref={body} className="latest-body relative size-full" style={{ transformStyle: "preserve-3d" }}>
            {LAYERS.map((z) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={z} src={img} alt="" draggable={false} aria-hidden className="latest-img latest-layer" style={{ transform: `translateZ(${z}px)` }} />
            ))}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img ref={front} src={img} alt={p.title} draggable={false} className="latest-img" style={{ transform: "translateZ(5px)", backfaceVisibility: "hidden" }} />
            {/* Orqa yuz: haqiqiy orqa surat, biroz soyada */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={back} onError={(e) => { if (e.currentTarget.src !== new URL(img, location.href).href) e.currentTarget.src = img; }} alt="" draggable={false} aria-hidden className="latest-img latest-back" style={{ transform: "translateZ(-5px) rotateY(180deg)", backfaceVisibility: "hidden" }} />
          </div>
        </div>
        <span className="latest-shadow" aria-hidden />
        {/* Burchak ko'rsatkichi */}
        <span className="absolute top-3 right-3 flex flex-col items-end gap-1 text-[10px] tracking-[0.2em] text-ink-soft uppercase tabular-nums">
          <span ref={deg}>000°</span>
          <span ref={side} className="text-ink">{t.front}</span>
        </span>
        <span className="latest-hint absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-2 text-[10px] tracking-[0.25em] text-ink-soft uppercase">
          <RotateIcon />{t.hint}
        </span>
      </div>

      <div className="mt-6 flex items-start justify-between gap-4 border-t border-ink/15 pt-5">
        <div>
          <p className="text-[10px] tracking-[0.3em] text-ink-soft tabular-nums">N° {pad(i + 1)}</p>
          <h3 className="mt-2 text-sm tracking-[0.16em] uppercase">{p.title}</h3>
          <p className="mt-2 flex items-baseline gap-3 text-sm">
            <span className={sale ? "text-danger" : ""}>{formatMoney(p.price, locale)}</span>
            {sale && <s className="text-xs text-ink-soft">{formatMoney(p.compare_at_price!, locale)}</s>}
          </p>
        </div>
        <Link href={`/${locale}/p/${p.slug}`} className="group/l mt-6 flex items-center gap-2 border-b border-ink/40 pb-1 text-[11px] tracking-[0.25em] uppercase hover:border-ink">
          {t.view}<span className="transition group-hover/l:translate-x-0.5 group-hover/l:-translate-y-0.5">↗</span>
        </Link>
      </div>
    </article>
  );
}

function RotateIcon() {
  return (
    <svg viewBox="0 0 24 24" className="latest-rot w-3.5" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" aria-hidden>
      <path d="M20 12a8 8 0 1 1-2.34-5.66" /><path d="M20 4v4h-4" />
    </svg>
  );
}
