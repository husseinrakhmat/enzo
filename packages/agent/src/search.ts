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

/** Bitta mahsulotni qidiruv matniga aylantiradi (embedding va kalit so'z uchun bir xil). */
export function documentOf(item: AgentItem): string {
  const parts = [
    ...Object.values(item.title),
    item.description.uz, item.description.ru, item.description.en,
    ...new Set(Object.values(item.color)), ...new Set(Object.values(item.material)),
    CATEGORY_WORDS[item.category],
    item.gender ? GENDER_WORDS[item.gender] : "uniseks унисекс unisex",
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

  async search(items: AgentItem[], query: string, filters: SearchFilters = {}, limit = 5): Promise<AgentItem[]> {
    await this.sync(items);
    const pool = items.filter((i) => matchesFilters(i, filters));
    if (!pool.length) return [];
    const q = tokens(query);
    const qVector = normalize(query) ? ((await this.tryEmbed([query]))?.[0] ?? null) : null;
    return pool
      .map((item) => {
        const doc = this.docs.get(item.slug);
        const kw = doc ? keywordScore(q, doc.tokens) : 0;
        const sem = qVector && doc?.vector ? cosineSimilarity(qVector, doc.vector) : 0;
        return { item, score: qVector ? 0.7 * sem + 0.3 * kw : kw };
      })
      .sort((a, b) => b.score - a.score)
      .slice(0, limit)
      .map((x) => x.item);
  }
}
