"use client";
import { useEffect, useState } from "react";
import type { Slot } from "@/features/looks/slots";
import { armPath, geometry, torsoPath, wrist, type Body, type Geo } from "./body";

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

export function Mannequin({ body, wear, className }: { body: Body; wear: Wear[]; className?: string }) {
  const g = geometry(body);
  const ar = useAspects(wear.map((w) => w.src));
  const layers = wear
    .filter((w) => ar[w.src])
    // o'ralgan kamar surati ko'ylak ustida tabiiy ko'rinmaydi — ustki kiyim bo'lsa chizmaymiz
    .filter((w) => !(w.slot === "acc" && accPlace(w) === "waist" && wear.some((x) => x.slot === "top" || x.slot === "outer")))
    .map((w) => ({ w, r: place(w, g, ar[w.src]), z: ORDER[w.slot === "acc" ? accPlace(w) : w.slot] }))
    .sort((a, b) => a.z - b.z);
  const under = layers.filter((l) => l.z < 7), over = layers.filter((l) => l.z >= 7);
  const img = ({ w, r }: (typeof layers)[number]) => (
    <image key={w.slug} href={w.src} x={r.x} y={r.y} width={r.width} height={r.height} preserveAspectRatio={"stretch" in r ? "none" : "xMidYMid meet"} />
  );
  return (
    <svg viewBox={`-55 ${g.y.top - 8} 110 ${GROUND_PAD + g.y.ground - g.y.top}`} className={className} role="img" aria-label="Maneken">
      <defs>
        <linearGradient id="mq-skin" x1="0" x2="1">
          <stop offset="0" stopColor="#efe9df" /><stop offset="0.55" stopColor="#e4dccd" /><stop offset="1" stopColor="#d3c9b8" />
        </linearGradient>
      </defs>
      <ellipse cx="0" cy={g.y.ground + 1.2} rx="24" ry="3" fill="#000" opacity="0.08" />
      <path d={armPath(g, -1)} fill="url(#mq-skin)" stroke="#c9bfae" strokeWidth="0.25" />
      <path d={armPath(g, 1)} fill="url(#mq-skin)" stroke="#c9bfae" strokeWidth="0.25" />
      <path d={torsoPath(g)} fill="url(#mq-skin)" stroke="#c9bfae" strokeWidth="0.25" />
      {under.map(img)}
      {/* bo'yin kiyim ustidan: ilgich ilmog'ini yopadi, yoqa bo'yin ortida qoladi */}
      <path d={`M${-g.neckH} ${g.y.chin - 1}L${g.neckH} ${g.y.chin - 1}L${g.neckH * 1.05} ${g.y.neck + 0.6}Q0 ${g.y.neck + 2.2} ${-g.neckH * 1.05} ${g.y.neck + 0.6}Z`} fill="url(#mq-skin)" />
      <ellipse {...g.head} fill="url(#mq-skin)" stroke="#c9bfae" strokeWidth="0.25" />
      {over.map(img)}
    </svg>
  );
}
const GROUND_PAD = 14;
