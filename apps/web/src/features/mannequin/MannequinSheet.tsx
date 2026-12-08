"use client";
import { useState } from "react";
import type { Locale, Messages } from "@enzo/core/i18n";
import { cart } from "@/features/cart/store";
import { slotOf } from "@/features/looks/slots";
import type { ShopItem } from "@/features/shop/data";
import { DEFAULTS, RANGE, fitOf, readBody, recommend, saveBody, type Age, type Body, type Gender } from "./body";
import { Mannequin, type Wear } from "./Mannequin";

type T = Messages["mannequin"];
const AGES: Age[] = ["kid", "teen", "adult"];
const GENDERS: Gender[] = ["f", "m"];
const DIMS = ["h", "c", "w", "p"] as const;

function Form({ init, t, onDone }: { init: Body; t: T; onDone: (b: Body) => void }) {
  const [b, setB] = useState(init);
  const pick = (g: Gender, a: Age) => setB({ g, a, ...DEFAULTS[g][a] });
  const dims = t.dims.split("|"), gs = t.g.split("|"), as = t.a.split("|");
  const seg = "rounded-full border px-4 py-1.5 text-xs transition";
  return (
    <div className="grid gap-5">
      <p className="text-sm text-ink-soft">{t.lead}</p>
      <div className="flex flex-wrap items-center gap-2">
        <span className="eyebrow w-16">{t.gender}</span>
        {GENDERS.map((g, i) => <button key={g} type="button" onClick={() => pick(g, b.a)} className={`${seg} ${b.g === g ? "border-sage bg-sage text-white" : "border-sand"}`}>{gs[i]}</button>)}
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <span className="eyebrow w-16">{t.age}</span>
        {AGES.map((a, i) => <button key={a} type="button" onClick={() => pick(b.g, a)} className={`${seg} ${b.a === a ? "border-sage bg-sage text-white" : "border-sand"}`}>{as[i]}</button>)}
      </div>
      {DIMS.map((k, i) => (
        <label key={k} className="grid gap-1.5 text-xs">
          <span className="flex justify-between"><span className="eyebrow">{dims[i]}</span><span className="tabular-nums">{b[k]} {t.cm}</span></span>
          <input type="range" min={RANGE[k][0]} max={RANGE[k][1]} value={b[k]} onChange={(e) => setB({ ...b, [k]: Number(e.target.value) })} className="accent-sage" />
        </label>
      ))}
      <button type="button" onClick={() => { saveBody(b); onDone(b); }} className="rounded-full bg-sage px-6 py-3 text-sm text-white hover:bg-sage-dark">{t.create}</button>
    </div>
  );
}

/** Obrazni manekenda ko'rish: parametrlar (birinchi marta) → maneken + o'lcham tanlash → savat */
export function MannequinSheet({ items, t, locale, money, onClose }: { items: ShopItem[]; t: T; locale: Locale; money: (n: number) => string; onClose: () => void }) {
  const [body, setBody] = useState<Body | null>(readBody);
  const [edit, setEdit] = useState(!body);
  const rec = body ? recommend(body) : "M";
  const inStock = (i: ShopItem) => i.variants.filter((v) => v.stock > 0);
  const firstSize = (i: ShopItem) => (inStock(i).find((v) => v.size === rec) ?? inStock(i)[0])?.id ?? null;
  const [sel, setSel] = useState<Record<string, string | null>>(() => Object.fromEntries(items.map((i) => [i.slug, firstSize(i)])));
  const [added, setAdded] = useState(false);
  const fits = t.fits.split("|");
  const sizeOf = (i: ShopItem) => i.variants.find((v) => v.id === sel[i.slug])?.size ?? null;
  const wear: Wear[] = items.filter((i) => i.cutout).map((i) => ({ slug: i.slug, slot: slotOf(i.cat), src: i.cutout!, title: i.title, fit: slotOf(i.cat) === "acc" ? 0 : fitOf(sizeOf(i), rec) }));
  const total = items.reduce((s, i) => s + i.price, 0);

  function addAll() {
    for (const i of items) {
      const v = i.variants.find((x) => x.id === sel[i.slug]);
      if (v) cart.add({ variantId: v.id, slug: i.slug, title: i.title, size: v.size, price: i.price, image: i.image });
    }
    setAdded(true);
  }

  return (
    <div className="fixed inset-0 z-[60] grid place-items-end md:place-items-center" role="dialog" aria-modal aria-label={t.title} lang={locale}>
      <button type="button" className="absolute inset-0 bg-ink/40" onClick={onClose} aria-label={t.close} />
      <div className="relative max-h-[92svh] w-full overflow-y-auto rounded-t-3xl bg-ivory p-5 md:max-w-4xl md:rounded-3xl md:p-8" data-lenis-prevent>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-display text-2xl">{t.title}</h2>
          <div className="flex gap-2">
            {body && !edit && <button type="button" onClick={() => setEdit(true)} className="rounded-full border border-sand px-4 py-1.5 text-xs">{t.edit}</button>}
            <button type="button" onClick={onClose} className="rounded-full px-3 py-1.5 text-xs text-ink-soft hover:bg-mist/60">{t.close}</button>
          </div>
        </div>
        {edit || !body ? (
          <Form init={body ?? { g: "f", a: "adult", ...DEFAULTS.f.adult }} t={t} onDone={(b) => { setBody(b); setEdit(false); }} />
        ) : (
          <div className="grid gap-6 md:grid-cols-[1fr_1.1fr]">
            <div className="rounded-3xl bg-surface p-4">
              <Mannequin body={body} wear={wear} className="mx-auto h-[56svh] w-full md:h-[60svh]" />
              <p className="mt-2 text-center text-[11px] text-ink-soft">{t.note}</p>
            </div>
            <div className="flex flex-col gap-3">
              <p className="rounded-full bg-sage/15 px-4 py-2 text-sm text-sage-dark">{t.rec.replace("{s}", rec)}</p>
              {items.map((i) => {
                const f = fitOf(sizeOf(i), rec), sized = i.variants.some((v) => v.size);
                return (
                  <div key={i.slug} className="flex items-center gap-3 rounded-2xl bg-surface p-3">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={i.cutout ?? i.image} alt="" className="size-14 object-contain" />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm">{i.title}</p>
                      <p className="text-xs text-ink-soft">{money(i.price)}</p>
                    </div>
                    {sized && (
                      <>
                        <span className={`rounded-full px-2.5 py-1 text-[11px] ${f === 0 ? "bg-sage/15 text-sage-dark" : "bg-sand/30 text-ink"}`}>{fits[f + 1]}</span>
                        <select aria-label={t.size} value={sel[i.slug] ?? ""} onChange={(e) => { setSel({ ...sel, [i.slug]: e.target.value }); setAdded(false); }}
                          className="rounded-full border border-sand bg-white px-3 py-1.5 text-xs">
                          {i.variants.map((v) => <option key={v.id} value={v.id} disabled={v.stock <= 0}>{v.size}{v.stock <= 0 ? ` · ${t.out}` : ""}</option>)}
                        </select>
                      </>
                    )}
                  </div>
                );
              })}
              <button type="button" onClick={addAll} className="mt-2 rounded-full bg-sage px-6 py-3 text-sm text-white hover:bg-sage-dark">
                {added ? `✓ ${t.added}` : `${t.add} · ${money(total)}`}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
