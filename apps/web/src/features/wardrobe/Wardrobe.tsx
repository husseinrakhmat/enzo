"use client";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { formatMoney, type Locale, type Messages } from "@enzo/core/i18n";
import type { Capsule, CapsuleId, Piece } from "./data";

type TC = Messages["capsules"];
type TM = Messages["mix"];
const pad = (n: number) => String(n).padStart(2, "0");

type Props = { pieces: Piece[]; capsules: Capsule[]; tc: TC; tm: TM; locale: Locale };

// Kapsula kolleksiyalar + Mix & Match: kapsulani tanlasangiz, Mix & Match shu kapsula bilan ochiladi
export function Wardrobe({ pieces, capsules, tc, tm, locale }: Props) {
  const [cap, setCap] = useState<CapsuleId | null>(null);
  const mix = useRef<HTMLElement>(null);
  const open = (id: CapsuleId) => {
    setCap(id);
    const el = mix.current;
    if (!el) return;
    const lenis = (window as unknown as { __lenis?: { scrollTo: (t: HTMLElement, o: object) => void } }).__lenis;
    if (lenis) lenis.scrollTo(el, { offset: -40, duration: 1.4 });
    else el.scrollIntoView({ behavior: "smooth" });
  };
  return (
    <>
      <Capsules capsules={capsules} t={tc} onMix={open} locale={locale} />
      <MixMatch ref={mix} pieces={pieces} capsules={capsules} cap={cap} setCap={setCap} t={tm} names={tc.names} locale={locale} />
    </>
  );
}

/* ───────────── Kapsula kolleksiyalar ───────────── */

// Flat-lay joylashuvi: [left%, top%, width%, burilish°, z px]
const LAY: Record<"outer" | "top" | "bottom" | "acc" | "acc2", [number, number, number, number, number]> = {
  outer: [2, 4, 58, -8, 10],
  top: [38, 10, 50, 6, 26],
  bottom: [30, 40, 40, -3, 18],
  acc: [6, 68, 22, 12, 40],
  acc2: [70, 66, 20, -10, 34],
};
// Hoverda bo'laklar tarqaladi: [dx%, dy%]
const SPREAD: Record<keyof typeof LAY, [number, number]> = {
  outer: [-8, -4], top: [8, -6], bottom: [2, 8], acc: [-10, 6], acc2: [10, 6],
};

