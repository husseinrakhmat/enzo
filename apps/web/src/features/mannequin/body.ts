// 2D maneken: mijoz parametrlaridan (jins, yosh, bo'y, ko'krak, bel, son) siluet geometriyasi. Birlik — sm.
import { FIT_KEY, SIZES, sizeOf, type Fit } from "@/features/profile/fit";

export type Gender = "f" | "m";
export type Age = "kid" | "teen" | "adult";
export type Body = { g: Gender; a: Age; h: number; c: number; w: number; p: number };

const KEY = "enzo:mannequin:v1";
export const RANGE = { h: [80, 205], c: [45, 125], w: [40, 115], p: [45, 130] } as const;
export const DEFAULTS: Record<Gender, Record<Age, Omit<Body, "g" | "a">>> = {
  f: { kid: { h: 125, c: 62, w: 56, p: 66 }, teen: { h: 158, c: 80, w: 64, p: 86 }, adult: { h: 166, c: 88, w: 70, p: 96 } },
  m: { kid: { h: 128, c: 64, w: 58, p: 66 }, teen: { h: 165, c: 84, w: 68, p: 86 }, adult: { h: 178, c: 98, w: 84, p: 98 } },
};

/** Saqlangan maneken (jins/yosh — o'z kalitida, o'lchovlar — profil o'lchov lentasi bilan umumiy) */
export function readBody(): Body | null {
  try {
    const m = JSON.parse(localStorage.getItem(KEY) ?? "null") as { g: Gender; a: Age } | null;
    if (!m) return null;
    const f = JSON.parse(localStorage.getItem(FIT_KEY) ?? "null") as Fit | null;
    return { ...m, ...(f ? { h: f.h, c: f.c, w: f.w, p: f.p } : DEFAULTS[m.g][m.a]) };
  } catch { return null; }
}
/** Faqat jins/yosh (profil bo'limi uchun) */
export function readKind(): { g: Gender; a: Age } {
  try { const m = JSON.parse(localStorage.getItem(KEY) ?? "null"); if (m?.g && m?.a) return { g: m.g, a: m.a }; } catch {}
  return { g: "f", a: "adult" };
}
export function saveKind(g: Gender, a: Age) { try { localStorage.setItem(KEY, JSON.stringify({ g, a })); } catch {} }
export function saveBody(b: Body) {
  try {
    localStorage.setItem(KEY, JSON.stringify({ g: b.g, a: b.a }));
    const old = JSON.parse(localStorage.getItem(FIT_KEY) ?? "null") as Fit | null;
    localStorage.setItem(FIT_KEY, JSON.stringify({ h: b.h, c: b.c, w: b.w, p: b.p, f: old?.f ?? 1 }));
  } catch {}
}

export const recommend = (b: Body) => sizeOf({ h: b.h, c: b.c, w: b.w, p: b.p, f: 1 });
/** Tanlangan o'lcham tavsiyaga nisbatan: -1 tor, 0 mos, 1 erkin */
export const fitOf = (size: string | null, rec: string) => (size ? Math.sign(SIZES.indexOf(size) - SIZES.indexOf(rec)) : 0) as -1 | 0 | 1;

export const GROUND = 206;

/** Tana nuqtalari (y — tepadan, x — markazdan o'ngga yarim kenglik) */
export function geometry(b: Body) {
  const k = b.a === "adult" ? 7.5 : b.a === "teen" ? 7 : 5.8;
  const head = b.h / k, top = GROUND - b.h, chin = top + head, B = b.h - head;
  const y = (f: number) => chin + B * f;
  const chestH = b.c / 6, shoulderH = chestH * (b.g === "m" ? 1.25 : 1.12), waistH = b.w / 6.2, hipH = b.p / 6;
  return {
    head: { cx: 0, cy: top + head / 2, rx: head * 0.38, ry: head * 0.5 },
    neckH: head * 0.21, chestH, shoulderH, waistH, hipH,
    y: { top, chin, neck: y(0.045), shoulder: y(0.075), chest: y(0.2), waist: y(b.g === "f" ? 0.32 : 0.34), hip: y(0.46), crotch: y(0.51), knee: y(0.74), ankle: y(0.965), ground: GROUND },
    knee: { x: hipH * 0.47, r: b.h * 0.032 }, ankle: { x: hipH * 0.36, r: b.h * 0.017 },
    arm: { r0: b.h * 0.029, r1: b.h * 0.021, r2: b.h * 0.015 },
  };
}
export type Geo = ReturnType<typeof geometry>;

/** Silliq yopiq kontur (Catmull-Rom → Bezier) */
export function smooth(pts: [number, number][]) {
  const n = pts.length, p = (i: number) => pts[(i + n) % n];
  let d = `M${p(0)[0].toFixed(2)} ${p(0)[1].toFixed(2)}`;
  for (let i = 0; i < n; i++) {
    const [a, b, c, e] = [p(i - 1), p(i), p(i + 1), p(i + 2)];
    const c1 = [b[0] + (c[0] - a[0]) / 6, b[1] + (c[1] - a[1]) / 6], c2 = [c[0] - (e[0] - b[0]) / 6, c[1] - (e[1] - b[1]) / 6];
    d += `C${c1[0].toFixed(2)} ${c1[1].toFixed(2)} ${c2[0].toFixed(2)} ${c2[1].toFixed(2)} ${c[0].toFixed(2)} ${c[1].toFixed(2)}`;
  }
  return d + "Z";
}

export function torsoPath(g: Geo) {
  const { y } = g;
  const right: [number, number][] = [
    [g.neckH * 0.9, y.chin - 0.5], [g.neckH, y.neck], [g.shoulderH * 0.7, y.shoulder - 0.8], [g.shoulderH, y.shoulder + 2.2],
    [g.chestH * 0.98, y.chest - 3], [g.chestH, y.chest], [g.waistH, y.waist], [g.hipH, y.hip], [g.hipH * 0.93, y.crotch + 4],
    [g.knee.x + g.knee.r, y.knee], [g.ankle.x + g.ankle.r, y.ankle], [g.ankle.x + g.ankle.r * 1.6, y.ground - 0.4],
    [g.ankle.x - g.ankle.r * 1.1, y.ground - 0.4], [g.ankle.x - g.ankle.r, y.ankle], [g.knee.x - g.knee.r, y.knee], [0.5, y.crotch],
  ];
  // o'ng tomon tepadan pastga, keyin chap tomon pastdan tepaga
  const left = right.slice().reverse().map(([x, yy]) => [-x, yy] as [number, number]);
  return smooth([...right, ...left.slice(1, -1)]);
}

export function armPath(g: Geo, side: 1 | -1) {
  const { y, arm } = g, s = g.shoulderH;
  const elbowY = y.waist + 1, wristY = y.crotch + (y.knee - y.crotch) * 0.12;
  const out: [number, number][] = [[s - arm.r0 * 0.6, y.shoulder + 0.5], [s + arm.r0 * 0.7, y.shoulder + 3], [s + 1.2 + arm.r1, elbowY], [s + 2.2 + arm.r2, wristY], [s + 2.2, wristY + 6]];
  const inn: [number, number][] = [[s + 2.2 - arm.r2 * 1.2, wristY + 5], [s + 2.2 - arm.r2, wristY], [s + 1.2 - arm.r1, elbowY], [s - arm.r0 * 0.9, y.chest - 2]];
  return smooth([...out, ...inn].map(([x, yy]) => [x * side, yy] as [number, number]));
}
export const wrist = (g: Geo) => ({ x: g.shoulderH + 2.2, y: g.y.crotch + (g.y.knee - g.y.crotch) * 0.12 });
