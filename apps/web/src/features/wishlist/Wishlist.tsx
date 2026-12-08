"use client";
import Link from "next/link";
import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import { formatMoney, type Locale, type Messages } from "@enzo/core/i18n";
import { cart } from "@/features/cart/store";
import { Odometer } from "@/features/cart/Odometer";
import { readFitSize } from "@/features/profile/fit";
import { flyToCart, useWish, wish } from "@/features/shop/wish";

/*
  Sevimlilar — "shaxsiy vitrina":
  - kayfiyat palitrasi: tanlangan kiyimlar ranglaridan mato namunalari; rang ustiga borilsa mos buyumlar ajraladi
  - 3 ko'rinish: taxlam (surib tashlanadigan kartalar), silindr (3D aylanuvchi), panjara (bosilgan karta kattalashib, boshqalarni suradi — FLIP)
  - har bir karta kursorga qarab parallaks egiladi (rasm va matn har xil chuqurlikda)
  - "hammasini savatga" — o'lcham profildagi o'lchov lentasidan olinadi
*/
export type WishItem = {
  slug: string; title: string; image: string; back: string | null; price: number; compare: number | null; hex: string; color: string;
  variants: { id: string; size: string | null; stock: number }[];
};
type T = Messages["wish"];
type Mode = 0 | 1 | 2;
const v = (o: Record<string, string | number>) => o as CSSProperties;
const fine = () => matchMedia("(pointer: fine)").matches && !matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Parallaks egilish: karta egiladi, ichidagi qatlamlar (data-depth) har xil siljiydi */
function tiltMove(e: React.PointerEvent<HTMLElement>) {
  if (e.pointerType !== "mouse" || !fine()) return;
  const el = e.currentTarget, r = el.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
  el.style.setProperty("--tx", String(x));
  el.style.setProperty("--ty", String(y));
}
function tiltLeave(e: React.PointerEvent<HTMLElement>) {
  e.currentTarget.style.setProperty("--tx", "0");
  e.currentTarget.style.setProperty("--ty", "0");
}

function pick(item: WishItem, size: string) {
  const ok = item.variants.filter((x) => x.stock > 0);
  return ok.find((x) => x.size === size) ?? ok.find((x) => x.size === null) ?? ok[0] ?? null;
}

function Face({ item, locale, t, onRemove, big }: { item: WishItem; locale: Locale; t: T; onRemove: () => void; big?: boolean }) {
  return (
    <div className="wl-face" onPointerMove={tiltMove} onPointerLeave={tiltLeave}>
      <span className="wl-sheen" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={item.image} alt={item.title} className="wl-img" draggable={false} />
      {big && item.back && (/* eslint-disable-next-line @next/next/no-img-element */<img src={item.back} alt="" className="wl-img wl-img-back" draggable={false} />)}
      <span className="wl-swatch" style={{ background: item.hex }} title={item.color} />
      <button type="button" className="wl-heart" aria-label={t.remove} onClick={(e) => { e.stopPropagation(); onRemove(); }}>
        <svg viewBox="0 0 24 24"><path d="M12 20s-7-4.4-9-9.2C1.7 7.6 4 4.5 7.2 4.5c2 0 3.6 1.2 4.8 2.8 1.2-1.6 2.8-2.8 4.8-2.8 3.2 0 5.5 3.1 4.2 6.3C19 15.6 12 20 12 20Z" /></svg>
      </button>
      <span className="wl-cap">
        <span className="wl-cap-t">{item.title}</span>
        <span className="wl-cap-p">{formatMoney(item.price, locale)}{item.compare && <s>{formatMoney(item.compare, locale)}</s>}</span>
      </span>
    </div>
  );
}