function Capsules({ capsules, t, onMix, locale }: { capsules: Capsule[]; t: TC; onMix: (id: CapsuleId) => void; locale: Locale }) {
  const total = capsules.reduce((s, c) => s + c.pieces.length, 0);
  return (
    <section className="caps relative overflow-hidden py-20 md:py-28">
      <div className="mx-auto max-w-[1400px] px-6 md:px-12">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-xl">
            <p data-reveal className="flex items-center gap-3 text-[11px] tracking-[0.35em] text-ink-soft uppercase">
              <span className="h-px w-10 bg-ink/30" />{t.eyebrow}
            </p>
            <h2 data-reveal className="mt-5 font-display text-4xl font-light md:text-6xl">{t.title}</h2>
            <p data-reveal className="mt-4 text-sm leading-relaxed text-ink-soft">{t.text}</p>
          </div>
          <p data-reveal className="flex items-baseline gap-3 text-[11px] tracking-[0.25em] text-ink-soft uppercase">
            <span className="latest-count font-display text-6xl font-light text-transparent md:text-7xl">{pad(capsules.length)}</span>
            / {total} {t.pieces}
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {capsules.map((c, i) => <CapsuleCard key={c.id} c={c} i={i} t={t} onMix={onMix} />)}
        </div>

        <div className="mt-14 flex justify-center">
          <Link href={`/${locale}/catalog`} className="group flex items-center gap-3 border-b border-ink/40 pb-1.5 text-[11px] tracking-[0.25em] uppercase hover:border-ink">
            {t.all}<span className="transition group-hover:translate-x-1">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}

function CapsuleCard({ c, i, t, onMix }: { c: Capsule; i: number; t: TC; onMix: (id: CapsuleId) => void }) {
  const card = useRef<HTMLElement>(null);
  const [tick, setTick] = useState(0);
  const by = useMemo(() => ({
    outer: c.pieces.filter((p) => p.slot === "outer"),
    top: c.pieces.filter((p) => p.slot === "top"),
    bottom: c.pieces.filter((p) => p.slot === "bottom"),
    acc: c.pieces.filter((p) => p.slot === "acc"),
  }), [c.pieces]);

  // Ko'rinib turganda kompozitsiya o'z-o'zidan almashib turadi (har kartada o'z ritmi)
  useEffect(() => {
    let id = 0;
    const io = new IntersectionObserver(([e]) => {
      clearInterval(id);
      if (e.isIntersecting) id = window.setInterval(() => setTick((n) => n + 1), 2600 + i * 450);
    });
    if (card.current) io.observe(card.current);
    return () => { clearInterval(id); io.disconnect(); };
  }, [i]);

  // Har tickda bitta qatlam navbat bilan almashadi
  const order = ["top", "bottom", "outer", "acc"] as const;
  const step = (slot: (typeof order)[number]) => Math.floor((tick + 3 - order.indexOf(slot)) / 4);
  const at = <T,>(arr: T[], n: number) => arr[((n % arr.length) + arr.length) % arr.length];
  const shown: [keyof typeof LAY, Piece | undefined][] = [
    ["outer", at(by.outer, step("outer"))],
    ["bottom", at(by.bottom, step("bottom"))],
    ["top", at(by.top, step("top"))],
    ["acc", at(by.acc, step("acc"))],
    ["acc2", at(by.acc, step("acc") + 1)],
  ];

  const move = (e: React.PointerEvent) => {
    const el = card.current; if (!el || e.pointerType !== "mouse") return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--rx", `${(((e.clientY - r.top) / r.height - 0.5) * -14).toFixed(2)}deg`);
    el.style.setProperty("--ry", `${(((e.clientX - r.left) / r.width - 0.5) * 18).toFixed(2)}deg`);
  };
  const leave = () => { card.current?.style.setProperty("--rx", "0deg"); card.current?.style.setProperty("--ry", "0deg"); };

  return (
    <article ref={card} data-reveal style={{ transitionDelay: `${i * 120}ms`, ["--tone" as string]: c.tone, ["--cink" as string]: c.ink }}
      onPointerMove={move} onPointerLeave={leave} className="caps-card group relative">
      <button type="button" onClick={() => onMix(c.id)} aria-label={`${t.names[c.id]} — ${t.mix}`}
        className="caps-stage relative block aspect-[4/5] w-full overflow-hidden text-left outline-none">
        <span className="caps-grain" aria-hidden />
        <div className="caps-board absolute inset-[6%]">
          {shown.map(([slot, p], k) => {
            if (!p) return null;
            const [l, tp, w, rot, z] = LAY[slot];
            const [dx, dy] = SPREAD[slot];
            return (
              <div key={slot} className="caps-piece absolute"
                style={{ left: `${l}%`, top: `${tp}%`, width: `${w}%`, ["--z" as string]: `${z}px`, ["--rot" as string]: `${rot}deg`, ["--dx" as string]: `${dx}%`, ["--dy" as string]: `${dy}%`, ["--d" as string]: `${k * -1.3}s` }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img key={p.slug} src={p.image} alt="" draggable={false} className="caps-img" />
              </div>
            );
          })}
        </div>
        <span className="absolute top-4 left-4 text-[10px] tracking-[0.3em] uppercase tabular-nums" style={{ color: c.ink }}>N° {pad(i + 1)}</span>
        <span className="caps-mix absolute right-4 bottom-4 flex items-center gap-2 rounded-full bg-ink px-3.5 py-2 text-[10px] tracking-[0.2em] text-ivory uppercase">
          {t.mix}<span aria-hidden>↻</span>
        </span>
      </button>
      <div className="mt-5 flex items-start justify-between gap-4">
        <div>
          <h3 className="text-sm tracking-[0.18em] uppercase">{t.names[c.id]}</h3>
          <p className="mt-1.5 text-xs text-ink-soft">{t.notes[c.id]}</p>
        </div>
        <span className="shrink-0 text-[11px] tracking-[0.2em] text-ink-soft uppercase tabular-nums">{pad(c.pieces.length)} {t.pieces}</span>
      </div>
    </article>
  );
}

/* ───────────── Mix & Match ───────────── */

type SlotKey = "outer" | "top" | "bottom";
const SLOTS: SlotKey[] = ["outer", "top", "bottom"];

function MixMatch({ ref, pieces, capsules, cap, setCap, t, names, locale }: {
  ref: React.Ref<HTMLElement>; pieces: Piece[]; capsules: Capsule[]; cap: CapsuleId | null; setCap: (c: CapsuleId | null) => void;
  t: TM; names: TC["names"]; locale: Locale;
}) {
  const pool = useMemo(() => {
    const src = cap ? capsules.find((c) => c.id === cap)!.pieces : pieces;
    const of = (s: SlotKey) => src.filter((p) => p.slot === s);
    // Ustki kiyim ixtiyoriy: birinchi variant — "ustkisiz"
    return { outer: [null, ...of("outer")], top: of("top"), bottom: of("bottom") } as Record<SlotKey, (Piece | null)[]>;
  }, [cap, capsules, pieces]);

  const [idx, setIdx] = useState<Record<SlotKey, number>>({ outer: 1, top: 0, bottom: 0 });
  const [dir, setDir] = useState<Record<SlotKey, number>>({ outer: 1, top: 1, bottom: 1 });
  const [spinning, setSpinning] = useState<Record<SlotKey, boolean>>({ outer: false, top: false, bottom: false });
  const timers = useRef<number[]>([]);
  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  // Kapsula almashganda indekslar boshidan (keyingi tickda — effect ichida sinxron setState yo'q)
  const [lastCap, setLastCap] = useState(cap);
  if (lastCap !== cap) { setLastCap(cap); setIdx({ outer: 1, top: 0, bottom: 0 }); }

  const get = (s: SlotKey) => { const a = pool[s]; return a[((idx[s] % a.length) + a.length) % a.length]; };
  const step = (s: SlotKey, d: number) => { setDir((x) => ({ ...x, [s]: d })); setIdx((x) => ({ ...x, [s]: x[s] + d })); };

  // Slot-mashina: har bir ustun tez aylanadi, sekinlashadi va navbat bilan to'xtaydi
  const shuffle = () => {
    timers.current.forEach(clearTimeout); timers.current = [];
    SLOTS.forEach((s, k) => {
      const spins = 6 + k * 3 + Math.floor(Math.random() * pool[s].length);
      let tAcc = 0;
      setSpinning((x) => ({ ...x, [s]: true }));
      for (let n = 0; n < spins; n++) {
        tAcc += 55 + Math.pow(n / spins, 2.4) * 260;
        timers.current.push(window.setTimeout(() => step(s, 1), tAcc));
      }
      timers.current.push(window.setTimeout(() => setSpinning((x) => ({ ...x, [s]: false })), tAcc + 60));
    });
  };

  const look = SLOTS.map((s) => get(s)).filter((p): p is Piece => !!p);
  const total = look.reduce((s, p) => s + p.price, 0);
  const combos = pool.outer.length * pool.top.length * pool.bottom.length;
  const outer = get("outer"), top = get("top"), bottom = get("bottom");

  return (
    <section ref={ref} id="mix" className="mix relative overflow-hidden py-20 text-ivory md:py-28">
      <span className="mix-glow" aria-hidden />
      <div className="relative mx-auto grid max-w-[1400px] gap-12 px-6 md:px-12 lg:grid-cols-[0.8fr_1.7fr] lg:items-center">
        <div>
          <p data-reveal className="flex items-center gap-3 text-[11px] tracking-[0.35em] text-ivory/70 uppercase">
            <span className="h-px w-10 bg-ivory/40" />{t.eyebrow}
          </p>
          <h2 data-reveal className="mt-5 font-display text-4xl leading-[1.05] font-light md:text-6xl">{t.title}</h2>
          <p data-reveal className="mt-5 max-w-sm text-sm leading-relaxed text-ivory/70">{t.text}</p>

          <div data-reveal className="mt-8 flex flex-wrap gap-2">
            {([null, ...capsules.map((c) => c.id)] as (CapsuleId | null)[]).map((id) => (
              <button key={id ?? "all"} type="button" onClick={() => setCap(id)} aria-pressed={cap === id}
                className={`mix-chip rounded-full border px-3.5 py-1.5 text-[10px] tracking-[0.18em] uppercase transition ${cap === id ? "border-ivory bg-ivory text-[#24301f]" : "border-ivory/30 text-ivory/80 hover:border-ivory/70"}`}>
                {id ? names[id] : t.all}
              </button>
            ))}
          </div>

          <div data-reveal className="mt-9 flex flex-wrap items-center gap-6">
            <button type="button" onClick={shuffle} className="mix-shuffle group flex items-center gap-3 rounded-full bg-ivory px-6 py-3.5 text-[11px] tracking-[0.25em] text-[#24301f] uppercase">
              <Dice />{t.shuffle}
            </button>
            <span className="text-[10px] tracking-[0.25em] text-ivory/60 uppercase tabular-nums">{combos} {t.combos}</span>
          </div>
          {/* Ko'prik: joriy obraz AI stilistga yuboriladi va u shu obrazga mos tavsiya beradi */}
          <button type="button" onClick={() => {
            const q = t.ask.replace("{items}", look.map((p) => p.title).join(", "));
            const lenis = (window as unknown as { __lenis?: { scrollTo: (t: string, o?: object) => void } }).__lenis;
            if (lenis) lenis.scrollTo("#stylist", { offset: -40, duration: 1.4 }); else document.getElementById("stylist")?.scrollIntoView({ behavior: "smooth" });
            dispatchEvent(new CustomEvent("enzo:stylist", { detail: { query: q, images: look.map((p) => p.image) } }));
          }} className="mix-ai group mt-8 flex items-center whitespace-nowrap gap-3 rounded-full border border-ivory/30 py-2 pr-5 pl-2 text-[11px] tracking-[0.22em] text-ivory uppercase transition hover:border-ivory hover:bg-ivory/10">
            <span className="flex -space-x-2">
              {look.map((p) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img key={p.slug} src={p.image} alt="" className="size-8 rounded-full bg-ivory object-contain p-0.5 ring-2 ring-[#2f3b2a] transition group-hover:translate-x-0.5" />
              ))}
            </span>
            <span className="mix-ai-star" aria-hidden>✦</span>{t.ai}<span className="transition group-hover:translate-y-0.5" aria-hidden>↓</span>
          </button>
        </div>

        <div className="grid items-center gap-5 md:grid-cols-[1fr_auto_1fr]">
          <div className="grid grid-cols-3 gap-3 md:grid-cols-1 md:gap-3">
            {SLOTS.map((s) => (
              <SlotTile key={s} label={t[s]} none={t.none} p={get(s)} n={((idx[s] % pool[s].length) + pool[s].length) % pool[s].length} count={pool[s].length}
                dir={dir[s]} spinning={spinning[s]} onStep={(d) => step(s, d)} locale={locale} />
            ))}
          </div>
          <span className="mix-eq hidden font-display text-5xl font-light text-ivory/60 md:block" aria-hidden>=</span>
          <Result outer={outer} top={top} bottom={bottom} total={total} look={look} t={t} locale={locale} />
        </div>
      </div>
    </section>
  );
}

function SlotTile({ label, none, p, n, count, dir, spinning, onStep, locale }: {
  label: string; none: string; p: Piece | null; n: number; count: number; dir: number; spinning: boolean; onStep: (d: number) => void; locale: Locale;
}) {
  const sx = useRef<number | null>(null);
  return (
    <div className={`mix-tile relative flex items-center gap-3 rounded-2xl bg-ivory/[0.07] p-2.5 ring-1 ring-ivory/10 max-md:flex-col ${spinning ? "is-spin" : ""}`}
      onPointerDown={(e) => { sx.current = e.clientX; }}
      onPointerUp={(e) => { if (sx.current !== null && Math.abs(e.clientX - sx.current) > 30) onStep(e.clientX < sx.current ? 1 : -1); sx.current = null; }}>
      <div className="mix-window relative aspect-square w-full shrink-0 overflow-hidden rounded-xl bg-[#ece8e1] md:w-24">
        {p ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img key={`${p.slug}-${n}`} src={p.image} alt={p.title} draggable={false}
            className="mix-reel absolute inset-[8%] m-auto size-[84%] object-contain" style={{ ["--from" as string]: dir > 0 ? "-60%" : "60%" }} />
        ) : (
          <span key={`none-${n}`} className="mix-reel absolute inset-0 grid place-items-center text-[9px] tracking-[0.2em] text-[#24301f]/50 uppercase" style={{ ["--from" as string]: dir > 0 ? "-60%" : "60%" }}>{none}</span>
        )}
      </div>
      <div className="min-w-0 flex-1 max-md:w-full max-md:text-center">
        <p className="text-[9px] tracking-[0.25em] text-ivory/55 uppercase">{label}</p>
        <p className="mt-1 truncate text-xs tracking-[0.06em] max-md:hidden">{p ? p.title : none}</p>
        <p className="mt-0.5 text-[11px] text-ivory/60 tabular-nums max-md:hidden">{p ? formatMoney(p.price, locale) : "—"}</p>
        <div className="mt-2 flex items-center gap-1 max-md:justify-center">
          <button type="button" onClick={() => onStep(-1)} aria-label="‹" className="mix-arrow grid size-7 place-items-center rounded-full ring-1 ring-ivory/25 hover:bg-ivory hover:text-[#24301f]">‹</button>
          <span className="w-10 text-center text-[9px] text-ivory/50 tabular-nums">{pad(n + 1)}/{pad(count)}</span>
          <button type="button" onClick={() => onStep(1)} aria-label="›" className="mix-arrow grid size-7 place-items-center rounded-full ring-1 ring-ivory/25 hover:bg-ivory hover:text-[#24301f]">›</button>
        </div>
      </div>
    </div>
  );
}

