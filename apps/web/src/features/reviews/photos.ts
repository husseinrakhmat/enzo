"use client";
import { createClient } from "@/lib/supabase/client";

const MAX = 5 * 1024 * 1024;

/** Brauzerda siqish: uzun tomoni 1600px, webp. Telefon suratlari 5–10 MB → ~300 KB */
export async function compress(file: File, side = 1600): Promise<Blob> {
  const bmp = await createImageBitmap(file);
  const k = Math.min(1, side / Math.max(bmp.width, bmp.height));
  const c = document.createElement("canvas");
  c.width = Math.round(bmp.width * k); c.height = Math.round(bmp.height * k);
  c.getContext("2d")!.drawImage(bmp, 0, 0, c.width, c.height);
  bmp.close();
  const blob = await new Promise<Blob | null>((r) => c.toBlob(r, "image/webp", 0.85));
  if (!blob || blob.size > MAX) throw new Error("big");
  return blob;
}

/** Foydalanuvchining o'z papkasiga yuklaydi: bucket/uid/uuid.webp. Ochiq bucket'da URL, yopiqda yo'l qaytadi */
export async function uploadPhotos(bucket: "reviews" | "returns", files: Blob[]): Promise<string[]> {
  const sb = createClient();
  const { data } = await sb.auth.getSession();
  const uid = data.session?.user.id;
  if (!uid) throw new Error("auth");
  return Promise.all(files.map(async (b) => {
    const path = `${uid}/${crypto.randomUUID()}.webp`;
    const { error } = await sb.storage.from(bucket).upload(path, b, { contentType: "image/webp", cacheControl: "31536000" });
    if (error) throw error;
    return bucket === "reviews" ? sb.storage.from(bucket).getPublicUrl(path).data.publicUrl : path;
  }));
}

export type Pick = { url: string; blob: Blob };
/** Fayllarni tanlash → siqish → oldindan ko'rish uchun URL */
export async function pickPhotos(list: FileList | null, room: number): Promise<Pick[]> {
  const files = [...(list ?? [])].filter((f) => f.type.startsWith("image/")).slice(0, room);
  return Promise.all(files.map(async (f) => { const blob = await compress(f); return { blob, url: URL.createObjectURL(blob) }; }));
}