function Buy({ item, locale, t, size }: { item: WishItem; locale: Locale; t: T; size: string }) {
  const sizes = item.variants.filter((x) => x.size);
  const [sel, setSel] = useState<string | null>(() => pick(item, size)?.id ?? null);
  const [done, setDone] = useState(false);
  const add = (e: React.MouseEvent) => {
    const vr = item.variants.find((x) => x.id === sel);
    if (!vr) return;
    cart.add({ variantId: vr.id, slug: item.slug, title: item.title, size: vr.size, price: item.price, image: item.image });
    flyToCart((e.currentTarget as HTMLElement).closest(".wl-buyhost")?.querySelector(".wl-img") ?? null);
    setDone(true);
    setTimeout(() => setDone(false), 1800);
  };
  return (
    <div className="wl-buy">
      {sizes.length > 0 && (
        <div className="wl-sizes" role="radiogroup" aria-label={t.size}>
          {sizes.map((x, k) => (
            <button key={x.id} type="button" role="radio" aria-checked={sel === x.id} disabled={x.stock <= 0} onClick={() => setSel(x.id)} style={v({ "--k": k })}>{x.size}</button>
          ))}
        </div>
      )}
      <div className="flex flex-wrap items-center gap-3">
        <button type="button" className={`wl-add ${done ? "is-done" : ""}`} onClick={add} disabled={!sel}>
          <span className="wl-add-a">{t.add}</span><span className="wl-add-b">✓ {t.added}</span>
        </button>
        <Link href={`/${locale}/p/${item.slug}`} className="wl-link">{t.open}<span aria-hidden>→</span></Link>
      </div>
    </div>
  );
}

/* ---------- 1. Taxlam ---------- */
function Deck({ list, locale, t, size, remove, hl, lv }: { list: WishItem[]; locale: Locale; t: T; size: string; remove: (s: string) => void; hl: string | null; lv: string | null }) {
  const [order, setOrder] = useState<string[]>(() => list.map((i) => i.slug));
  const cur = order.filter((s) => list.some((i) => i.slug === s)).concat(list.map((i) => i.slug).filter((s) => !order.includes(s)));
  const drag = useRef<{ x: number; y: number; el: HTMLElement; id: number } | null>(null);
  const step = (dir: 1 | -1) => setOrder(dir === 1 ? [...cur.slice(1), cur[0]] : [cur[cur.length - 1], ...cur.slice(0, -1)]);
  const fling = (el: HTMLElement, dx: number) => {
    const s = Math.sign(dx) || 1;
    const a = el.animate([{ transform: el.style.transform || "none" }, { transform: `translate(${s * 130}%, -6%) rotate(${s * 24}deg)` }], { duration: 380, easing: "cubic-bezier(.3,.7,.4,1)" });
    a.onfinish = () => { el.style.transform = ""; step(1); };
  };
  const down = (e: React.PointerEvent<HTMLElement>) => {
    if ((e.target as Element).closest("button, a")) return;
    drag.current = { x: e.clientX, y: e.clientY, el: e.currentTarget, id: e.pointerId };
    e.currentTarget.setPointerCapture(e.pointerId);
    e.currentTarget.classList.add("is-drag");
  };
  const move = (e: React.PointerEvent) => {
    const d = drag.current; if (!d) return;
    const dx = e.clientX - d.x, dy = e.clientY - d.y;
    d.el.style.transform = `translate(${dx}px, ${dy * 0.3}px) rotate(${dx / 14}deg)`;
  };
  const up = (e: React.PointerEvent) => {
    const d = drag.current; if (!d) return;
    drag.current = null;
    d.el.classList.remove("is-drag");
    const dx = e.clientX - d.x;
    if (Math.abs(dx) > 110) fling(d.el, dx);
    else d.el.style.transform = "";
  };
  const top = list.find((i) => i.slug === cur[0]);
  return (
    <div className="wl-deckwrap">
      <div className="wl-deck" onKeyDown={(e) => { if (e.key === "ArrowRight") step(1); if (e.key === "ArrowLeft") step(-1); }}>
        {cur.map((slug, i) => {
          const item = list.find((x) => x.slug === slug)!;
          return (
            <div key={slug} className={`wl-dcard wl-buyhost ${hl && hl !== item.hex ? "is-dim" : ""} ${lv === slug ? "is-leaving" : ""}`} style={v({ "--i": Math.min(i, 4), "--z": cur.length - i, "--rot": i % 2 ? "-2.6deg" : "2.2deg", "--k": i })}
              aria-hidden={i > 0} tabIndex={i === 0 ? 0 : -1}
              onPointerDown={i === 0 ? down : undefined} onPointerMove={i === 0 ? move : undefined} onPointerUp={i === 0 ? up : undefined} onPointerCancel={i === 0 ? up : undefined}>
              <Face item={item} locale={locale} t={t} onRemove={() => remove(slug)} big />
            </div>
          );
        })}
      </div>
      {top && (
        <div className="wl-deckinfo" key={top.slug}>
          <p className="wl-num"><b>{String(list.findIndex((i) => i.slug === top.slug) + 1).padStart(2, "0")}</b> / {String(list.length).padStart(2, "0")}</p>
          <h3 className="wl-dtitle">{top.title}</h3>
          <p className="wl-dcolor"><i style={{ background: top.hex }} />{top.color}</p>
          <p className="wl-dprice">{formatMoney(top.price, locale)}</p>
          <Buy item={top} locale={locale} t={t} size={size} />
          <div className="wl-nav">
            <button type="button" onClick={() => step(-1)} aria-label={t.prev}>←</button>
            <button type="button" onClick={() => step(1)} aria-label={t.next}>→</button>
            <span>{t.swipe}</span>
          </div>
        </div>
      )}
    </div>
  );
}

