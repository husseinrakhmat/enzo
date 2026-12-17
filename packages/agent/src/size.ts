// O'lcham tavsiyasi. Chegaralar saytdagi o'lchov lentasi bilan bir xil (apps/web/src/features/profile/fit.ts).
export const SIZES = ["XS", "S", "M", "L", "XL"] as const;
export type Size = (typeof SIZES)[number];

export type Body = {
  heightCm?: number;
  weightKg?: number;
  chestCm?: number;
  waistCm?: number;
  hipsCm?: number;
  gender?: "men" | "women";
  fit?: "regular" | "loose";
};

export type SizeAdvice = { size: Size; confidence: "high" | "medium" | "low"; basis: "measurements" | "height_weight" | "none" };

const band = (x: number, limits: number[]) => {
  const i = limits.findIndex((l) => x <= l);
  return i < 0 ? 4 : i;
};
const clamp = (i: number) => SIZES[Math.min(4, Math.max(0, i))];

export function adviseSize(b: Body): SizeAdvice {
  const loose = b.fit === "loose" ? 1 : 0;
  const measured = [
    b.chestCm && band(b.chestCm, [84, 90, 96, 102]),
    b.waistCm && band(b.waistCm, [66, 72, 78, 84]),
    b.hipsCm && band(b.hipsCm, [88, 94, 100, 106]),
  ].filter((x): x is number => typeof x === "number");
  if (measured.length) {
    return { size: clamp(Math.max(...measured) + loose), confidence: measured.length >= 2 ? "high" : "medium", basis: "measurements" };
  }
  if (b.weightKg) {
    // Faqat bo'y va vazn: taxminiy. Tana massasi indeksi yuqori bo'lsa bir o'lcham kattaroq.
    const limits = b.gender === "women" ? [50, 58, 66, 76] : [58, 68, 78, 90];
    let i = band(b.weightKg, limits);
    if (b.heightCm) {
      const bmi = b.weightKg / (b.heightCm / 100) ** 2;
      if (bmi > 27) i += 1;
      if (bmi < 19 && i > 0) i -= 1;
    }
    return { size: clamp(i + loose), confidence: "low", basis: "height_weight" };
  }
  return { size: "M", confidence: "low", basis: "none" };
}

/** Tavsiya etilgan o'lcham tugagan bo'lsa, eng yaqin mavjud o'lchamni tanlaydi (avval kattarog'ini). */
export function nearestAvailable(size: Size, available: string[]): string | null {
  const set = new Set(available.map((s) => s.toUpperCase()));
  const i = SIZES.indexOf(size);
  for (const d of [0, 1, -1, 2, -2]) {
    const s = SIZES[i + d];
    if (s && set.has(s)) return s;
  }
  return available[0] ?? null;
}
