// O'zbek lotin → kirill (sahifa matnlari bir marta yoziladi, kirill varianti avtomatik)
const PAIRS: [RegExp, string][] = [
  [/o['ʻ’‘]/g, "ў"], [/O['ʻ’‘]/g, "Ў"], [/g['ʻ’‘]/g, "ғ"], [/G['ʻ’‘]/g, "Ғ"],
  [/sh/g, "ш"], [/Sh|SH/g, "Ш"], [/ch/g, "ч"], [/Ch|CH/g, "Ч"],
  [/yo/g, "ё"], [/Yo|YO/g, "Ё"], [/yu/g, "ю"], [/Yu|YU/g, "Ю"], [/ya/g, "я"], [/Ya|YA/g, "Я"],
  [/(^|[\s(«"—-])e/g, "$1э"], [/(^|[\s(«"—-])E/g, "$1Э"], [/ye/g, "е"], [/Ye/g, "Е"],
  [/['ʻ’‘]/g, "ъ"],
];
const ONE: Record<string, string> = {
  a: "а", b: "б", d: "д", e: "е", f: "ф", g: "г", h: "ҳ", i: "и", j: "ж", k: "к", l: "л", m: "м", n: "н", o: "о", p: "п",
  q: "қ", r: "р", s: "с", t: "т", u: "у", v: "в", x: "х", y: "й", z: "з", c: "с", w: "в",
};

/** URL, email va {o'zgaruvchi}lar o'zgarmaydi */
export function toCyrl(s: string): string {
  return s.split(/(https?:\/\/\S+|\S+@\S+|\{\w+\}|ENZO|Click|Payme|Uzum|Visa|Humo|Uzcard|Telegram|Instagram|Google|AI)/).map((part, i) => {
    if (i % 2) return part;
    let r = part;
    for (const [re, to] of PAIRS) r = r.replace(re, to);
    return r.replace(/[a-zA-Z]/g, (c) => {
      const low = ONE[c.toLowerCase()] ?? c;
      return c === c.toLowerCase() ? low : low.toUpperCase();
    });
  }).join("");
}
