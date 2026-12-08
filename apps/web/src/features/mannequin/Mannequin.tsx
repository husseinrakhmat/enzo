"use client";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import type { Slot } from "@/features/looks/slots";
import { armPath, geometry, torsoPath, wrist, GROUND, type Body, type Geo } from "./body";

export type Wear = { slug: string; slot: Slot; src: string; title: string; fit: -1 | 0 | 1 };

// Aksessuar qayerga taqiladi (nomidan)
const accPlace = (w: Wear) => {
  const s = `${w.slug} ${w.title}`.toLowerCase();
  if (/kamar|belt|ремен|камар/.test(s)) return "waist";
  if (/sharf|scarf|шарф/.test(s)) return "scarf";
  if (/marjon|necklace|колье|ожерел|маржон/.test(s)) return "neck";
  return "wrist";
};

/** Kiyim rasmining manekendagi o'rni (sm). k — rasm nisbati (eni/bo'yi) */
function place(w: Wear, g: Geo, k: number) {
  const loose = 1 + w.fit * 0.06;
  const { y } = g;
  switch (w.slot) {
    case "top":
    case "outer": {
      const width = g.shoulderH * 2 * (w.slot === "outer" ? 1.78 : 1.7) * loose, height = width / k;
      return { x: -width / 2, y: y.neck - height * 0.115, width, height };
    }
    case "bottom": {
      const height = y.ground - 1.5 - (y.waist - 1.5), width = Math.min(1.3, Math.max(0.8, g.hipH / 16.5)) * height * k * loose;
      return { x: -width / 2, y: y.waist - 1.5, width, height, stretch: true };
    }
    default: {
      const at = accPlace(w), wr = wrist(g);
      if (at === "waist") { const width = g.waistH * 2.25; return { x: -width / 2, y: y.waist - width / k / 2, width, height: width / k }; }
      if (at === "scarf") { const width = g.shoulderH * 1.25; return { x: -width / 2, y: y.neck - 2, width, height: width / k }; }
      if (at === "neck") { const width = g.neckH * 6; return { x: -width / 2, y: y.neck - 1, width, height: width / k }; }
      const width = 5.5; return { x: wr.x - width / 2, y: wr.y - 1.5, width, height: width / k };
    }
  }
}
const ORDER: Record<string, number> = { bottom: 1, waist: 1.5, top: 2, outer: 4, scarf: 5, neck: 6, wrist: 7 };

/** Rasm nisbatlarini yuklab oladi (eni/bo'yi) */
function useAspects(srcs: string[]) {
  const [map, setMap] = useState<Record<string, number>>({});
  const key = srcs.join("|");
  useEffect(() => {
    let live = true;
    for (const s of key.split("|").filter(Boolean)) {
      const im = new Image();
      im.onload = () => { if (live) setMap((m) => ({ ...m, [s]: im.naturalWidth / im.naturalHeight })); };
      im.src = s;
    }
    return () => { live = false; };
  }, [key]);
  return map;
}

/** Ko'rsatkich bo'yicha yengil 3D: konteynerga --px/--py (-1..1) yozadi, React holatisiz */
export function useTilt<E extends HTMLElement>() {
  const ref = useRef<E>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0, tx = 0, ty = 0, cx = 0, cy = 0;
    const loop = () => {
      cx += (tx - cx) * 0.08; cy += (ty - cy) * 0.08;
      el.style.setProperty("--px", cx.toFixed(3)); el.style.setProperty("--py", cy.toFixed(3));
      raf = Math.abs(tx - cx) + Math.abs(ty - cy) > 0.002 ? requestAnimationFrame(loop) : 0;
    };
    const kick = () => { if (!raf) raf = requestAnimationFrame(loop); };
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      tx = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width) * 2 - 1));
      ty = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height) * 2 - 1));
      kick();
    };
    const leave = () => { tx = 0; ty = 0; kick(); };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => { el.removeEventListener("pointermove", move); el.removeEventListener("pointerleave", leave); cancelAnimationFrame(raf); };
  }, []);
  return ref;
}

const v = (o: Record<string, string | number>) => o as CSSProperties;
const PAD = 14;

type Props = {
  body: Body; wear: Wear[]; className?: string;
  /** "fixed" — bo'y o'zgarsa ham kadr bir xil (profilda morf uchun) */
  frame?: "fit" | "fixed";
  /** "+" nuqtalar: bosilganda kiyim tanlanadi */
  hot?: { label: string; on: string | null; set: (slug: string | null) => void };
  /** O'lchov ko'rsatkichlari (profil) */
  pins?: { label: string; value: string }[];
  delay?: number;
};

