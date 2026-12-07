"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { Locale, Messages } from "@enzo/core/i18n";

type T = Messages["offers"];
const pad = (n: number) => String(n).padStart(2, "0");

// Keyingi yakshanba 23:59:59 gacha (yakshanba kuni — shu kun oxirigacha)
function untilSunday() {
  const now = new Date(), end = new Date(now);
  end.setDate(now.getDate() + ((7 - now.getDay()) % 7));
  end.setHours(23, 59, 59, 999);
  return Math.max(0, end.getTime() - now.getTime());
}

function Countdown({ t }: { t: T }) {
  const [ms, setMs] = useState<number | null>(null);
  useEffect(() => {
    const tick = () => setMs(untilSunday());
    const first = window.setTimeout(tick, 0);
    const id = window.setInterval(tick, 1000);
    return () => { clearTimeout(first); clearInterval(id); };
  }, []);
  const s = ms === null ? null : Math.floor(ms / 1000);
  const parts = [
    [s === null ? "--" : pad(Math.floor(s / 86400)), t.days],
    [s === null ? "--" : pad(Math.floor(s / 3600) % 24), t.hours],
    [s === null ? "--" : pad(Math.floor(s / 60) % 60), t.minutes],
    [s === null ? "--" : pad(s % 60), t.seconds],
  ];
  return (
    <div>
      <p className="text-[10px] tracking-[0.3em] text-ink-soft uppercase">{t.ends}</p>
      <div className="mt-3 flex items-start gap-2 md:gap-3">
        {parts.map(([v, l], k) => (
          <div key={k} className="flex items-start gap-2 md:gap-3">
            <div className="offers-cell">
              {/* Har o'zgarishda raqam yuqoridan tushadi */}
              <span key={v} className="offers-digit font-display text-3xl font-light tabular-nums md:text-4xl">{v}</span>
              <span className="mt-1 block text-[9px] tracking-[0.25em] text-ink-soft uppercase">{l}</span>
            </div>
            {k < 3 && <span className="offers-colon font-display text-2xl text-ink/30 md:text-3xl">:</span>}
          </div>
        ))}
      </div>
    </div>
  );
}

export function Offers({ t, locale }: { t: T; locale: Locale }) {
  const frame = useRef<HTMLDivElement>(null);
  const st = useRef({ x: 0.62, y: 0.42, tx: 0.62, ty: 0.42, user: 0 });

  // Rangli "projektor": kursor ortidan suzadi; kursor bo'lmasa o'zi aylanib yuradi
  useEffect(() => {
    let raf = 0, visible = false;
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
    if (frame.current) io.observe(frame.current);
    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      if (!visible || !frame.current) return;
      const q = st.current;
      if (now - q.user > 2200) { q.tx = 0.5 + Math.cos(now / 2600) * 0.26; q.ty = 0.48 + Math.sin(now / 1900) * 0.2; }
      q.x += (q.tx - q.x) * 0.08; q.y += (q.ty - q.y) * 0.08;
      frame.current.style.setProperty("--mx", `${(q.x * 100).toFixed(2)}%`);
      frame.current.style.setProperty("--my", `${(q.y * 100).toFixed(2)}%`);
    };
    raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); io.disconnect(); };
  }, []);

  const move = (e: React.PointerEvent) => {
    const r = frame.current!.getBoundingClientRect(), q = st.current;
    q.tx = (e.clientX - r.left) / r.width; q.ty = (e.clientY - r.top) / r.height; q.user = performance.now();
  };

  return (
    <section className="offers relative overflow-hidden pt-28 pb-20 md:pt-36 md:pb-28">
      {/* Qiya lenta */}
      <div className="offers-tape" aria-hidden>
        <div className="offers-tape-track">
          {Array.from({ length: 4 }).map((_, k) => <span key={k}>{t.tape} ✦ </span>)}
        </div>
      </div>

      <div className="mx-auto grid max-w-[1400px] items-center gap-14 px-6 md:grid-cols-[1fr_1.25fr] md:gap-20 md:px-12">
        <div>
          <p data-reveal className="flex items-center gap-3 text-[11px] tracking-[0.35em] text-ink-soft uppercase">
            <span className="offers-dot" />{t.eyebrow}
          </p>
          <h2 data-reveal="words" className="mt-6 font-display text-4xl leading-[1.05] font-light md:text-6xl">
            {t.title.split(" ").map((w, i) => (
              <span key={i}>{i > 0 && " "}<span className="w"><span style={{ ["--i" as string]: i }}>{w}</span></span></span>
            ))}
          </h2>
          <p data-reveal className="mt-6 max-w-md leading-relaxed text-ink-soft">{t.text}</p>
          <div data-reveal className="mt-9"><Countdown t={t} /></div>
          <div data-reveal className="mt-10 flex flex-wrap gap-4">
            <Link href={`/${locale}/catalog`} className="offers-btn offers-btn-fill">{t.shop}<span aria-hidden>→</span></Link>
            <Link href={`/${locale}/catalog?sort=new`} className="offers-btn">{t.explore}</Link>
          </div>
        </div>

        <div data-reveal="scale" className="relative">
          <div ref={frame} onPointerMove={move} className="offers-frame relative aspect-[3/2] overflow-hidden rounded-[2rem]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/offers/boutique.webp" alt="" loading="lazy" className="offers-img offers-mono absolute inset-0 size-full object-cover" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/offers/boutique.webp" alt="" loading="lazy" className="offers-img offers-color absolute inset-0 size-full object-cover" />
            <span className="offers-light" aria-hidden />
            <span className="absolute bottom-4 left-5 rounded-full bg-white/75 px-3 py-1 text-[9px] tracking-[0.25em] text-ink uppercase backdrop-blur">◎ {t.hint}</span>
          </div>
          {/* Aylanuvchi muhr */}
          <div className="offers-seal absolute -top-10 -left-8 grid size-32 place-items-center rounded-full bg-ink text-ivory md:-left-12 md:size-40" aria-hidden>
            <svg viewBox="0 0 100 100" className="offers-ring absolute inset-0 size-full">
              <defs><path id="offers-c" d="M50 50 m-38 0 a38 38 0 1 1 76 0 a38 38 0 1 1 -76 0" /></defs>
              <text className="fill-current text-[8px] uppercase"><textPath href="#offers-c" textLength="236" lengthAdjust="spacing">{t.ring}</textPath></text>
            </svg>
            <span className="font-display text-3xl md:text-4xl">−30%</span>
          </div>
          {/* Ipga osilgan narx yorlig'i — tebranadi */}
          <div className="offers-tag absolute -right-3 -bottom-10 md:-right-8" aria-hidden>
            <span className="offers-tag-string" />
            <span className="offers-tag-card">
              <span className="offers-tag-hole" />
              <span className="block text-[9px] tracking-[0.3em] uppercase opacity-70">ENZO</span>
              <span className="mt-1 block font-display text-2xl">−30%</span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
