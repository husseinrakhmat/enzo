import { cosineSimilarity } from "ai";
import { normalize, sameStem, tokens } from "./normalize";
import type { AgentItem, Category } from "./types";

export type Embedder = (values: string[]) => Promise<number[][]>;

export type SearchFilters = {
  category?: Category;
  gender?: "men" | "women" | "kids";
  minPrice?: number;
  maxPrice?: number;
  size?: string;
};

// Kategoriya va jins so'zlari: mijoz "куртка" desa ham, "palto" desa ham ustki kiyim topilsin.
const CATEGORY_WORDS: Record<Category, string> = {
  outer: "ustki kiyim palto kurtka trench pidjak bluzon куртка пальто тренч пиджак верхняя одежда coat jacket outerwear blazer",
  bottoms: "shim jinsi pastki брюки штаны джинсы trousers pants jeans",
  shirts: "koylak bluzka futbolka рубашка блузка футболка shirt blouse top",
  knit: "sviter kardigan xudi trikotaj свитер кардиган худи трикотаж sweater cardigan hoodie knitwear",
  acc: "aksessuar uzuk bilaguzuk kamar sharf marjon zargarlik украшение кольцо браслет ремень шарф колье accessory jewelry ring bracelet belt scarf necklace",
};
const GENDER_WORDS = { men: "erkak erkaklar uchun мужской мужчин men mens", women: "ayol ayollar uchun женский женщин women womens", kids: "bola bolalar детский дети kids" };

// Mavsum: bazada fasl ko'pincha yozilmagan, shuning uchun uni material va tavsifdan aniqlaymiz.
// "qishga issiq kurtka" so'rovida bahorgi denim kurtka emas, flis yoki puxovik chiqishi kerak.
// Yengil mato yoki yomg'irga mo'ljallangan kiyim "issiq rang" kabi so'zlardan qat'i nazar qishga mos emas.
const LIGHT_MATERIAL_STEMS = ["denim", "dzhins", "jinsi", "zigir", "linen", "lyon", "ipak", "silk", "shyolk", "shelk",
  "trench", "trenc", "yomgir", "rain", "plash"];
const WARM_STEMS = ["jun", "wool", "sherst", "flis", "fleece", "polar", "puxovik", "puffer", "pux", "parr", "kashemir",
  "cashmere", "mohair", "merinos", "issiq", "tepl", "tyopl", "warm", "uteplen", "bushlat", "peacoat", "palto", "palt", "parka"];
const LIGHT_STEMS = ["yozgi", "summer", "letn", "yengil", "legk", "lyogk", "bahor", "spring", "vesen"];
const WINTER_QUERY = ["qish", "zimn", "zima", "tepl", "tyopl", "winter", "warm", "issiq", "sovuq", "xolod", "cold"];
const WARM_WORDS = "qish qishki qishga qishda issiq zimn tepl tyopl winter warm";
const LIGHT_WORDS = "bahor bahorgi yoz yozgi yengil vesen letn legk spring summer light";

/** Kiyim issiqmi, yengilmi (yoki noma'lum): nom, tavsif va material so'zlari bo'yicha. Issiq belgisi ustun. */
export function warmthOf(item: AgentItem): "warm" | "light" | null {
  const words = tokens([...Object.values(item.title), ...Object.values(item.description), ...Object.values(item.material)].join(" "));
  const has = (stems: string[]) => words.some((w) => stems.some((s) => w.startsWith(s)));
  if (has(LIGHT_MATERIAL_STEMS)) return "light";
  if (has(WARM_STEMS)) return "warm";
  if (has(LIGHT_STEMS)) return "light";
  return null;
}

/** Bitta mahsulotni qidiruv matniga aylantiradi (embedding va kalit so'z uchun bir xil). */
export function documentOf(item: AgentItem): string {
  const parts = [
    ...Object.values(item.title),
    item.description.uz, item.description.ru, item.description.en,
    ...new Set(Object.values(item.color)), ...new Set(Object.values(item.material)),
    CATEGORY_WORDS[item.category],
    item.gender ? GENDER_WORDS[item.gender] : "uniseks унисекс unisex",
    { warm: WARM_WORDS, light: LIGHT_WORDS, none: "" }[warmthOf(item) ?? "none"],
  ];
  return parts.filter(Boolean).join(" | ");
}

const inStock = (item: AgentItem, size?: string) =>
  item.variants.some((v) => v.stock > 0 && (!size || (v.size ?? "").toUpperCase() === size.toUpperCase()));

