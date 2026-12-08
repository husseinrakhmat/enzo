"use server";
import { updateTag } from "next/cache";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";

const Input = z.object({
  slug: z.string().min(1).max(200),
  rating: z.number().int().min(1).max(5),
  title: z.string().trim().max(120),
  body: z.string().trim().min(10).max(2000),
  size: z.string().max(8).nullable(),
  fit: z.number().int().min(-1).max(1).nullable(),
  photos: z.array(z.string().url()).max(4),
});

/** Sharh qo'shish yoki yangilash (har mahsulotga bitta). Rasmlar oldin brauzerdan Storage'ga yuklanadi */
export async function saveReview(raw: z.input<typeof Input>): Promise<{ ok: true } | { ok: false; error: "auth" | "invalid" | "failed" }> {
  const p = Input.safeParse(raw);
  if (!p.success) return { ok: false, error: "invalid" };
  const db = await createClient();
  const { data: claims } = await db.auth.getClaims();
  const uid = claims?.claims.sub;
  if (!uid) return { ok: false, error: "auth" };
  const base = `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/reviews/${uid}/`;
  if (p.data.photos.some((u) => !u.startsWith(base))) return { ok: false, error: "invalid" };
  const { data: prod } = await db.from("products").select("id").eq("slug", p.data.slug).maybeSingle();
  if (!prod) return { ok: false, error: "failed" };
  const { slug, ...rest } = p.data;
  const { error } = await db.from("reviews").upsert({ ...rest, product_id: prod.id, user_id: uid }, { onConflict: "product_id,user_id" });
  if (error) return { ok: false, error: "failed" };
  updateTag(`reviews:${slug}`);
  return { ok: true };
}
