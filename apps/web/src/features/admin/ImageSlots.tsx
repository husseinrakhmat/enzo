"use client";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { createClient } from "@/lib/supabase/client";
import { removeImage, saveImage } from "./actions";
import type { Progress } from "./cutout";
import type { AdminT } from "./t";

export type Slot = "front" | "back" | "cutout" | "on_model";
const SLOTS: Slot[] = ["front", "back", "cutout", "on_model"];
const MIN: Record<Slot, number> = { front: 800, back: 800, cutout: 400, on_model: 800 };
const MAX_W = 1200;
const newPath = (product: string, slot: Slot) => `${product}/${slot}-${Date.now()}.webp`;

type Img = { role: string; url: string; width: number | null; height: number | null };

/** Rasmni tekshiradi va webp'ga o'giradi. Xato bo'lsa — xabar kaliti. */
async function prepare(file: File, slot: Slot, front: Img | undefined): Promise<{ blob: Blob; w: number; h: number } | { err: keyof AdminT["img"]["err"] }> {
  if (!file.type.startsWith("image/")) return { err: "type" };
  const bmp = await createImageBitmap(file);
  const { width: w0, height: h0 } = bmp;
  if (Math.min(w0, h0) < MIN[slot]) return { err: "small" };
  if (slot !== "cutout" && h0 <= w0) return { err: "portrait" };
  if (slot === "back") {
    if (!front?.width || !front.height) return { err: "front" };
    if (Math.abs(w0 / h0 - front.width / front.height) > 0.03) return { err: "match" };
  }
  const k = Math.min(1, MAX_W / w0), w = Math.round(w0 * k), h = Math.round(h0 * k);
  const c = document.createElement("canvas");
  c.width = w; c.height = h;
  const ctx = c.getContext("2d", { willReadFrequently: slot === "cutout" })!;
  ctx.drawImage(bmp, 0, 0, w, h);
  bmp.close();
  if (slot === "cutout") {
    // Fonsiz bo'lishi uchun chetlarning ko'pi shaffof bo'lishi kerak
    const pts = [[0, 0], [w - 1, 0], [0, h - 1], [w - 1, h - 1], [w >> 1, 0], [0, h >> 1], [w - 1, h >> 1], [w >> 1, h - 1]];
    const clear = pts.filter(([x, y]) => ctx.getImageData(x, y, 1, 1).data[3] < 16).length;
    if (clear < 6) return { err: "alpha" };
  }
  const blob = await new Promise<Blob | null>((r) => c.toBlob(r, "image/webp", 0.86));
  return blob ? { blob, w, h } : { err: "type" };
}

