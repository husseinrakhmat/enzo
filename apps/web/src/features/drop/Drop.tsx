"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { Locale, Messages } from "@enzo/core/i18n";

type T = Messages["drop"];

// "Qishki podium" ochilish vaqti (Toshkent)
const OPENS_AT = Date.parse("2027-02-03T00:00:00+05:00");
const pad = (n: number) => String(n).padStart(2, "0");

// Qor zarralari: deterministik qiymatlar (gidratatsiya mos kelishi uchun)
const flakes = Array.from({ length: 46 }, (_, i) => {
  const near = i % 5 === 0; // oldingi qatlam: kattaroq va xiraroq
  return {
    left: (i * 37.3) % 100,
    size: near ? 7 + (i % 3) : 3 + ((i * 7) % 4),
    dur: near ? 11 + (i % 4) : 16 + ((i * 13) % 12),
    delay: -((i * 17) % 23),
    sway: 3 + ((i * 5) % 4),
    drift: 10 + ((i * 3) % 4) * 8,
    o: near ? 0.55 : 0.5 + ((i * 11) % 5) / 10,
    blur: near ? 1.6 : 0.3,
  };
});

export function Drop({ t, locale, telegram }: { t: T; locale: Locale; telegram: string }) {
  const section = useRef<HTMLElement>(null);
  const card = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const fade = useRef(0);
  const heldRef = useRef(false);
  const [held, setHeld] = useState(false);
  const [peeks, setPeeks] = useState(0);
  const [inView, setInView] = useState(false);
  const [now, setNow] = useState<number | null>(null);
  const open = now !== null && now >= OPENS_AT;

  // Sanagich: faqat brauzerda (SSR bilan farq bo'lmasligi uchun)
  useEffect(() => {
    const tick = () => setNow(Date.now());
    const first = setTimeout(tick, 0);
    const id = setInterval(tick, 1000);
    return () => { clearTimeout(first); clearInterval(id); };
  }, []);

  // Ko'rinishga kirganda animatsiya + video; chiqqanda pauza
  useEffect(() => {
    const el = section.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      setInView((v) => v || e.isIntersecting);
      const v = video.current;
      if (!v) return;
      if (e.isIntersecting) v.play().catch(() => {});
      else v.pause();
    }, { threshold: 0.2 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Video tezligi va ovozi: yopiqda sekin va jim, ochilganda jonli
  useEffect(() => {
    const v = video.current;
    if (!v) return;
    const live = held || open;
    v.playbackRate = live ? 1 : 0.55;
    cancelAnimationFrame(fade.current);
    if (!held) { v.muted = true; return; }
    v.muted = false;
    v.volume = 0;
    const start = performance.now();
    const tick = (ts: number) => {
      v.volume = Math.max(0, Math.min(0.6, ((ts - start) / 900) * 0.6));
      if (v.volume < 0.6) fade.current = requestAnimationFrame(tick);
    };
    fade.current = requestAnimationFrame(tick);
  }, [held, open]);

  // Sichqoncha bo'yicha 3D egilish (qayta render qilmasdan)
  const onMove = (e: React.PointerEvent) => {
    const c = card.current;
    if (!c || e.pointerType !== "mouse") return;
    const r = c.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    c.style.setProperty("--ry", `${(x * 14).toFixed(2)}deg`);
    c.style.setProperty("--rx", `${(-y * 10).toFixed(2)}deg`);
    c.style.setProperty("--gx", `${((x + 0.5) * 100).toFixed(1)}%`);
    c.style.setProperty("--gy", `${((y + 0.5) * 100).toFixed(1)}%`);
  };
  const onLeave = () => {
    const c = card.current;
    if (!c) return;
    c.style.setProperty("--ry", "0deg");
    c.style.setProperty("--rx", "0deg");
    release();
  };

  const press = () => {
    if (open || heldRef.current) return;
    heldRef.current = true;
    setHeld(true);
    navigator.vibrate?.(12);
  };
  function release() {
    if (!heldRef.current) return;
    heldRef.current = false;
    setHeld(false);
    setPeeks((p) => p + 1);
  }
  const holdProps = {
    onPointerDown: (e: React.PointerEvent) => { e.preventDefault(); press(); },
    onPointerUp: release,
    onPointerCancel: release,
    onKeyDown: (e: React.KeyboardEvent) => { if ((e.key === " " || e.key === "Enter") && !e.repeat) { e.preventDefault(); press(); } },
    onKeyUp: (e: React.KeyboardEvent) => { if (e.key === " " || e.key === "Enter") release(); },
    onContextMenu: (e: React.MouseEvent) => e.preventDefault(),
  };

  const left = now === null ? null : Math.max(0, OPENS_AT - now);
  const units = left === null ? null : [
    [Math.floor(left / 864e5), t.days],
    [Math.floor(left / 36e5) % 24, t.hours],
    [Math.floor(left / 6e4) % 60, t.minutes],
    [Math.floor(left / 1e3) % 60, t.seconds],
  ] as const;

  return (
    <section ref={section} onPointerMove={onMove}
      className={`drop relative isolate overflow-hidden text-white ${inView ? "is-in" : ""} ${held ? "is-held" : ""} ${open ? "is-open" : ""}`}>
      {/* Qor */}
      <div className="drop-snow pointer-events-none absolute inset-0 -z-10" aria-hidden>
        {flakes.map((f, i) => (
          <span key={i} style={{ left: `${f.left}%`, width: f.size, height: f.size, opacity: f.o, filter: `blur(${f.blur}px)`, animationDuration: `${f.dur}s, ${f.sway}s`, animationDelay: `${f.delay}s, ${f.delay}s`, ["--drift" as string]: `${f.drift}px` }} />
        ))}
      </div>
      <div className="drop-glow pointer-events-none absolute inset-0 -z-10" aria-hidden />

      <div className="mx-auto grid max-w-[1400px] items-center gap-12 px-6 py-14 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:gap-16 md:px-12 md:py-16">
        {/* ——— 3D kadr: video parda ortida ——— */}
        <div className="drop-stage flex justify-center">
          <div ref={card} {...holdProps} onPointerLeave={onLeave} role="button" tabIndex={0} aria-pressed={held} aria-label={t.hold}
            className="drop-card relative aspect-[9/16] h-[min(64svh,540px)] cursor-grab touch-none select-none active:cursor-grabbing max-md:h-auto max-md:w-full max-md:max-w-[250px]">
            <div className="drop-frame absolute inset-0 overflow-hidden">
              <video ref={video} src="/drop/winter-podium.mp4" poster="/drop/winter-podium.webp" muted loop playsInline preload="metadata"
                className="drop-video absolute inset-0 size-full object-cover" />
              {/* Parda pallalari */}
              <span className="drop-curtain drop-curtain-l" aria-hidden />
              <span className="drop-curtain drop-curtain-r" aria-hidden />
              <span className="drop-sheen" aria-hidden />
              {/* Qulf */}
              <span className="drop-lock absolute top-1/2 left-1/2 grid size-20 -translate-x-1/2 -translate-y-1/2 place-items-center" aria-hidden>
                <svg viewBox="0 0 80 80" className="drop-ring absolute inset-0 size-full -rotate-90">
                  <circle cx="40" cy="40" r="38" fill="none" stroke="rgb(255 255 255 / 0.18)" strokeWidth="1.5" />
                  <circle cx="40" cy="40" r="38" fill="none" stroke="white" strokeWidth="1.5" pathLength="1" strokeDasharray="1" className="drop-ring-fill" />
                </svg>
                <svg viewBox="0 0 24 24" className="w-6" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round">
                  <path className="drop-shackle" d="M8 11V8a4 4 0 0 1 8 0v3" />
                  <rect x="5.5" y="11" width="13" height="9.5" rx="1.5" />
                  <path d="M12 15v2" />
                </svg>
              </span>
              <span className="drop-badge absolute top-4 left-4 flex items-center gap-2 text-[10px] tracking-[0.3em] uppercase">
                <i className="drop-dot" />{open ? t.open : t.locked}
              </span>
            </div>
            {!open && <span className="drop-hint absolute inset-x-0 bottom-5 z-[5] text-center text-[10px] tracking-[0.3em] text-white/80 uppercase" aria-hidden>{t.hold}</span>}
            {/* Podium soyasi */}
            <span className="drop-floor" aria-hidden />
          </div>
        </div>

        {/* ——— Matn ——— */}
        <div className="relative">
          <p className="drop-rise flex items-center gap-3 text-[11px] tracking-[0.35em] text-white/60 uppercase" style={{ ["--d" as string]: "0ms" }}>
            <span className="h-px w-10 bg-white/40" />{t.eyebrow} · {open ? t.open : t.locked}
          </p>
          <h2 className="mt-6 font-display text-[clamp(3rem,7vw,6.2rem)] leading-[0.92] font-light tracking-[-0.01em]" aria-label={t.title}>
            {t.title.split(" ").map((w, wi) => (
              <span key={wi} className="-mb-[0.1em] block overflow-hidden pb-[0.16em]">
                {[...w].map((ch, ci) => (
                  <span key={ci} className="drop-char inline-block" style={{ ["--d" as string]: `${120 + wi * 180 + ci * 38}ms` }} aria-hidden>{ch}</span>
                ))}
              </span>
            ))}
          </h2>
          <p className="drop-rise mt-6 max-w-md text-base leading-relaxed text-white/65" style={{ ["--d" as string]: "650ms" }}>{t.lead}</p>

          {/* Sanagich */}
          <div className="drop-rise mt-8" style={{ ["--d" as string]: "800ms" }}>
            <p className="text-[11px] tracking-[0.3em] text-white/50 uppercase">{t.opens}</p>
            <div className="mt-4 flex gap-3 md:gap-5" aria-live="off">
              {(units ?? [[null, t.days], [null, t.hours], [null, t.minutes], [null, t.seconds]]).map(([v, label]) => (
                <div key={label} className="drop-unit flex min-w-[4.2rem] flex-col items-center border border-white/15 px-3 py-3 md:min-w-[5.2rem]">
                  <span className="relative h-[1.15em] overflow-hidden font-display text-3xl tabular-nums md:text-5xl">
                    <span key={v ?? "x"} className="drop-digit block">{v === null ? "––" : pad(v)}</span>
                  </span>
                  <span className="mt-1 text-[10px] tracking-[0.25em] text-white/45 uppercase">{label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Harakat */}
          <div className="drop-rise mt-8 flex flex-wrap items-center gap-6" style={{ ["--d" as string]: "950ms" }}>
            {open ? (
              <Link href={`/${locale}/catalog?sort=new`} className="bg-white px-8 py-4 text-[11px] tracking-[0.25em] text-ink uppercase transition hover:bg-sage hover:text-white">
                {t.shop}
              </Link>
            ) : (
              <button type="button" {...holdProps} onPointerLeave={release}
                className="drop-hold relative overflow-hidden border border-white/40 px-8 py-4 text-[11px] tracking-[0.25em] uppercase touch-none select-none">
                <span className="drop-hold-fill absolute inset-0 bg-white" aria-hidden />
                <span className="relative mix-blend-difference">{held ? t.holding : t.hold}</span>
              </button>
            )}
          </div>

          {!open && (
            <div className={`mt-8 grid transition-[grid-template-rows,opacity] duration-700 ease-expo ${peeks >= 2 ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
              <div className="overflow-hidden">
                <p className="max-w-sm text-sm leading-relaxed text-white/70">{t.peeked}</p>
                <a href={telegram} target="_blank" rel="noreferrer"
                  className="group mt-4 inline-flex items-center gap-3 border-b border-white/50 pb-1.5 text-[11px] tracking-[0.25em] uppercase hover:border-white">
                  {t.notify}<span className="transition group-hover:translate-x-1">→</span>
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
