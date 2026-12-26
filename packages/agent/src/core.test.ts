import assert from "node:assert/strict";
import { test } from "node:test";
import { normalize } from "./normalize";
import { CatalogIndex, warmthOf, type VectorStore } from "./search";
import { adviseSize, nearestAvailable } from "./size";
import type { AgentItem } from "./types";

const l4 = (uz: string, cyr: string, ru: string, en: string) => ({ uz, "uz-Cyrl": cyr, ru, en });
const item = (slug: string, over: Partial<AgentItem>): AgentItem => ({
  slug, title: l4(slug, slug, slug, slug), description: l4("", "", "", ""), material: l4("", "", "", ""), color: l4("", "", "", ""),
  category: "shirts", gender: null, price: 100_000, compare: null, image: `/${slug}.webp`,
  variants: [{ id: `${slug}-m`, size: "M", stock: 3 }], ...over,
});

const catalog: AgentItem[] = [
  item("qora-keng-shim", { title: l4("Qora keng shim", "Қора кенг шим", "Чёрные широкие брюки", "Black Relaxed Trousers"), category: "bottoms", price: 489_000, color: l4("Qora", "Қора", "Чёрный", "Black") }),
  item("uzun-jun-palto", { title: l4("Uzun jun palto", "Узун жун пальто", "Длинное шерстяное пальто", "Long Wool Coat"), category: "outer", gender: "men", price: 1_890_000 }),
  item("orma-kardigan", { title: l4("O'rma kardigan", "Ўрма кардиган", "Вязаный кардиган", "Cable Cardigan"), category: "knit", gender: "women", price: 589_000,
    variants: [{ id: "k-s", size: "S", stock: 0 }, { id: "k-m", size: "M", stock: 1 }] }),
];

test("normalize: kirill va lotin bir xil", () => {
  assert.equal(normalize("Қора шим"), normalize("qora shim"));
  assert.equal(normalize("Oʻrma kardigan"), normalize("O'rma kardigan"));
  assert.equal(normalize("Ўрма"), "orma");
});

test("kalit so'z qidiruvi kirill so'rov bilan ishlaydi", async () => {
  const index = new CatalogIndex(null);
  const [top] = await index.search(catalog, "қора шим керак");
  assert.equal(top.slug, "qora-keng-shim");
});

test("rus tilidagi so'rov kategoriya so'zlari orqali topiladi", async () => {
  const [top] = await new CatalogIndex(null).search(catalog, "нужно пальто");
  assert.equal(top.slug, "uzun-jun-palto");
});

test("filtrlar: narx, o'lcham va qoldiq", async () => {
  const index = new CatalogIndex(null);
  assert.deepEqual((await index.search(catalog, "kiyim", { maxPrice: 600_000 })).map((i) => i.slug).sort(), ["orma-kardigan", "qora-keng-shim"]);
  assert.equal((await index.search(catalog, "kardigan", { size: "S" })).length, 0, "S tugagan");
  assert.equal((await index.search(catalog, "kardigan", { size: "M" }))[0].slug, "orma-kardigan");
  assert.equal((await index.search(catalog, "palto", { gender: "women" })).some((i) => i.slug === "uzun-jun-palto"), false);
});

test("embedding bo'lsa ma'no bo'yicha balli ishlatiladi", async () => {
  // Soxta embedder: "issiq" so'zi bor matnlar bir yo'nalishda
  const embed = async (texts: string[]) => texts.map((t) => (/palto|issiq|пальто/i.test(t) ? [1, 0] : [0, 1]));
  const [top] = await new CatalogIndex(embed).search(catalog, "sovuqda issiq tursin");
  assert.equal(top.slug, "uzun-jun-palto");
});

test("o'lcham tavsiyasi", () => {
  assert.deepEqual(adviseSize({ chestCm: 95, waistCm: 80 }), { size: "L", confidence: "high", basis: "measurements" });
  assert.equal(adviseSize({ heightCm: 180, weightKg: 75, gender: "men" }).size, "M");
  assert.equal(adviseSize({ heightCm: 165, weightKg: 55, gender: "women", fit: "loose" }).size, "M");
  assert.equal(nearestAvailable("M", ["S", "L"]), "L");
});