/* ---------- 2. Silindr ---------- */
function Cylinder({ list, locale, t, remove, hl, lv }: { list: WishItem[]; locale: Locale; t: T; remove: (s: string) => void; hl: string | null; lv: string | null }) {
  const ring = useRef<HTMLDivElement>(null);
  const st = useRef({ a: 0, vel: 0, drag: false, x: 0, hover: false });
  const n = Math.max(list.length, 1);
  const seg = 360 / n;
  const [front, setFront] = useState(0);
  useEffect(() => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0, last = -1;
    const tick = () => {
      const s = st.current;
      if (!s.drag) {
        if (Math.abs(s.vel) > 0.02) { s.a += s.vel; s.vel *= 0.94; }
        else if (!s.hover && !reduce) s.a -= 0.08;
        else { const snap = Math.round(s.a / seg) * seg; s.a += (snap - s.a) * 0.08; }
      }
      if (ring.current) ring.current.style.setProperty("--a", `${s.a}deg`);
      const f = ((Math.round(-s.a / seg) % n) + n) % n;
      if (f !== last) { last = f; setFront(f); }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [n, seg]);
  const down = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as Element).closest("button, a")) return;
    Object.assign(st.current, { drag: true, x: e.clientX, vel: 0 });
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const move = (e: React.PointerEvent) => {
    const s = st.current; if (!s.drag) return;
    const d = (e.clientX - s.x) * 0.25; s.x = e.clientX; s.a += d; s.vel = d;
  };
  const up = () => { st.current.drag = false; };
  const go = (d: number) => { st.current.vel = 0; st.current.a = (Math.round(st.current.a / seg) - d) * seg; };
  return (
    <div className="wl-cyl" onPointerEnter={() => (st.current.hover = true)} onPointerLeave={() => (st.current.hover = false, up())}>
      <div className="wl-cylstage" onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}>
        <div ref={ring} className="wl-ring" style={v({ "--n": n, "--r": `max(260px, calc(var(--cw) * ${n} / 6.0))` })}>
          {list.map((item, k) => (
            <div key={item.slug} className={`wl-ccard ${k === front ? "is-front" : ""} ${hl && hl !== item.hex ? "is-dim" : ""} ${lv === item.slug ? "is-leaving" : ""}`} style={v({ "--k": k, "--deg": `${k * seg}deg` })}>
              <Face item={item} locale={locale} t={t} onRemove={() => remove(item.slug)} />
            </div>
          ))}
        </div>
        <span className="wl-floor" aria-hidden />
      </div>
      <div className="wl-nav justify-center">
        <button type="button" onClick={() => go(-1)} aria-label={t.prev}>←</button>
        <span className="wl-cylname" key={front}>{list[front]?.title}</span>
        <button type="button" onClick={() => go(1)} aria-label={t.next}>→</button>
      </div>
      <p className="wl-hint text-center">{t.drag}</p>
    </div>
  );
}

