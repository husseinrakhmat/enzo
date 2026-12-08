"use server";
import { revalidatePath, updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { requireAdmin } from "./guard";

const id = z.string().uuid();
const money = z.coerce.number().int().min(0).max(1e10);
const optMoney = z.preprocess((v) => (v === "" || v == null ? null : v), money.nullable());
const fail = (e: { message: string } | null) => { if (e) throw new Error(e.message); };
const done = (shop = false) => { if (shop) updateTag("products"); revalidatePath("/[lang]/admin", "layout"); };

export async function setOrderStatus(f: FormData) {
  const db = await requireAdmin();
  const status = z.enum(["pending", "paid", "shipped", "delivered", "cancelled", "refunded"]).parse(f.get("status"));
  fail((await db.from("orders").update({ status }).eq("id", id.parse(f.get("id")))).error);
  done(status === "cancelled");
}

export async function assignCourier(f: FormData) {
  const db = await requireAdmin();
  const courier = f.get("courier") ? id.parse(f.get("courier")) : null;
  const order = id.parse(f.get("id"));
  // upsert order_id ni ham yangilaydi — bunga ruxsat yo'q; avval yangilaymiz, qator bo'lmasa qo'shamiz
  const { data, error } = await db.from("deliveries").update({ courier_id: courier }).eq("order_id", order).select("id");
  fail(error);
  if (!data?.length && courier) fail((await db.from("deliveries").insert({ order_id: order, courier_id: courier })).error);
  done();
}

export async function updateProduct(f: FormData) {
  const db = await requireAdmin();
  const row = {
    base_price: money.parse(f.get("price")),
    compare_at_price: optMoney.parse(f.get("compare")),
    status: z.enum(["draft", "active", "archived"]).parse(f.get("status")),
  };
  const { error } = await db.from("products").update(row).eq("id", id.parse(f.get("id")));
  if (error?.message.includes("front_image_required")) redirect(`${z.string().startsWith("/").parse(f.get("back"))}?err=front`);
  fail(error);
  done(true);
}

export async function createProduct(f: FormData) {
  const db = await requireAdmin();
  const row = {
    title: z.string().trim().min(2).max(160).parse(f.get("title")),
    slug: z.string().trim().toLowerCase().regex(/^[a-z0-9-]{2,80}$/).parse(f.get("slug")),
    base_price: money.parse(f.get("price")),
    gender: z.enum(["men", "women", "unisex", "kids"]).parse(f.get("gender")),
    category_id: f.get("category") ? id.parse(f.get("category")) : null,
  };
  fail((await db.from("products").insert(row)).error);
  done(true);
}

export async function setStock(f: FormData) {
  const db = await requireAdmin();
  fail((await db.from("product_variants").update({ stock: z.coerce.number().int().min(0).max(1e6).parse(f.get("stock")) }).eq("id", id.parse(f.get("id")))).error);
  done(true);
}

export async function addVariant(f: FormData) {
  const db = await requireAdmin();
  const s = z.string().trim().max(40);
  const row = {
    product_id: id.parse(f.get("product")),
    sku: z.string().trim().min(2).max(60).parse(f.get("sku")),
    size: s.parse(f.get("size")) || null,
    color: s.parse(f.get("color")) || null,
    stock: z.coerce.number().int().min(0).max(1e6).parse(f.get("stock")),
  };
  fail((await db.from("product_variants").insert(row)).error);
  done(true);
}

export async function createPromotion(f: FormData) {
  const db = await requireAdmin();
  const kind = z.enum(["percent", "fixed"]).parse(f.get("kind"));
  const value = z.coerce.number().int().min(1).max(kind === "percent" ? 100 : 1e10).parse(f.get("value"));
  const ends = z.string().parse(f.get("ends") ?? "");
  const limit = z.string().parse(f.get("limit") ?? "");
  const row = {
    title: z.string().trim().min(2).max(120).parse(f.get("title")),
    code: z.string().trim().toUpperCase().max(40).parse(f.get("code") ?? "") || null,
    kind, value,
    min_order: money.parse(f.get("min") || 0),
    ends_at: ends ? new Date(ends).toISOString() : null,
    usage_limit: limit ? z.coerce.number().int().min(1).parse(limit) : null,
  };
  fail((await db.from("promotions").insert(row)).error);
  done(true);
}

export async function togglePromotion(f: FormData) {
  const db = await requireAdmin();
  fail((await db.from("promotions").update({ active: f.get("active") === "1" }).eq("id", id.parse(f.get("id")))).error);
  done(true);
}

export async function addCourier(f: FormData) {
  const db = await requireAdmin();
  const phone = z.string().trim().min(7).max(20).parse(f.get("phone"));
  const { data: p } = await db.from("profiles").select("id, full_name, phone").eq("phone", phone).maybeSingle();
  if (!p) redirect(`${z.string().startsWith("/").parse(f.get("back"))}?err=phone`);
  fail((await db.from("couriers").upsert({ id: p.id, full_name: p.full_name || phone, phone, active: true })).error);
  done();
}

export async function toggleCourier(f: FormData) {
  const db = await requireAdmin();
  fail((await db.from("couriers").update({ active: f.get("active") === "1" }).eq("id", id.parse(f.get("id")))).error);
  done();
}

const BUCKET = "products";
const role = z.enum(["front", "back", "cutout", "on_model"]);
const storagePath = (url: string) => url.split(`/object/public/${BUCKET}/`)[1] ?? null;

/** Brauzer Storage'ga yuklagan rasmni rol bo'yicha bog'laydi (bor bo'lsa almashtiradi, eski fayl o'chiriladi). */
export async function saveImage(input: { product: string; role: string; path: string; width: number; height: number }) {
  const db = await requireAdmin();
  const product = id.parse(input.product), r = role.parse(input.role);
  const path = z.string().regex(new RegExp(`^${product}/[a-z_]+-\\d+\\.webp$`)).parse(input.path);
  const size = z.number().int().min(1).max(10000);
  const url = db.storage.from(BUCKET).getPublicUrl(path).data.publicUrl;
  const row = { url, width: size.parse(input.width), height: size.parse(input.height) };
  const { data: old } = await db.from("product_images").select("id, url").eq("product_id", product).eq("role", r).maybeSingle();
  fail(old
    ? (await db.from("product_images").update(row).eq("id", old.id)).error
    : (await db.from("product_images").insert({ ...row, product_id: product, role: r, sort: ["front", "back", "cutout", "on_model"].indexOf(r) })).error);
  const oldPath = old && storagePath(old.url);
  if (oldPath) await db.storage.from(BUCKET).remove([oldPath]);
  done(true);
}

export async function removeImage(input: { product: string; role: string }) {
  const db = await requireAdmin();
  const { data: old } = await db.from("product_images").select("id, url").eq("product_id", id.parse(input.product)).eq("role", role.parse(input.role)).maybeSingle();
  if (!old) return;
  fail((await db.from("product_images").delete().eq("id", old.id)).error);
  const p = storagePath(old.url);
  if (p) await db.storage.from(BUCKET).remove([p]);
  done(true);
}
