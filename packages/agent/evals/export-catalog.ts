// Eval uchun katalog nusxasi: ommaviy (anon) kalit bilan faqat faol mahsulotlar o'qiladi.
// Ishlatish: SUPABASE_URL=... SUPABASE_KEY=sb_publishable_... npm run eval:catalog
import { writeFileSync } from "node:fs";
import { locales, type Locale } from "@enzo/core/i18n";
import type { AgentItem, Category } from "../src/types";
import { showcaseSeed } from "../../../apps/web/src/features/showcase/seed";

const url = process.env.SUPABASE_URL, key = process.env.SUPABASE_KEY;
if (!url || !key) throw new Error("SUPABASE_URL va SUPABASE_KEY kerak");

type Row = {
  slug: string; title: string; description: string | null; gender: string; base_price: number; compare_at_price: number | null;
  attributes: Record<string, unknown> | null; category: { slug: string } | null;
  tr: { locale: Locale; title: string; description: string | null }[];
  images: { role: string; url: string }[];
  variants: { id: string; size: string | null; stock: number }[];
};

// Sayt bilan bir xil (apps/web/src/features/shop/repository.ts → toCat)
function toCat(slug = ""): Category {
  if (/outerwear/.test(slug)) return "outer";
  if (/pants|jeans|trouser|skirt/.test(slug)) return "bottoms";
  if (/accessor|jewel|scar|cap|shoe|bag|belt|watch|eyewear|glove/.test(slug)) return "acc";
  if (/shirt|blouse|dress|tshirt/.test(slug)) return "shirts";
  return "knit";
}
const l4 = (pick: (l: Locale) => string) => Object.fromEntries(locales.map((l) => [l, pick(l)])) as AgentItem["title"];
const attr = (v: unknown, l: Locale) => (typeof v === "string" ? v : v && typeof v === "object" ? String((v as Record<string, unknown>)[l] ?? (v as Record<string, unknown>).uz ?? "") : "");

const select = "slug,title,description,gender,base_price,compare_at_price,attributes,category:categories(slug),tr:product_translations(locale,title,description),images:product_images(role,url),variants:product_variants(id,size,stock)";
const res = await fetch(`${url}/rest/v1/products?status=eq.active&select=${select}`, { headers: { apikey: key, authorization: `Bearer ${key}` } });
if (!res.ok) throw new Error(`${res.status} ${await res.text()}`);
const rows = (await res.json()) as Row[];

// Sayt (getShop) ko'rsatadigan mahsulotlar: vitrina buyumlari yoki asosiy ("front") rasmi borlari.
// Rasmsiz mahsulot do'konda ko'rinmaydi, shuning uchun agent ham uni sota olmaydi.
const seed = new Set<string>(showcaseSeed.map((s) => s.slug));
const visible = rows.filter((r) => seed.has(r.slug) || r.images.some((i) => i.role === "front"));

const items: AgentItem[] = visible.map((r) => {
  const tr = (l: Locale) => r.tr.find((t) => t.locale === l);
  return {
    slug: r.slug,
    title: l4((l) => tr(l)?.title ?? r.title),
    description: l4((l) => tr(l)?.description ?? r.description ?? ""),
    material: l4((l) => attr(r.attributes?.material, l)),
    color: l4((l) => attr(r.attributes?.color, l)),
    category: toCat(r.category?.slug),
    gender: r.gender === "men" || r.gender === "women" || r.gender === "kids" ? r.gender : null,
    price: r.base_price,
    compare: r.compare_at_price,
    image: r.images.find((i) => i.role === "front")?.url ?? "",
    variants: r.variants,
  };
});
writeFileSync(new URL("./catalog.json", import.meta.url), JSON.stringify(items, null, 1));
console.log(`${items.length} ta mahsulot saqlandi (${rows.length - visible.length} tasi saytda ko'rinmaydi — asosiy rasm yo'q)`);
