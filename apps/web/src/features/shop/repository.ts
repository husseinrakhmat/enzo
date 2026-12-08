import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import type { Locale } from "@enzo/core/i18n";
import { hasSupabase } from "@/lib/supabase/env";
import { createPublicClient } from "@/lib/supabase/public";
import { buildShop, type Age, type Cat, type ShopItem } from "./data";

const order = ["XS", "S", "M", "L", "XL", "XXL"];
const NEW_DAYS = 30;

type Role = "front" | "back" | "cutout" | "on_model" | "gallery";
type Row = {
  slug: string; title: string; description: string | null; base_price: number; compare_at_price: number | null;
  gender: string; age_group: string | null; tags: string[] | null; attributes: Record<string, unknown> | null; created_at: string;
  category: { slug: string } | null;
  variants: { id: string; sku: string; size: string | null; stock: number }[];
  images: { role: Role; url: string }[];
  tr: { locale: string; title: string; description: string | null }[];
};

// Kategoriya slug'i → do'kon bo'limi (men-pants → bottoms, jewelry → acc ...)
function toCat(slug = ""): Cat {
  if (/outerwear/.test(slug)) return "outer";
  if (/pants|jeans|trouser|skirt/.test(slug)) return "bottoms";
  if (/accessor|jewel|scar|cap|shoe|bag|belt|watch|eyewear|glove/.test(slug)) return "acc";
  if (/shirt|blouse|dress|tshirt/.test(slug)) return "shirts";
  return "knit";
}
const pick = (r: Row, role: Role) => r.images.find((i) => i.role === role)?.url ?? null;
const uploaded = (u: string | null) => (u && /^https?:\/\//.test(u) ? u : null); // Storage'ga yuklangan (montaj qilinganlar emas)
const sortSizes = (v: Row["variants"]) => [...v].sort((a, b) => order.indexOf(a.size ?? "") - order.indexOf(b.size ?? ""))
  .map(({ id, size, stock }) => ({ id, size, stock }));

/** Admin'da qo'shilgan mahsulot: rasm rollari bo'yicha ShopItem. Oldi rasmi yo'q bo'lsa ko'rsatilmaydi. */
function fromDb(r: Row, locale: Locale, now: number): ShopItem | null {
  const front = pick(r, "front");
  if (!front) return null;
  const cat = toCat(r.category?.slug);
  const tr = r.tr.find((x) => x.locale === locale);
  const a = r.attributes ?? {};
  // Atribut oddiy matn yoki tillar bo'yicha obyekt bo'lishi mumkin ({ uz, ru, en, "uz-Cyrl" })
  const txt = (v: unknown) => (typeof v === "string" ? v : v && typeof v === "object" ? String((v as Record<string, unknown>)[locale] ?? (v as Record<string, unknown>).uz ?? "") : "");
  const age = (r.tags?.includes("senior") ? "senior" : txt(a.age) || r.age_group || undefined) as Age | undefined;
  return {
    slug: r.slug, title: tr?.title ?? r.title, description: tr?.description ?? r.description ?? "",
    material: txt(a.material), color: txt(a.color), hex: txt(a.hex) || "#ccc", age,
    cat, gender: r.gender === "men" || r.gender === "women" || r.gender === "kids" ? r.gender : null,
    badge: now - Date.parse(r.created_at) < NEW_DAYS * 864e5 ? "new" : null,
    price: r.base_price, compare: r.compare_at_price,
    image: cat === "acc" ? pick(r, "cutout") ?? front : front,
    back: pick(r, "back"), body: pick(r, "on_model"), cutout: pick(r, "cutout"),
    variants: sortSizes(r.variants), rating: 0, reviews: 0, sku: r.variants[0]?.sku ?? r.slug,
  };
}

// Do'kon: montaj qilingan buyumlar (data.ts) + admin'da qo'shilganlar. Narx, qoldiq va yuklangan rasmlar — Supabase.
export async function getShop(locale: Locale): Promise<ShopItem[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("products");
  const items = buildShop(locale);
  if (!hasSupabase) return items;
  const { data, error } = await createPublicClient()
    .from("products")
    .select("slug, title, description, base_price, compare_at_price, gender, age_group, tags, attributes, created_at, category:categories(slug), variants:product_variants(id, sku, size, stock), images:product_images(role, url), tr:product_translations(locale, title, description)")
    .eq("status", "active")
    .order("created_at", { ascending: false });
  if (error) throw error;
  const rows = data as unknown as Row[];
  const by = new Map(rows.map((p) => [p.slug, p]));
  const known = new Set(items.map((i) => i.slug));
  const now = Date.now();
  const added = rows.filter((r) => !known.has(r.slug)).map((r) => fromDb(r, locale, now)).filter((x): x is ShopItem => !!x);
  const merged = items.map((i) => {
    const p = by.get(i.slug);
    if (!p) return i;
    const variants = sortSizes(p.variants);
    const front = uploaded(pick(p, i.cat === "acc" ? "cutout" : "front")) ?? uploaded(pick(p, "front"));
    return {
      ...i, price: p.base_price, compare: p.compare_at_price, variants: variants.length ? variants : i.variants,
      image: front ?? i.image, back: uploaded(pick(p, "back")) ?? i.back, body: uploaded(pick(p, "on_model")) ?? i.body,
      cutout: uploaded(pick(p, "cutout")) ?? i.cutout,
    };
  });
  return [...added, ...merged];
}
