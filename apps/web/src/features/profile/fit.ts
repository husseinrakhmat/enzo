// Profil o'lchov lentasi va sevimlilar uchun umumiy: o'lchovlardan tavsiya o'lcham
export type Fit = { h: number; c: number; w: number; p: number; f: number };
export const FIT_KEY = "enzo:fit:v1";
export const SIZES = ["XS", "S", "M", "L", "XL"];
export function sizeOf(f: Fit) {
  const at = (x: number, lim: number[]) => { const i = lim.findIndex((l) => x <= l); return i < 0 ? 4 : i; };
  const base = Math.max(at(f.c, [84, 90, 96, 102]), at(f.w, [66, 72, 78, 84]), at(f.p, [88, 94, 100, 106]));
  return SIZES[Math.min(4, Math.max(0, base + (f.f === 2 ? 1 : 0)))];
}
export function readFitSize(): string | null {
  try { const f = JSON.parse(localStorage.getItem(FIT_KEY) ?? "null") as Fit | null; return f ? sizeOf(f) : null; } catch { return null; }
}