// Natija: qatlamli 3D obraz — sichqoncha bilan og'dirilganda qatlamlar ajralib ko'rinadi
function Result({ outer, top, bottom, total, look, t, locale }: {
  outer: Piece | null; top: Piece | null; bottom: Piece | null; total: number; look: Piece[]; t: TM; locale: Locale;
}) {
  const stage = useRef<HTMLDivElement>(null);
  const shown = useCountUp(total);
  const move = (e: React.PointerEvent) => {
    const el = stage.current; if (!el || e.pointerType !== "mouse") return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--rx", `${(((e.clientY - r.top) / r.height - 0.5) * -12).toFixed(2)}deg`);
    el.style.setProperty("--ry", `${(((e.clientX - r.left) / r.width - 0.5) * 26).toFixed(2)}deg`);
  };
  const leave = () => { stage.current?.style.setProperty("--rx", "0deg"); stage.current?.style.setProperty("--ry", "-14deg"); };
  return (
    <div className="mix-result rounded-[1.6rem] bg-[#ece8e1] p-4 text-ink md:p-5">
      <div ref={stage} onPointerMove={move} onPointerLeave={leave} className="mix-stage relative aspect-[4/5] overflow-hidden rounded-[1.2rem]">
        <span className="absolute top-3 left-4 z-10 text-[10px] tracking-[0.3em] text-ink-soft uppercase">{t.look}</span>
        <div className="mix-rig absolute inset-0">
          {outer && <Layer key={outer.slug} p={outer} cls="mix-l-outer" z={-36} />}
          {bottom && <Layer key={bottom.slug} p={bottom} cls="mix-l-bottom" z={0} />}
          {top && <Layer key={top.slug} p={top} cls="mix-l-top" z={34} />}
        </div>
        <span className="mix-floor" aria-hidden />
      </div>
      <div className="mt-4 flex items-end justify-between gap-3">
        <div className="min-w-0">
          <p className="text-[9px] tracking-[0.25em] text-ink-soft uppercase">{t.total}</p>
          <p className="mt-1 font-display text-2xl font-light tabular-nums md:text-3xl">{formatMoney(shown, locale)}</p>
        </div>
        <div className="flex -space-x-2">
          {look.map((p) => (
            <Link key={p.slug} href={`/${locale}/p/${p.slug}`} title={`${t.view}: ${p.title}`}
              className="grid size-10 place-items-center overflow-hidden rounded-full bg-ivory ring-2 ring-[#ece8e1] transition hover:z-10 hover:-translate-y-1">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.image} alt={p.title} className="size-8 object-contain" />
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

function Layer({ p, cls, z }: { p: Piece; cls: string; z: number }) {
  return (
    <div className={`mix-layer absolute ${cls}`} style={{ ["--lz" as string]: `${z}px` }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={p.image} alt="" draggable={false} className="mix-pop size-full object-contain" />
    </div>
  );
}

function useCountUp(target: number) {
  const [v, setV] = useState(target);
  const from = useRef(target);
  useEffect(() => {
    const start = performance.now(), a = from.current;
    let raf = requestAnimationFrame(function tick(now) {
      const k = Math.min(1, (now - start) / 650), e = 1 - Math.pow(1 - k, 3);
      const cur = Math.round((a + (target - a) * e) / 1000) * 1000;
      from.current = cur; setV(cur);
      if (k < 1) raf = requestAnimationFrame(tick);
    });
    return () => cancelAnimationFrame(raf);
  }, [target]);
  return v;
}

function Dice() {
  return (
    <svg viewBox="0 0 24 24" className="mix-dice w-4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M16 3h5v5" /><path d="M4 20 21 3" /><path d="M21 16v5h-5" /><path d="m15 15 6 6" /><path d="M4 4l5 5" />
    </svg>
  );
}