test("mentionedProducts: o'zbekcha qo'shimchali nomni taniydi", async () => {
  const { mentionedProducts } = await import("./run");
  const mk = (slug: string, uz: string, en: string) => ({ slug, title: { uz, "uz-Cyrl": uz, ru: uz, en } }) as never;
  const ring = mk("tolqin-uzuk", "To'lqin uzuk", "Wave Ring"), chain = mk("zanjir", "Kumush zanjir bilaguzuk", "Silver chain bracelet");
  assert.deepEqual(mentionedProducts(`"To'lqin" uzugimiz bor — 289 000 so'm`, [chain, ring]), [ring]);
  assert.deepEqual(mentionedProducts("Wave Ring costs 289 000", [chain, ring]), [ring]);
});

test("CatalogIndex: embedding xatosida kalit so'z bilan qidiradi", async () => {
  const items = [
    { slug: "qora-slim-jinsi", title: { uz: "Qora slim jinsi", "uz-Cyrl": "Қора слим жинси", ru: "Чёрные джинсы слим", en: "Black slim jeans" } },
    { slug: "oq-koylak", title: { uz: "Oq ko'ylak", "uz-Cyrl": "Оқ кўйлак", ru: "Белая рубашка", en: "White shirt" } },
  ].map((x) => ({ ...x, description: x.title, material: x.title, color: x.title, category: "bottoms", gender: "men", price: 1, compare: null, image: "", variants: [{ id: x.slug, size: "M", stock: 1 }] })) as unknown as AgentItem[];
  let calls = 0;
  const index = new CatalogIndex(async () => { calls++; throw new Error("quota"); });
  const found = await index.search(items, "qora jinsi");
  assert.equal(found[0].slug, "qora-slim-jinsi");
  await index.search(items, "oq ko'ylak");
  assert.equal(calls, 1, "limit tugaganda har so'rovda qayta urinmaydi");
});

const outer = [
  item("denim-kurtka", { title: l4("Denim kurtka", "Деним куртка", "Джинсовая куртка", "Denim jacket"), category: "outer", price: 599_000, material: l4("denim", "denim", "denim", "denim") }),
  item("issiq-flis-kurtka", { title: l4("Issiq flis kurtka", "Иссиқ флис куртка", "Тёплая флисовая куртка", "Warm fleece jacket"), category: "outer", price: 389_000, material: l4("Polar flis", "Полар флис", "Полар-флис", "Polar fleece") }),
  item("jun-palto", { title: l4("Jun palto", "Жун пальто", "Шерстяное пальто", "Wool coat"), category: "outer", gender: "men", price: 1_290_000 }),
  item("klassik-trench", { title: l4("Klassik trench", "Классик тренч", "Классический тренч", "Classic trench coat"), category: "outer", price: 1_490_000 }),
];

test("warmthOf: material va nom bo'yicha issiq/yengil", () => {
  assert.deepEqual(outer.map(warmthOf), ["light", "warm", "warm", "light"]);
});

test("qishki so'rovda yengil kiyim issiqdan keyin turadi", async () => {
  const found = await new CatalogIndex(null).search(outer, "qishga kurtka", {}, 4);
  const pos = (s: string) => found.findIndex((i) => i.slug === s);
  assert.ok(pos("issiq-flis-kurtka") < pos("denim-kurtka"));
  assert.ok(pos("jun-palto") < pos("klassik-trench"));
});

test("price_asc: mos nomzodlar narx bo'yicha", async () => {
  const found = await new CatalogIndex(null).search(outer, "qishki issiq kurtka", {}, 2, "price_asc");
  assert.equal(found[0].slug, "issiq-flis-kurtka");
  assert.ok(found.every((i) => warmthOf(i) === "warm"));
});

test("embedding keshi: ikkinchi indeks qayta embedding qilmaydi, o'zgargan mahsulotgina hisoblanadi", async () => {
  const saved = new Map<string, number[]>();
  const store: VectorStore = {
    load: async (hs) => new Map(hs.filter((h) => saved.has(h)).map((h) => [h, saved.get(h)!])),
    save: async (rows) => rows.forEach((r) => saved.set(r.hash, r.vector)),
  };
  let embedded = 0;
  const embed = async (vs: string[]) => { embedded += vs.length; return vs.map((v) => [v.length, 1]); };
  await new CatalogIndex(embed, store, "m").search(outer, "kurtka");
  assert.equal(embedded, outer.length + 1); // katalog + so'rov
  embedded = 0;
  await new CatalogIndex(embed, store, "m").search(outer, "kurtka");
  assert.equal(embedded, 1); // faqat so'rov
  embedded = 0;
  const changed = outer.map((i, k) => (k === 0 ? { ...i, price: 1, description: l4("yangi", "", "", "") } : i));
  await new CatalogIndex(embed, store, "m").search(changed, "kurtka");
  assert.equal(embedded, 2); // o'zgargan bitta mahsulot + so'rov
});
