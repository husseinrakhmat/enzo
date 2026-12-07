import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import type { Locale } from "@enzo/core/i18n";
import { hasSupabase } from "@/lib/supabase/env";
import { createPublicClient } from "@/lib/supabase/public";
import { seedCards, seedProducts } from "./seed";
import type { Product, ProductCardData, ProductDetail, SearchFilters } from "./types";

export const PAGE_SIZE = 24;

// Katalog ommaviy: natijalar filtr kaliti bo'yicha keshlanadi (admin o'zgartirsa revalidateTag("products")).
export async function searchProducts(locale: Locale, f: SearchFilters): Promise<{ total: number; items: ProductCardData[] }> {
  "use cache";
  cacheLife("minutes");
  cacheTag("products");
  if (!hasSupabase) {
    const items = seedCards(locale).filter((p) => !f.q || p.title.toLowerCase().includes(f.q.toLowerCase()));
    return { total: items.length, items };
  }
  const { data, error } = await createPublicClient().rpc("search_products", {
    p_locale: locale,
    p_query: f.q ?? null,
    p_category: f.category ?? null,
    p_gender: f.gender ?? null,
    p_age: f.age ?? null,
    p_min: f.min ?? null,
    p_max: f.max ?? null,
    p_sort: f.sort ?? "new",
    p_limit: PAGE_SIZE,
    p_offset: ((f.page ?? 1) - 1) * PAGE_SIZE,
  });
  if (error) throw error;
  return data as { total: number; items: ProductCardData[] };
}

export async function getProduct(locale: Locale, slug: string): Promise<ProductDetail | null> {
  "use cache";
  cacheLife("minutes");
  cacheTag("products", `product:${slug}`);
  if (!hasSupabase) return null;
  const { data: p, error } = await createPublicClient()
    .from("products")
    .select("id, slug, title, description, base_price, compare_at_price, tags, category:categories(slug), images:product_images(url, sort), variants:product_variants(id, size, color, price, stock), tr:product_translations(locale, title, description)")
    .eq("slug", slug)
    .eq("status", "active")
    .maybeSingle();
  if (error) throw error;
  if (!p) return null;
  const tr = (p.tr as { locale: string; title: string; description: string | null }[]).find((t) => t.locale === locale);
  const images = (p.images as { url: string; sort: number }[]).sort((a, b) => a.sort - b.sort).map((i) => i.url);
  const sizeOrder = ["XS", "S", "M", "L", "XL", "XXL"];
  const rank = (s: string | null) => (s && sizeOrder.includes(s) ? sizeOrder.indexOf(s) : Number(s) || 99);
  return {
    id: p.id,
    slug: p.slug,
    title: tr?.title ?? p.title,
    description: tr?.description ?? p.description,
    price: p.base_price,
    compare_at_price: p.compare_at_price,
    image: images[0] ?? null,
    images,
    tags: p.tags,
    category: (p.category as unknown as { slug: string } | null)?.slug ?? null,
    variants: (p.variants as { id: string; size: string | null; color: string | null; price: number | null; stock: number }[])
      .map((v) => ({ ...v, price: v.price ?? p.base_price }))
      .sort((a, b) => rank(a.size) - rank(b.size)),
  };
}

export async function listCategories(locale: Locale): Promise<{ slug: string; name: string; parent: string | null }[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("categories");
  if (!hasSupabase) return [];
  const { data, error } = await createPublicClient()
    .from("categories")
    .select("slug, name, sort, parent:parent_id(slug), tr:category_translations(locale, name)")
    .order("sort");
  if (error) throw error;
  return data.map((c) => ({
    slug: c.slug,
    name: (c.tr as { locale: string; name: string }[]).find((t) => t.locale === locale)?.name ?? c.name,
    parent: (c.parent as unknown as { slug: string } | null)?.slug ?? null,
  }));
}

// AI stilist uchun katalogning ixcham ro'yxati
export async function listProducts(locale: Locale): Promise<Product[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("products");
  if (!hasSupabase) return seedProducts(locale);
  const { data, error } = await createPublicClient()
    .from("products")
    .select("id, slug, title, base_price, tags, images:product_images(url, sort), tr:product_translations(locale, title)")
    .eq("status", "active")
    .limit(200);
  if (error) throw error;
  return data.map((p) => ({
    id: p.id,
    slug: p.slug,
    name: (p.tr as { locale: string; title: string }[]).find((t) => t.locale === locale)?.title ?? p.title,
    price: p.base_price,
    tags: p.tags,
    image: [...(p.images as { url: string; sort: number }[])].sort((a, b) => a.sort - b.sort)[0]?.url ?? "",
  }));
}
