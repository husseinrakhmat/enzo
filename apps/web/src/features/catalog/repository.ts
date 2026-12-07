import "server-only";
import { hasSupabase } from "@/lib/supabase/env";
import { cacheLife, cacheTag } from "next/cache";
import { createPublicClient } from "@/lib/supabase/public";
import { seedProducts } from "./seed";
import type { Product } from "./types";

// Yagona kirish nuqtasi: manba (Supabase/demo) almashsa, UI o'zgarmaydi.
export async function listProducts(): Promise<Product[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("products"); // admin o'zgartirganda revalidateTag("products")
  if (!hasSupabase) return seedProducts;
  const supabase = createPublicClient();
  const { data, error } = await supabase
    .from("products")
    .select("id, title, base_price, tags, category:categories(slug), images:product_images(url, sort)")
    .eq("status", "active")
    .order("created_at", { ascending: false })
    .limit(48);
  if (error) throw error;
  if (!data.length) return seedProducts; // baza bo'sh bo'lsa demo
  return data.map((p) => ({
    id: p.id,
    name: p.title,
    price: p.base_price,
    category: (p.category as unknown as { slug: string } | null)?.slug as Product["category"],
    tags: p.tags,
    image: [...p.images].sort((a, b) => a.sort - b.sort)[0]?.url ?? "",
  }));
}