export function ImageSlots({ product, images, t }: { product: string; images: Img[]; t: AdminT }) {
  const router = useRouter();
  const [busy, setBusy] = useState<Slot | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const [auto, setAuto] = useState<string | null>(null);
  const [draft, setDraft] = useState<{ blob: Blob; w: number; h: number; url: string } | null>(null);
  const [, start] = useTransition();
  const by = (s: Slot) => images.find((i) => i.role === s);
  const has = (s: Slot) => !!by(s);

  async function store(slot: Slot, blob: Blob, w: number, h: number) {
    const path = newPath(product, slot);
    const { error } = await createClient().storage.from("products").upload(path, blob, { contentType: "image/webp" });
    if (error) throw error;
    await saveImage({ product, role: slot, path, width: w, height: h });
    start(() => router.refresh());
  }
  async function upload(slot: Slot, file: File) {
    setErr(null);
    const r = await prepare(file, slot, by("front")).catch(() => ({ err: "type" as const }));
    // Fonli rasm — fonini avtomatik olib tashlaymiz
    if ("err" in r && r.err === "alpha") return cutout(file);
    setBusy(slot);
    try {
      if ("err" in r) { setErr(t.img.err[r.err].replace("{n}", String(MIN[slot]))); return; }
      await store(slot, r.blob, r.w, r.h);
    } catch { setErr(t.img.err.save); } finally { setBusy(null); }
  }
  async function cutout(src: Blob | string) {
    setErr(null); setBusy("cutout"); setAuto(t.img.auto.run);
    try {
      const blob = typeof src === "string" ? await fetch(src).then((r) => r.blob()) : src;
      const { removeBg } = await import("./cutout");
      const r = await removeBg(blob, (p: Progress) => setAuto(p.stage === "model" ? t.img.auto.model.replace("{n}", String(p.pct)) : t.img.auto.run));
      setDraft({ ...r, url: URL.createObjectURL(r.blob) });
    } catch { setErr(t.img.err.auto); } finally { setBusy(null); setAuto(null); }
  }
  function drop() { if (draft) URL.revokeObjectURL(draft.url); setDraft(null); }
  async function accept() {
    if (!draft) return;
    setErr(null); setBusy("cutout");
    try { await store("cutout", draft.blob, draft.w, draft.h); drop(); }
    catch { setErr(t.img.err.save); } finally { setBusy(null); }
  }
  async function remove(slot: Slot) {
    setErr(null); setBusy(slot);
    try { await removeImage({ product, role: slot }); start(() => router.refresh()); }
    catch { setErr(t.img.err.save); } finally { setBusy(null); }
  }

  const sections: [string, boolean][] = [
    [t.img.sec.catalog, has("front")],
    [t.img.sec.latest, has("front") && has("back")],
    [t.img.sec.lookbook, has("on_model")],
    [t.img.sec.showroom, has("cutout")],
  ];
  return (
    <div className="mt-4 border-t border-line pt-4">
      <div className="mb-3 flex flex-wrap items-center gap-2 text-xs">
        <span className="eyebrow mr-2">{t.img.title}</span>
        {sections.map(([l, ok]) => (
          <span key={l} className={ok ? "rounded-full bg-sage/15 px-3 py-1 text-sage-dark" : "rounded-full bg-mist/60 px-3 py-1 text-ink-soft line-through decoration-ink-soft/40"}>{ok ? "✓" : "✕"} {l}</span>
        ))}
      </div>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {SLOTS.map((s) => {
          const img = by(s);
          const preview = s === "cutout" && draft ? draft.url : img?.url;
          return (
            <div key={s} className="flex flex-col gap-2">
              <div className={`relative grid aspect-[3/4] place-items-center overflow-hidden rounded-2xl ${preview ? "bg-mist/40" : "border border-dashed border-sand"} ${s === "cutout" ? "bg-[repeating-conic-gradient(#eee_0_25%,#fff_0_50%)] bg-[length:16px_16px]" : ""}`}>
                {preview ? <img src={preview} alt="" className="size-full object-contain" /> : <span className="px-3 text-center text-xs text-ink-soft">{t.img.hint[s]}</span>}
                {busy === s && <span className="absolute inset-0 grid place-items-center bg-white/70 px-3 text-center text-xs">{(s === "cutout" && auto) || t.img.busy}</span>}
              </div>
              <div className="flex items-center justify-between gap-1 text-xs">
                <span><b className="font-medium">{t.img.role[s]}</b> <span className={s === "front" ? "text-sage-dark" : "text-ink-soft"}>· {s === "front" ? t.img.req : t.img.opt}</span></span>
              </div>
              {s === "cutout" && draft ? (
                <div className="flex gap-1">
                  <button type="button" disabled={!!busy} onClick={() => void accept()} className="flex-1 rounded-full bg-sage px-3 py-1.5 text-xs text-white hover:bg-sage-dark">{t.img.auto.accept}</button>
                  <button type="button" disabled={!!busy} onClick={drop} className="rounded-full px-3 py-1.5 text-xs text-ink-soft hover:bg-mist/60">{t.img.auto.cancel}</button>
                </div>
              ) : (
                <div className="flex flex-wrap gap-1">
                  <label className="flex-1 cursor-pointer rounded-full border border-sand bg-surface px-3 py-1.5 text-center text-xs transition hover:bg-white">
                    {img ? t.img.replace : t.img.pick}
                    <input type="file" accept="image/*" className="sr-only" disabled={!!busy}
                      onChange={(e) => { const f = e.target.files?.[0]; e.target.value = ""; if (f) void upload(s, f); }} />
                  </label>
                  {s === "cutout" && by("front") && <button type="button" disabled={!!busy} onClick={() => void cutout(by("front")!.url)} className="rounded-full border border-sage/40 px-3 py-1.5 text-xs text-sage-dark hover:bg-sage/10">{t.img.auto.btn}</button>}
                  {img && s !== "front" && <button type="button" disabled={!!busy} onClick={() => void remove(s)} className="rounded-full px-3 py-1.5 text-xs text-ink-soft hover:bg-mist/60">{t.img.remove}</button>}
                </div>
              )}
            </div>
          );
        })}
      </div>
      {err && <p className="mt-3 text-sm text-red-700">{err}</p>}
    </div>
  );
}
