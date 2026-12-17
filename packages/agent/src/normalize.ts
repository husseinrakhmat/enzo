// Qidiruv uchun matnni bitta ko'rinishga keltiradi: kirill (o'zbek va rus) → lotin, apostroflar bir xil,
// kichik harf. Shunda "қора шим", "qora shim" va "qora shіm" bir xil so'zlarga aylanadi.
const CYR: Record<string, string> = {
  а: "a", б: "b", в: "v", г: "g", д: "d", е: "e", ё: "yo", ж: "j", з: "z", и: "i", й: "y", к: "k", л: "l", м: "m",
  н: "n", о: "o", п: "p", р: "r", с: "s", т: "t", у: "u", ф: "f", х: "x", ц: "ts", ч: "ch", ш: "sh", щ: "sh",
  ъ: "", ы: "i", ь: "", э: "e", ю: "yu", я: "ya", ў: "o", қ: "q", ғ: "g", ҳ: "h",
};

export function normalize(text: string): string {
  return text
    .toLowerCase()
    .replace(/[а-яёўқғҳ]/g, (c) => CYR[c] ?? c)
    .replace(/[ʻʼ’‘`']/g, "") // o'/oʻ/o‘ → o
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export const tokens = (text: string) => normalize(text).split(" ").filter((t) => t.length > 1);

/** Uchta so'z o'zagi mos kelsa yetarli: "shimlar" ↔ "shim", "palto" ↔ "paltolar" (o'zbek tili qo'shimchalar bilan boy). */
export function sameStem(a: string, b: string): boolean {
  if (a === b) return true;
  const [s, l] = a.length <= b.length ? [a, b] : [b, a];
  return s.length >= 3 && l.startsWith(s);
}
