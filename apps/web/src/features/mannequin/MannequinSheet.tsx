"use client";
import { useRef, useState } from "react";
import type { Locale, Messages } from "@enzo/core/i18n";
import { cart } from "@/features/cart/store";
import { Letters, Seg, css, useCount, useExit } from "@/features/looks/fx";
import { slotOf } from "@/features/looks/slots";
import type { ShopItem } from "@/features/shop/data";
import { flyToCart, useWish, wish } from "@/features/shop/wish";
import { DEFAULTS, RANGE, fitOf, readBody, recommend, saveBody, type Age, type Body, type Gender } from "./body";
import { Mannequin, useTilt, type Wear } from "./Mannequin";

type T = Messages["mannequin"];
const AGES: Age[] = ["kid", "teen", "adult"];
const GENDERS: Gender[] = ["f", "m"];
const DIMS = ["h", "c", "w", "p"] as const;

/** Parametrlar: chapda jonli maneken, o'ngda boshqaruv */
function Form({ init, t, onDone }: { init: Body; t: T; onDone: (b: Body) => void }) {
  const [b, setB] = useState(init);
  const pick = (g: Gender, a: Age) => setB({ g, a, ...DEFAULTS[g][a] });
  const dims = t.dims.split("|"), gs = t.g.split("|"), as = t.a.split("|");
  const stage = useTilt<HTMLDivElement>();
  return (
    <div className="grid items-center gap-6 md:grid-cols-[1fr_1.1fr]">
      <div ref={stage} className="mqs-stage">
        <Mannequin body={b} wear={[]} frame="fixed" className="mx-auto h-[38svh] md:h-[58svh]" />
      </div>
      <div className="mqs-stagger grid gap-5">
        <p className="text-sm text-ink-soft" style={css({ "--i": 0 })}>{t.lead}</p>
        <div className="grid gap-2" style={css({ "--i": 1 })}>
          <span className="eyebrow">{t.gender}</span>
          <Seg label={t.gender} value={b.g} options={GENDERS.map((g, i) => ({ k: g, label: gs[i] }))} onChange={(g) => pick(g, b.a)} />
        </div>
        <div className="grid gap-2" style={css({ "--i": 2 })}>
          <span className="eyebrow">{t.age}</span>
          <Seg label={t.age} value={b.a} options={AGES.map((a, i) => ({ k: a, label: as[i] }))} onChange={(a) => pick(b.g, a)} />
        </div>
        {DIMS.map((k, i) => (
          <label key={k} className="mqs-range" style={css({ "--i": 3 + i, "--p": (b[k] - RANGE[k][0]) / (RANGE[k][1] - RANGE[k][0]) })}>
            <span className="flex justify-between text-xs"><span className="eyebrow">{dims[i]}</span><span className="tabular-nums" key={b[k]}>{b[k]} {t.cm}</span></span>
            <input type="range" min={RANGE[k][0]} max={RANGE[k][1]} value={b[k]} onChange={(e) => setB({ ...b, [k]: Number(e.target.value) })} />
          </label>
        ))}
        <button type="button" onClick={() => { saveBody(b); onDone(b); }} className="fx-cta" style={css({ "--i": 8 })}><span>{t.create}</span></button>
      </div>
    </div>
  );
}

function Item({ i, t, rec, sel, setSel, money, on, onHover, n }: {
  i: ShopItem; t: T; rec: string; sel: string | null; setSel: (id: string) => void; money: (n: number) => string; on: boolean; onHover: (s: string | null) => void; n: number;
}) {
  const [done, setDone] = useState(false);
  const img = useRef<HTMLImageElement>(null);
  const fits = t.fits.split("|");
  const size = i.variants.find((v) => v.id === sel)?.size ?? null;
  const f = fitOf(size, rec), sized = i.variants.some((v) => v.size);
  function add() {
    const v = i.variants.find((x) => x.id === sel);
    if (!v) return;
    cart.add({ variantId: v.id, slug: i.slug, title: i.title, size: v.size, price: i.price, image: i.image });
    flyToCart(img.current);
    setDone(true); setTimeout(() => setDone(false), 1800);
  }
  return (
    <li id={`mqs-${i.slug}`} className={`mqs-card glass ${on ? "is-on" : ""}`} style={css({ "--i": n })} onPointerEnter={() => onHover(i.slug)} onPointerLeave={() => onHover(null)}>
      <span className="mqs-thumb">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img ref={img} src={i.cutout ?? i.image} alt="" />
      </span>
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm">{i.title}</p>
        <p className="mt-0.5 flex items-center gap-2 text-xs text-ink-soft">
          <span className="tabular-nums">{money(i.price)}</span>
          {sized && <span className={`mqs-fit f${f + 1}`} key={f}>{fits[f + 1]}</span>}
        </p>
        {sized && (
          <div className="mqs-sizes" role="radiogroup" aria-label={t.size}>
            {i.variants.map((v) => (
              <button key={v.id} type="button" role="radio" aria-checked={v.id === sel} disabled={v.stock <= 0} title={v.stock <= 0 ? t.out : undefined} onClick={() => setSel(v.id)}>{v.size}</button>
            ))}
          </div>
        )}
      </div>
      <button type="button" onClick={add} disabled={!sel} className={`mqs-add ${done ? "is-done" : ""}`} aria-label={`${t.one}: ${i.title}`}>
        <span className="mqs-add-a">+ {t.one}</span><span className="mqs-add-b" aria-hidden>✓</span>
      </button>
    </li>
  );
}

