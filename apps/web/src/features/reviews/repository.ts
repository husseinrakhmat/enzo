import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { hasSupabase } from "@/lib/supabase/env";
import { createPublicClient } from "@/lib/supabase/public";

export type RealReview = { id: string; name: string; stars: number; title: string; text: string; photos: string[]; size: string | null; fit: number | null; verified: boolean; date: string };

/** Mijozlar yozgan sharhlar (yashirilganlari ko'rinmaydi). Yangi sharh qo'shilsa "reviews" tegi yangilanadi */
export async function getReviews(slug: string): Promise<RealReview[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("reviews", `reviews:${slug}`);
  if (!hasSupabase) return [];
  const { data } = await createPublicClient().from("reviews")
    .select("id, author, rating, title, body, photos, size, fit, verified, created_at, products!inner(slug)")
    .eq("products.slug", slug).eq("hidden", false).order("created_at", { ascending: false }).limit(100);
  return (data ?? []).map((r) => ({
    id: r.id, name: r.author ?? "ENZO", stars: r.rating, title: r.title ?? "", text: r.body ?? "", photos: r.photos ?? [],
    size: r.size, fit: r.fit, verified: r.verified, date: r.created_at,
  }));
}