export function Mannequin({ body, wear, className = "", frame = "fit", hot, pins, delay = 0 }: Props) {
  const g = geometry(body);
  const ar = useAspects(wear.map((w) => w.src));
  const vbY = frame === "fixed" ? GROUND - 215 : g.y.top - 8;
  const vbH = PAD + GROUND - (frame === "fixed" ? GROUND - 207 : g.y.top);
  const layers = wear
    .filter((w) => ar[w.src])
    // o'ralgan kamar surati ko'ylak ustida tabiiy ko'rinmaydi — ustki kiyim bo'lsa chizmaymiz
    .filter((w) => !(w.slot === "acc" && accPlace(w) === "waist" && wear.some((x) => x.slot === "top" || x.slot === "outer")))
    .map((w) => {
      const kind = w.slot === "acc" ? accPlace(w) : w.slot;
      return { w, kind, r: place(w, g, ar[w.src]), z: ORDER[kind] };
    })
    .sort((a, b) => a.z - b.z);
  const under = layers.filter((l) => l.z < 7), over = layers.filter((l) => l.z >= 7);
  const anim = (k: string) => (k === "bottom" ? "b" : k === "top" ? "t" : k === "outer" ? "o" : "a");
  const img = ({ w, r, z, kind }: (typeof layers)[number], n: number) => (
    <g key={w.slug} className={`mq-l ${hot?.on ? (hot.on === w.slug ? "is-on" : "is-dim") : ""}`} style={v({ "--z": z })}>
      <g className={`mq-in mq-in-${anim(kind)}`} style={v({ "--n": n, "--d": delay })}>
        <image href={w.src} x={r.x} y={r.y} width={r.width} height={r.height} preserveAspectRatio={"stretch" in r ? "none" : "xMidYMid meet"} filter="url(#mq-drop)" />
      </g>
    </g>
  );

  // "+" nuqtalar — kiyimning ko'rinadigan joyida
  const spot = (l: (typeof layers)[number]) => {
    const { y } = g;
    if (l.kind === "top") return layers.some((o) => o.kind === "outer") ? { x: 0, y: y.neck + 3.5 } : { x: -g.chestH * 0.42, y: y.chest + 2 };
    if (l.kind === "outer") return { x: g.chestH * 0.62, y: y.chest + 6 };
    if (l.kind === "bottom") return { x: g.knee.x + 1, y: (y.hip + y.knee) / 2 + 4 };
    return { x: l.r.x + l.r.width / 2, y: l.r.y + l.r.height / 2 };
  };
  const pct = (p: { x: number; y: number }) => ({ left: `${((p.x + 55) / 110) * 100}%`, top: `${((p.y - vbY) / vbH) * 100}%` });

  const pinY = [g.y.chest, g.y.waist, g.y.hip];
  const pinX = [g.chestH, g.waistH, g.hipH];

  return (
    <div className={`mq ${className}`} style={v({ aspectRatio: `110 / ${vbH}`, "--d": delay })}>
      <span className="mq-floor" aria-hidden />
      <svg viewBox={`-55 ${vbY} 110 ${vbH}`} className="mq-svg" role="img" aria-label="Maneken">
        <defs>
          <linearGradient id="mq-skin" x1="0" x2="1">
            <stop offset="0" stopColor="#c7bba8" /><stop offset="0.2" stopColor="#e2d8c9" /><stop offset="0.42" stopColor="#f5f0e7" />
            <stop offset="0.62" stopColor="#ebe3d6" /><stop offset="0.86" stopColor="#d3c7b5" /><stop offset="1" stopColor="#bcae99" />
          </linearGradient>
          <radialGradient id="mq-hl" cx="0.38" cy="0.22" r="0.5">
            <stop offset="0" stopColor="#fff" stopOpacity="0.55" /><stop offset="1" stopColor="#fff" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="mq-scan" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#fff" stopOpacity="0" /><stop offset="0.8" stopColor="#fff" stopOpacity="0.9" /><stop offset="1" stopColor="#a7b8a7" stopOpacity="0" />
          </linearGradient>
          {/* ichki soya: matoviy hajm */}
          <filter id="mq-vol" x="-10%" y="-5%" width="120%" height="110%">
            <feGaussianBlur in="SourceAlpha" stdDeviation="1.6" result="b" />
            <feOffset in="b" dx="0.9" dy="0.4" result="o" />
            <feComposite in="SourceAlpha" in2="o" operator="out" result="edge" />
            <feFlood floodColor="#5d5040" floodOpacity="0.32" />
            <feComposite in2="edge" operator="in" result="sh" />
            <feMerge><feMergeNode in="SourceGraphic" /><feMergeNode in="sh" /></feMerge>
          </filter>
          <filter id="mq-drop" x="-15%" y="-10%" width="130%" height="125%">
            <feDropShadow dx="0.4" dy="0.9" stdDeviation="0.9" floodColor="#2a2219" floodOpacity="0.28" />
          </filter>
        </defs>
        <g className="mq-body" style={v({ "--d": delay })}>
          <g filter="url(#mq-vol)">
            <path d={armPath(g, -1)} fill="url(#mq-skin)" />
            <path d={armPath(g, 1)} fill="url(#mq-skin)" />
            <path d={torsoPath(g)} fill="url(#mq-skin)" />
          </g>
          <path d={torsoPath(g)} fill="url(#mq-hl)" />
          {/* old tikuv chizig'i — maneken-forma hissi */}
          <path d={`M0 ${g.y.neck + 1}L0 ${g.y.crotch - 1}`} className="mq-seam" />
          <path d={`M${-g.chestH * 0.98} ${g.y.waist}Q0 ${g.y.waist + 1.6} ${g.chestH * 0.98} ${g.y.waist}`} className="mq-seam" />
        </g>
        {under.map(img)}
        {/* bo'yin kiyim ustidan: ilgich ilmog'ini yopadi, yoqa bo'yin ortida qoladi */}
        <g className="mq-body" style={v({ "--d": delay })}>
          <path d={`M${-g.neckH} ${g.y.chin - 1}L${g.neckH} ${g.y.chin - 1}L${g.neckH * 1.05} ${g.y.neck + 0.6}Q0 ${g.y.neck + 2.2} ${-g.neckH * 1.05} ${g.y.neck + 0.6}Z`} fill="url(#mq-skin)" />
          <ellipse {...g.head} fill="url(#mq-skin)" filter="url(#mq-vol)" />
          <ellipse cx={g.head.cx - g.head.rx * 0.3} cy={g.head.cy - g.head.ry * 0.35} rx={g.head.rx * 0.45} ry={g.head.ry * 0.38} fill="#fff" opacity="0.35" />
        </g>
        {over.map((l, n) => img(l, n + under.length))}
        {pins && pinY.map((py, i) => (
          <g key={i} className="mq-pin" style={v({ "--i": i })}>
            <path d={`M${pinX[i] + 0.8} ${py}L${pinX[i] + 6} ${py}L${36} ${py}`} pathLength={1} />
            <circle cx={pinX[i] + 0.8} cy={py} r="0.9" />
          </g>
        ))}
        {pins && (
          <g className="mq-pin mq-pin-h" style={v({ "--i": 3 })}>
            <path d={`M-40 ${g.y.top}L-40 ${GROUND}M-42 ${g.y.top}L-38 ${g.y.top}M-42 ${GROUND}L-38 ${GROUND}`} pathLength={1} />
          </g>
        )}
        <rect className="mq-scanline" x="-55" y={g.y.top - 6} width="110" height="6" fill="url(#mq-scan)" style={v({ "--h": `${GROUND - g.y.top + 6}px`, "--d": delay })} />
      </svg>
      {pins && pinY.map((py, i) => (
        <span key={i} className="mq-chip glass" style={v({ ...pct({ x: 36, y: py }), "--i": i })}>
          <small>{pins[i + 1].label}</small><b key={pins[i + 1].value}>{pins[i + 1].value}</b>
        </span>
      ))}
      {pins && (
        <span className="mq-chip mq-chip-h glass" style={v({ ...pct({ x: -40, y: (g.y.top + GROUND) / 2 }), "--i": 3 })}>
          <small>{pins[0].label}</small><b key={pins[0].value}>{pins[0].value}</b>
        </span>
      )}
      {hot && layers.map((l, n) => (
        <button key={l.w.slug} type="button" className={`mq-hot ${hot.on === l.w.slug ? "is-on" : ""}`} style={v({ ...pct(spot(l)), "--n": n, "--d": delay })}
          aria-label={`${hot.label}: ${l.w.title}`} aria-pressed={hot.on === l.w.slug} onClick={() => hot.set(hot.on === l.w.slug ? null : l.w.slug)}>
          <span aria-hidden />
        </button>
      ))}
    </div>
  );
}