export function matchesFilters(item: AgentItem, f: SearchFilters): boolean {
  if (f.category && item.category !== f.category) return false;
  if (f.gender && item.gender && item.gender !== f.gender) return false; // uniseks hammaga mos
  if (f.minPrice != null && item.price < f.minPrice) return false;
  if (f.maxPrice != null && item.price > f.maxPrice) return false;
  return inStock(item, f.size);
}

/** Kalit so'z balli 0..1: so'rovdagi so'zlarning qanchasi mahsulot matnida bor. */
export function keywordScore(query: string[], doc: string[]): number {
  if (!query.length) return 0;
  const hits = query.filter((q) => doc.some((d) => sameStem(q, d))).length;
  return hits / query.length;
}

/**
 * Gibrid qidiruv: embedding (ma'no bo'yicha, tillararo) + kalit so'z (aniq nomlar, rang).
 * Katalog kichik (yuzlab mahsulot), shuning uchun vektorlar xotirada saqlanadi — alohida vektor baza shart emas.
 */
export class CatalogIndex {
  private docs = new Map<string, { tokens: string[]; vector: number[] | null }>();
  private signature = "";
  private embedRetryAt = 0; // embedding xizmati rad etsa (masalan, bepul limit), shu vaqtgacha faqat kalit so'z bilan ishlaymiz

  constructor(private embed: Embedder | null) {}

  /** Katalog o'zgarmagan bo'lsa qayta embedding qilinmaydi (imzo: slug va matnlar). */
  async sync(items: AgentItem[]): Promise<void> {
    const texts = items.map(documentOf);
    const signature = items.map((i, k) => `${i.slug}:${texts[k].length}`).join(",");
    if (signature === this.signature) return;
    if (this.docs.size && signature === this.pendingSignature && Date.now() < this.embedRetryAt) return;
    const vectors = await this.tryEmbed(texts);
    this.docs = new Map(items.map((item, k) => [item.slug, { tokens: tokens(texts[k]), vector: vectors?.[k] ?? null }]));
    if (vectors || !this.embed) this.signature = signature;
    else this.pendingSignature = signature; // vektorsiz indeks: keyinroq qayta urinamiz
  }

  private pendingSignature = "";

  /** Embedding xatosi qidiruvni to'xtatmaydi: kalit so'z bo'yicha qidiruv davom etadi, bir daqiqadan keyin qayta uriniladi. */
  private async tryEmbed(values: string[]): Promise<number[][] | null> {
    if (!this.embed || Date.now() < this.embedRetryAt) return null;
    try {
      return await this.embed(values);
    } catch (e) {
      this.embedRetryAt = Date.now() + 60_000;
      console.warn("embedding unavailable, keyword search only:", (e as Error).message.slice(0, 200));
      return null;
    }
  }

  /**
   * sort "price_asc": mijoz "arzonrog'i" desa — avval eng mos nomzodlar olinadi (eng yaxshi ballning 60% idan yuqori),
   * keyin ular narx bo'yicha saralanadi. Shunda arzon, lekin mos kelmaydigan narsa chiqmaydi.
   */
  async search(items: AgentItem[], query: string, filters: SearchFilters = {}, limit = 5, sort: "relevance" | "price_asc" = "relevance"): Promise<AgentItem[]> {
    await this.sync(items);
    const pool = items.filter((i) => matchesFilters(i, filters));
    if (!pool.length) return [];
    const q = tokens(query);
    // Qishki so'rovda yengil kiyim (denim, zig'ir, trench) pastga tushadi — o'chirilmaydi, boshqa variant bo'lmasa ham chiqadi.
    const wantsWarm = q.some((t) => WINTER_QUERY.some((w) => sameStem(t, w)));
    const qVector = normalize(query) ? ((await this.tryEmbed([query]))?.[0] ?? null) : null;
    return pool
      .map((item) => {
        const doc = this.docs.get(item.slug);
        const kw = doc ? keywordScore(q, doc.tokens) : 0;
        const sem = qVector && doc?.vector ? cosineSimilarity(qVector, doc.vector) : 0;
        const score = qVector ? 0.7 * sem + 0.3 * kw : kw;
        return { item, score: wantsWarm && warmthOf(item) === "light" ? score * 0.5 : score };
      })
      .sort((a, b) => b.score - a.score)
      .filter((x, k, all) => sort === "relevance" || (k < Math.max(limit * 2, 8) && x.score >= 0.6 * all[0].score))
      .sort((a, b) => (sort === "price_asc" ? a.item.price - b.item.price : 0))
      .slice(0, limit)
      .map((x) => x.item);
  }
}
