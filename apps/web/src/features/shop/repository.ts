import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import type { Locale } from "@enzo/core/i18n";
import { hasSupabase } from "@/lib/supabase/env";
import { createPublicClient } from "@/lib/supabase/public";
import { buildShop, type ShopItem } from "./data";

const order = ["XS", "S", "M", "L", "XL", "XXL"];

// Do'kon buyumlari: matn/suratlar — data.ts; narx, chegirma va o'lcham qoldig'i — Supabase (ulangan bo'lsa)
export async function getShop(locale: Locale): Promise<ShopItem[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("products");
  const items = buildShop(locale);
  if (!hasSupabase) return items;
  const { data, error } = await createPublicClient()
    .from("products")
    .select("slug, base_price, compare_at_price, variants:product_variants(id, size, stock)")
    .in("slug", items.map((i) => i.slug))
    .eq("status", "active");
  if (error) throw error;
  const by = new Map(data.map((p) => [p.slug, p]));
  return items.map((i) => {
    const p = by.get(i.slug);
    if (!p) return i;
    const variants = (p.variants as { id: string; size: string | null; stock: number }[])
      .sort((a, b) => order.indexOf(a.size ?? "") - order.indexOf(b.size ?? ""));
    return { ...i, price: p.base_price, compare: p.compare_at_price, variants: variants.length ? variants : i.variants };
  });
}