/* ---------- 3. Panjara (FLIP) ---------- */
function Grid({ list, locale, t, size, remove, hl, lv }: { list: WishItem[]; locale: Locale; t: T; size: string; remove: (s: string) => void; hl: string | null; lv: string | null }) {
  const box = useRef<HTMLUListElement>(null);
  const prev = useRef(new Map<string, number[]>());
  const [open, setOpen] = useState<string | null>(null);
  // avtomatik FLIP: har renderdan keyin joylashuvni (transformsiz offset) eslab qolamiz, o'zgarganini eski joyidan "uchirib" keltiramiz
  useLayoutEffect(() => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const next = new Map<string, number[]>();
    box.current?.querySelectorAll<HTMLElement>("[data-flip]").forEach((el, i) => {
      const r = [el.offsetLeft, el.offsetTop, el.offsetWidth, el.offsetHeight];
      next.set(el.dataset.flip!, r);
      const a = prev.current.get(el.dataset.flip!);
      if (!a || reduce || (a[0] === r[0] && a[1] === r[1] && a[2] === r[2] && a[3] === r[3])) return;
      el.animate([{ transformOrigin: "0 0", transform: `translate(${a[0] - r[0]}px, ${a[1] - r[1]}px) scale(${a[2] / r[2]}, ${a[3] / r[3]})` }, { transformOrigin: "0 0", transform: "none" }],
        { duration: 760, delay: i * 16, easing: "cubic-bezier(.2,1.15,.3,1)", fill: "backwards" });
    });
    prev.current = next;
  });
  const toggle = (s: string) => setOpen((o) => (o === s ? null : s));
  const del = (s: string) => { if (open === s) setOpen(null); remove(s); };
  return (
    <ul ref={box} className="wl-grid">
      {list.map((item, k) => {
        const on = open === item.slug;
        return (
          <li key={item.slug} data-flip={item.slug} className={`wl-gcard wl-buyhost ${on ? "is-open" : ""} ${hl && hl !== item.hex ? "is-dim" : ""} ${lv === item.slug ? "is-leaving" : ""}`} style={v({ "--k": k })}>
            <div role="button" tabIndex={0} aria-expanded={on} className="wl-gbtn" onClick={() => toggle(item.slug)} onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), toggle(item.slug))}>
              <Face item={item} locale={locale} t={t} onRemove={() => del(item.slug)} big={on} />
            </div>
            {on && (
              <div className="wl-gpanel">
                <h3 className="font-display text-2xl leading-tight">{item.title}</h3>
                <p className="wl-dcolor"><i style={{ background: item.hex }} />{item.color}</p>
                <Buy item={item} locale={locale} t={t} size={size} />
                <button type="button" className="wl-x" onClick={() => toggle(item.slug)} aria-label={t.close}>×</button>
              </div>
            )}
          </li>
        );
      })}
    </ul>
  );
}