/** Obrazni manekenda ko'rish: chapda obraz, markazda "+" nuqtali maneken, o'ngda kiyimlar va savat */
export function MannequinSheet({ items, name, t, locale, money, onClose }: { items: ShopItem[]; name?: string; t: T; locale: Locale; money: (n: number) => string; onClose: () => void }) {
  const [body, setBody] = useState<Body | null>(readBody);
  const [edit, setEdit] = useState(!body);
  const [out, close] = useExit(onClose);
  const rec = body ? recommend(body) : "M";
  const inStock = (i: ShopItem) => i.variants.filter((v) => v.stock > 0);
  const firstSize = (i: ShopItem) => (inStock(i).find((v) => v.size === rec) ?? inStock(i)[0])?.id ?? null;
  const [sel, setSel] = useState<Record<string, string | null>>(() => Object.fromEntries(items.map((i) => [i.slug, firstSize(i)])));
  const [added, setAdded] = useState(false);
  const [on, setOn] = useState<string | null>(null);
  const wished = useWish();
  const liked = items.every((i) => wished.includes(i.slug));
  const sizeOf = (i: ShopItem) => i.variants.find((v) => v.id === sel[i.slug])?.size ?? null;
  const wear: Wear[] = items.filter((i) => i.cutout).map((i) => ({ slug: i.slug, slot: slotOf(i.cat), src: i.cutout!, title: i.title, fit: slotOf(i.cat) === "acc" ? 0 : fitOf(sizeOf(i), rec) }));
  const total = useCount(items.reduce((s, i) => s + i.price, 0));
  const stage = useTilt<HTMLDivElement>();

  function addAll() {
    items.forEach((i, k) => {
      const v = i.variants.find((x) => x.id === sel[i.slug]);
      if (!v) return;
      cart.add({ variantId: v.id, slug: i.slug, title: i.title, size: v.size, price: i.price, image: i.image });
      setTimeout(() => flyToCart(document.querySelector(`#mqs-${i.slug} img`)), k * 110);
    });
    setAdded(true);
  }
  const focus = (s: string | null) => {
    setOn(s);
    if (s) document.getElementById(`mqs-${s}`)?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  };

  return (
    <div className={`mqs ${out ? "is-out" : ""}`} role="dialog" aria-modal aria-label={t.title} lang={locale}>
      <button type="button" className="mqs-veil" onClick={close} aria-label={t.close} />
      <div className="mqs-panel" data-lenis-prevent>
        <div className="mqs-top">
          <span className="eyebrow">{t.title}</span>
          <div className="flex gap-2">
            {body && !edit && <button type="button" onClick={() => setEdit(true)} className="fx-ghost">{t.edit}</button>}
            <button type="button" onClick={close} className="fx-x" aria-label={t.close}><span /></button>
          </div>
        </div>
        {edit || !body ? (
          <Form init={body ?? { g: "f", a: "adult", ...DEFAULTS.f.adult }} t={t} onDone={(b) => { setBody(b); setEdit(false); }} />
        ) : (
          <div className="mqs-grid">
            <aside className="mqs-info mqs-stagger">
              {name && <h2 className="font-display text-3xl leading-tight md:text-4xl" style={css({ "--i": 0 })}><Letters text={name} delay={250} /></h2>}
              <p className="font-display text-2xl tabular-nums" style={css({ "--i": 1 })}>{money(total)}</p>
              <div className="flex items-center gap-2" style={css({ "--i": 2 })}>
                <button type="button" className={`fx-heart ${liked ? "is-on" : ""}`} aria-pressed={liked} aria-label={t.wish}
                  onClick={() => items.forEach((i) => { if (liked || !wished.includes(i.slug)) wish.toggle(i.slug); })}>
                  <svg viewBox="0 0 24 24"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" /></svg>
                </button>
                <span className="mqs-rec glass" key={rec}>{t.rec.replace("{s}", rec)}</span>
              </div>
              <p className="mt-auto hidden text-[11px] leading-relaxed text-ink-soft md:block" style={css({ "--i": 3 })}>{t.note}</p>
            </aside>
            <div ref={stage} className="mqs-stage">
              <Mannequin body={body} wear={wear} delay={350} hot={{ label: t.hot, on, set: focus }} className="mx-auto h-[52svh] md:h-[68svh]" />
            </div>
            <div className="mqs-side">
              <p className="eyebrow mb-3">{t.items}</p>
              <ul className="grid gap-2.5">
                {items.map((i, n) => (
                  <Item key={i.slug} i={i} n={n} t={t} rec={rec} money={money} on={on === i.slug} onHover={setOn}
                    sel={sel[i.slug]} setSel={(id) => { setSel({ ...sel, [i.slug]: id }); setAdded(false); }} />
                ))}
              </ul>
              <button type="button" onClick={addAll} className={`fx-cta mt-4 w-full ${added ? "is-done" : ""}`} style={css({ "--i": items.length + 1 })}>
                <span key={String(added)}>{added ? `✓ ${t.added}` : t.add}</span>
              </button>
              <p className="mt-3 text-center text-[11px] text-ink-soft md:hidden">{t.note}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
