"use server";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { requireAdmin } from "@/features/admin/guard";
import { createClient } from "@/lib/supabase/server";

const Input = z.object({
  order: z.string().uuid(),
  items: z.array(z.object({ id: z.string().uuid(), qty: z.number().int().min(1).max(99) })).min(1).max(50),
  reason: z.enum(["size", "quality", "not_as_pictured", "changed_mind", "wrong_item", "other"]),
  comment: z.string().trim().max(1000),
  refund: z.enum(["original", "card", "cash"]),
  photos: z.array(z.string().max(200)).max(6),
});

/** Mijoz so'rovi. Summa va pozitsiyalar bazada buyurtmadagi haqiqiy narx bilan qayta hisoblanadi */
export async function createReturn(raw: z.input<typeof Input>): Promise<{ ok: true; id: string } | { ok: false; error: "auth" | "invalid" | "closed" | "failed" }> {
  const p = Input.safeParse(raw);
  if (!p.success) return { ok: false, error: "invalid" };
  const db = await createClient();
  const { data: claims } = await db.auth.getClaims();
  const uid = claims?.claims.sub;
  if (!uid) return { ok: false, error: "auth" };
  if (p.data.photos.some((x) => !x.startsWith(`${uid}/`))) return { ok: false, error: "invalid" };
  const { data, error } = await db.from("returns").insert({
    order_id: p.data.order, user_id: uid, items: p.data.items, reason: p.data.reason,
    comment: p.data.comment || null, refund_method: p.data.refund, photos: p.data.photos,
  }).select("id").single();
  if (error) return { ok: false, error: error.code === "42501" ? "closed" : "failed" };
  revalidatePath("/[lang]/returns", "page");
  return { ok: true, id: data.id };
}

const STATUS = z.enum(["requested", "approved", "in_transit", "received", "refunded", "rejected"]);
export async function setReturn(f: FormData) {
  const db = await requireAdmin();
  const note = String(f.get("note") ?? "").trim().slice(0, 500);
  const { error } = await db.from("returns").update({ status: STATUS.parse(f.get("status")), admin_note: note || null }).eq("id", z.string().uuid().parse(f.get("id")));
  if (error) throw new Error(error.message);
  revalidatePath("/[lang]/admin/returns", "page");
}