export function Wishlist({ items, locale, t }: { items: WishItem[]; locale: Locale; t: T }) {
  const slugs = useWish();
  const list = slugs.map((s) => items.find((i) => i.slug === s)).filter((x): x is WishItem => !!x);
  const [mode, setMode] = useState<Mode>(0);
  const [hl, setHl] = useState<string | null>(null);
  const [fit, setFit] = useState<{ size: string; known: boolean }>({ size: "M", known: false });
  const [leaving, setLeaving] = useState<string | null>(null);
  const [allDone, setAllDone] = useState(false);
  useEffect(() => {
    const id = requestAnimationFrame(() => { const s = readFitSize(); if (s) setFit({ size: s, known: true }); });
    return () => cancelAnimationFrame(id);
  }, []);
  const modes = t.modes.split("|");
  const total = list.reduce((s, i) => s + i.price, 0);

  // palitra: bir xil rang — bitta mato namunasi
  const palette = Object.values(list.reduce<Record<string, { hex: string; color: string; n: number }>>((m, i) => {
    (m[i.hex] ??= { hex: i.hex, color: i.color, n: 0 }).n++;
    return m;
  }, {}));

  const remove = (slug: string) => {
    setLeaving(slug);
    setTimeout(() => { wish.toggle(slug); setLeaving(null); }, matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 420);
  };
  const addAll = (e: React.MouseEvent) => {
    list.forEach((i) => { const vr = pick(i, fit.size); if (vr) cart.add({ variantId: vr.id, slug: i.slug, title: i.title, size: vr.size, price: i.price, image: i.image }); });
    flyToCart(e.currentTarget.querySelector(".wl-stack") ?? e.currentTarget);
    setAllDone(true);
    setTimeout(() => setAllDone(false), 2000);
  };
  const suggest = items.filter((i) => !slugs.includes(i.slug)).slice(0, 6);
  const title = t.title;

  return (
    <div className="wl-root">
      <header className="wl-hero">
        <p className="pf-label pf-label-hero"><span>01.</span>{t.eyebrow}</p>
        <h1 className="wl-title" aria-label={title}>
          {[...title].map((c, k) => <span key={k} className="wl-ch" style={v({ "--k": k })} aria-hidden>{c}</span>)}
          <sup className="wl-count">{list.length}</sup>
        </h1>
        <p className="wl-lead">{t.lead}</p>
      </header>

      {list.length > 0 ? (
        <>
          <section className="wl-bar">
            <div className="wl-palette-box">
              <p className="wl-small">{t.palette}</p>
              <div className="wl-palette" onPointerLeave={() => setHl(null)}>
                {palette.map((p, k) => (
                  <button key={p.hex} type="button" className={`wl-chip ${hl === p.hex ? "is-on" : ""}`} style={v({ background: p.hex, "--g": p.n, "--k": k })}
                    onPointerEnter={() => setHl(p.hex)} onFocus={() => setHl(p.hex)} onBlur={() => setHl(null)} onClick={() => setHl((h) => (h === p.hex ? null : p.hex))} aria-label={p.color}>
                    <span>{p.color}</span>
                  </button>
                ))}
              </div>
              <p className="wl-small wl-faint">{t.paletteHint}</p>
            </div>
            <div className="wl-sum">
              <p className="wl-small">{t.total}</p>
              <Odometer value={total} locale={locale} className="font-display text-3xl md:text-4xl" />
              <button type="button" className={`wl-all ${allDone ? "is-done" : ""}`} onClick={addAll}>
                <span className="wl-stack" aria-hidden>{list.slice(0, 3).map((i) => /* eslint-disable-next-line @next/next/no-img-element */ <img key={i.slug} src={i.image} alt="" />)}</span>
                <span className="wl-all-a">{t.addAll.replace("{s}", fit.size)}</span>
                <span className="wl-all-b">✓ {t.added}</span>
              </button>
              <p className="wl-small wl-faint">{fit.known ? t.fitNote : <Link href={`/${locale}/profile`} className="link-underline">{t.fitNone.replace("{s}", fit.size)}</Link>}</p>
            </div>
          </section>

          <div className="wl-modes" role="tablist" style={v({ "--m": mode })}>
            <span className="wl-modes-pill" />
            {modes.map((m, k) => (
              <button key={m} type="button" role="tab" aria-selected={mode === k} onClick={() => setMode(k as Mode)}>
                <i className={`wl-ico wl-ico-${k}`} aria-hidden><b /><b /><b /></i>{m}
              </button>
            ))}
          </div>

          <div className={`wl-view wl-view-${mode}`} key={mode}>
            {mode === 0 && <Deck list={list} locale={locale} t={t} size={fit.size} remove={remove} hl={hl} lv={leaving} />}
            {mode === 1 && <Cylinder list={list} locale={locale} t={t} remove={remove} hl={hl} lv={leaving} />}
            {mode === 2 && <><p className="wl-hint">{t.tapGrid}</p><Grid list={list} locale={locale} t={t} size={fit.size} remove={remove} hl={hl} lv={leaving} /></>}
          </div>
        </>
      ) : (
        <div className="wl-empty">
          <div className="wl-hangers" aria-hidden>{[0, 1, 2].map((k) => <span key={k} style={v({ "--k": k })}><svg viewBox="0 0 64 40"><path d="M32 12c0-4 3-6 5.5-5.3 2.6.7 3 4.2.6 5.7L32 16 4 32c-2 1.2-1.2 4 1 4h54c2.2 0 3-2.8 1-4L32 16" /></svg></span>)}</div>
          <h2 className="font-display text-3xl md:text-4xl">{t.emptyTitle}</h2>
          <p className="mt-2 text-ink-soft">{t.emptyText}</p>
        </div>
      )}

      {suggest.length > 0 && (
        <section data-reveal="fade" className="wl-suggest" suppressHydrationWarning>
          <p className="pf-label"><span>02.</span>{t.suggest}</p>
          <ul className="wl-srail">
            {suggest.map((i, k) => (
              <li key={i.slug} className="wl-scard" style={v({ "--k": k })}>
                <div className="wl-face" onPointerMove={tiltMove} onPointerLeave={tiltLeave}>
                  <span className="wl-sheen" />
                  <Link href={`/${locale}/p/${i.slug}`} className="block h-full">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={i.image} alt={i.title} className="wl-img" loading="lazy" />
                  </Link>
                  <button type="button" className="wl-heart is-off" aria-label={t.heart}
                    onClick={(e) => { const b = e.currentTarget; b.classList.add("is-pop"); setTimeout(() => wish.toggle(i.slug), 380); }}>
                    <svg viewBox="0 0 24 24"><path d="M12 20s-7-4.4-9-9.2C1.7 7.6 4 4.5 7.2 4.5c2 0 3.6 1.2 4.8 2.8 1.2-1.6 2.8-2.8 4.8-2.8 3.2 0 5.5 3.1 4.2 6.3C19 15.6 12 20 12 20Z" /></svg>
                  </button>
                  <span className="wl-cap"><span className="wl-cap-t">{i.title}</span><span className="wl-cap-p">{formatMoney(i.price, locale)}</span></span>
                </div>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
