"use client";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { formatMoney, type Locale, type Messages } from "@enzo/core/i18n";
import { LookBuilder } from "@/features/looks/LookBuilder";
import { CATS, SIZES, type Cat, type Gender, type ShopItem } from "./data";
import { ShopCard } from "./ShopCard";

type T = Messages["shop"];
type Sort = 0 | 1 | 2 | 3;
type F = { cat: Cat | null; gender: Gender; senior: boolean; sizes: string[]; colors: string[]; max: number; sort: Sort };

// Filtr o'zgarganda kartalar o'z joyiga "oqib" boradi (View Transitions, bo'lmasa oddiy)
function transition(fn: () => void) {
  const d = document as Document & { startViewTransition?: (cb: () => void) => unknown };
  if (d.startViewTransition && !matchMedia("(prefers-reduced-motion: reduce)").matches) d.startViewTransition(() => flushSync(fn));
  else fn();
}

// Banner: ilgich-relsda osilgan kiyimlar — tushib keladi, tebranadi, kursorga ergashadi
function Rail({ items, locale }: { items: ShopItem[]; locale: Locale }) {
  const rail = useRef<HTMLDivElement>(null);
  const hang = items.filter((i) => i.cat !== "acc" && i.cat !== "bottoms").slice(0, 9);
  return (
    <div ref={rail} className="rail" onPointerMove={(e) => {
      const r = rail.current!.getBoundingClientRect();
      rail.current!.style.setProperty("--rx", ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
    }} onPointerLeave={() => rail.current?.style.setProperty("--rx", "0")}>
      <span className="rail-bar" aria-hidden />
      <div className="rail-row">
        {hang.map((g, k) => (
          <Link key={g.slug} href={`/${locale}/p/${g.slug}`} className="rail-g" style={{ ["--k" as string]: k, ["--n" as string]: hang.length }} aria-label={g.title}>
            <span className="rail-swing">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={g.image} alt="" draggable={false} />
            </span>
            <span className="rail-tag">{g.title}<b>{formatMoney(g.price, locale)}</b></span>
          </Link>
        ))}
      </div>
    </div>
  );
}

function Check({ on }: { on: boolean }) {
  return (
    <span className={`shop-check ${on ? "is-on" : ""}`} aria-hidden>
      <svg viewBox="0 0 16 16"><path d="M3.5 8.5 6.5 11.5 12.5 4.5" /></svg>
    </span>
  );
}

function Group({ title, children, open: o = true }: { title: string; children: React.ReactNode; open?: boolean }) {
  const [open, setOpen] = useState(o);
  return (
    <div className="border-t border-line py-5 first:border-t-0 first:pt-0">
      <button type="button" onClick={() => setOpen(!open)} className="flex w-full items-center justify-between text-[11px] font-medium tracking-[0.22em] uppercase">
        {title}<span className={`text-base transition-transform duration-500 ${open ? "rotate-45" : ""}`}>+</span>
      </button>
      <div className={`grid transition-[grid-template-rows] duration-500 ease-out ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
        <div className="overflow-hidden"><div className="pt-4">{children}</div></div>
      </div>
    </div>
  );
}

export function Catalog({ items, t, tl, tm, saleLabel, locale, init }: { items: ShopItem[]; t: T; tl: Messages["look"]; tm: Messages["mannequin"]; saleLabel: string; locale: Locale; init: { cat: Cat | null; gender: Gender; senior?: boolean; q?: string } }) {
  const top = Math.ceil(Math.max(...items.map((i) => i.price)) / 100000) * 100000;
  const [f, setF] = useState<F>({ cat: init.cat, gender: init.gender, senior: !!init.senior, sizes: [], colors: [], max: top, sort: 0 });
  const [sheet, setSheet] = useState(false);
  const [sortOpen, setSortOpen] = useState(false);
  const cats = t.cats.split("|"), sorts = t.sorts.split("|"), perks = t.perks.split("|");
  const pills = useRef<HTMLDivElement>(null);

  const colors = useMemo(() => [...new Map(items.map((i) => [i.hex, i])).values()], [items]);
  const list = useMemo(() => {
    const q = init.q?.toLowerCase();
    const r = items.filter((i) =>
      (!f.cat || i.cat === f.cat) && (!f.gender || i.gender === f.gender || (!i.gender && f.gender !== "kids")) && (!f.senior || i.age === "senior") && i.price <= f.max &&
      (!f.sizes.length || i.variants.some((v) => v.size && f.sizes.includes(v.size) && v.stock > 0)) &&
      (!f.colors.length || f.colors.includes(i.hex)) && (!q || i.title.toLowerCase().includes(q)));
    if (f.sort === 1) return [...r].sort((a, b) => Number(!!b.badge) - Number(!!a.badge));
    if (f.sort === 2) return [...r].sort((a, b) => a.price - b.price);
    if (f.sort === 3) return [...r].sort((a, b) => b.price - a.price);
    return [...r].sort((a, b) => b.reviews * b.rating - a.reviews * a.rating);
  }, [items, f, init.q]);

  // AI obraz: tanlanganlar oldinda, qolganlari xiralashadi
  const [look, setLook] = useState<string[] | null>(null);
  const shown = useMemo(() => {
    if (!look) return list;
    const by = new Map(items.map((i) => [i.slug, i]));
    return [...look.map((s) => by.get(s)).filter((x): x is ShopItem => !!x), ...items.filter((i) => !look.includes(i.slug))];
  }, [look, list, items]);
  const onLook = (slugs: string[] | null) => {
    transition(() => setLook(slugs));
    if (slugs) document.getElementById("shop-grid")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const set = (p: Partial<F>) => transition(() => setF((x) => ({ ...x, ...p })));
  const toggle = (k: "sizes" | "colors", v: string) => set({ [k]: f[k].includes(v) ? f[k].filter((x) => x !== v) : [...f[k], v] });
  const active = (f.cat ? 1 : 0) + (f.gender ? 1 : 0) + (f.senior ? 1 : 0) + f.sizes.length + f.colors.length + (f.max < top ? 1 : 0);
  const clear = () => set({ cat: null, gender: null, senior: false, sizes: [], colors: [], max: top });
  const count = (c: Cat | null) => items.filter((i) => !c || i.cat === c).length;

  // Faol kategoriya ostidagi "suyuq" pill
  useEffect(() => {
    const box = pills.current; if (!box) return;
    const b = box.querySelector<HTMLElement>("[aria-pressed=true]"); if (!b) return;
    box.style.setProperty("--pl", `${b.offsetLeft}px`); box.style.setProperty("--pw", `${b.offsetWidth}px`);
  }, [f.cat]);

  const filters = (
    <>
      <Group title={t.category}>
        <ul className="grid gap-2.5 text-sm">
          {CATS.map((c, k) => (
            <li key={c}>
              <button type="button" onClick={() => set({ cat: f.cat === c ? null : c })} className="group flex w-full items-center gap-3">
                <Check on={f.cat === c} /><span className="transition group-hover:translate-x-0.5">{cats[k + 1]}</span><span className="ml-auto text-xs text-ink-soft tabular-nums">{count(c)}</span>
              </button>
            </li>
          ))}
        </ul>
      </Group>
      <Group title={t.gender}>
        <div className="flex flex-wrap gap-2">
          {(["women", "men", "kids"] as const).map((g) => (
            <button key={g} type="button" onClick={() => set({ gender: f.gender === g ? null : g })} className={`shop-chip ${f.gender === g ? "is-on" : ""}`}>{t[g]}</button>
          ))}
          <button type="button" onClick={() => set({ senior: !f.senior })} className={`shop-chip ${f.senior ? "is-on" : ""}`}>{t.senior}</button>
        </div>
      </Group>
      <Group title={t.size}>
        <div className="grid grid-cols-5 gap-2">
          {SIZES.map((s) => <button key={s} type="button" onClick={() => toggle("sizes", s)} className={`shop-chip justify-center px-0 ${f.sizes.includes(s) ? "is-on" : ""}`}>{s}</button>)}
        </div>
      </Group>
      <Group title={t.color}>
        <div className="flex flex-wrap gap-2.5">
          {colors.map((c) => (
            <button key={c.hex} type="button" onClick={() => toggle("colors", c.hex)} title={c.color} aria-label={c.color} aria-pressed={f.colors.includes(c.hex)}
              className={`shop-swatch ${f.colors.includes(c.hex) ? "is-on" : ""}`} style={{ ["--c" as string]: c.hex }} />
          ))}
        </div>
      </Group>
      <Group title={t.price}>
        <input type="range" min={100000} max={top} step={50000} value={f.max} onChange={(e) => setF((x) => ({ ...x, max: +e.target.value }))}
          className="shop-range w-full" style={{ ["--p" as string]: `${((f.max - 100000) / (top - 100000)) * 100}%` }} aria-label={t.price} />
        <div className="mt-3 flex justify-between text-xs text-ink-soft tabular-nums"><span>{formatMoney(100000, locale)}</span><span className="text-ink">{formatMoney(f.max, locale)}</span></div>
      </Group>
    </>
  );

  return (
    <main className="shop w-full pb-24">
      {/* Banner */}
      <section className="mx-auto max-w-[1440px] px-4 pt-6 md:px-8">
        <div className="shop-hero">
          <div className="relative z-10 max-w-md p-8 md:p-14">
            <p className="shop-hero-in flex items-center gap-3 text-[11px] tracking-[0.35em] text-ink-soft uppercase" style={{ ["--d" as string]: 0 }}><span className="h-px w-8 bg-ink/40" />{t.eyebrow}</p>
            <h1 className="mt-5 font-display text-5xl leading-[0.98] font-light md:text-7xl">
              {t.heroTitle.split(" ").map((w, k) => <span key={k} className="shop-mask"><span style={{ ["--d" as string]: 1 + k }}>{w}</span></span>)}
            </h1>
            <p className="shop-hero-in mt-5 max-w-xs leading-relaxed text-ink-soft" style={{ ["--d" as string]: 3 }}>{t.heroText}</p>
            <div className="shop-hero-in mt-8 flex flex-wrap gap-3" style={{ ["--d" as string]: 4 }}>
              <a href="#grid" className="shop-btn is-fill">{t.heroCta}<span aria-hidden>↓</span></a>
              <Link href={`/${locale}/looks`} className="shop-btn">{t.showroom}<span aria-hidden>→</span></Link>
            </div>
          </div>
          <Rail items={items} locale={locale} />
        </div>
      </section>

      {/* Kategoriyalar */}
      <div className="mx-auto max-w-[1440px] overflow-x-auto px-4 pt-10 [scrollbar-width:none] md:px-8">
        <div ref={pills} className="shop-pills">
          <span className="shop-pill-bg" aria-hidden />
          {[null, ...CATS].map((c, k) => (
            <button key={k} type="button" aria-pressed={f.cat === c} onClick={() => set({ cat: c })} className="shop-pill" style={{ ["--k" as string]: k }}>
              {cats[k]}<sup className="ml-1 text-[9px] opacity-60">{count(c)}</sup>
            </button>
          ))}
        </div>
      </div>

      <div id="grid" className="mx-auto grid max-w-[1440px] scroll-mt-28 gap-8 px-4 pt-8 md:px-8 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-12">
        <aside className="hidden lg:block">
          <div className="shop-filters sticky top-28">
            <div className="mb-6 flex items-baseline justify-between">
              <h2 className="text-[11px] font-semibold tracking-[0.25em] uppercase">{t.filters}{active > 0 && <span key={active} className="shop-count ml-2">{active}</span>}</h2>
              <button type="button" onClick={clear} className="link-underline text-[11px] text-ink-soft">{t.clear}</button>
            </div>
            {filters}
          </div>
        </aside>

        <section>
          <div className="mb-6 flex flex-wrap items-center gap-4">
            <h2 className="font-display text-2xl font-light md:text-3xl">{t.all}</h2>
            <span key={list.length} className="shop-found text-xs text-ink-soft">{t.found.replace("{n}", String(list.length))}</span>
            <button type="button" onClick={() => setSheet(true)} className="shop-chip ml-auto lg:hidden">⚙ {t.filters}{active > 0 && ` · ${active}`}</button>
            <div className="relative lg:ml-auto">
              <button type="button" onClick={() => setSortOpen(!sortOpen)} onBlur={() => setTimeout(() => setSortOpen(false), 150)} className="shop-sort" aria-expanded={sortOpen}>
                {sorts[f.sort]}<span className={`transition-transform duration-500 ${sortOpen ? "rotate-180" : ""}`}>⌄</span>
              </button>
              <ul className={`shop-menu ${sortOpen ? "is-open" : ""}`}>
                {sorts.map((s, k) => (
                  <li key={k} style={{ ["--k" as string]: k }}>
                    <button type="button" onClick={() => { set({ sort: k as Sort }); setSortOpen(false); }} className={f.sort === k ? "is-on" : ""}>{s}</button>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {shown.length ? (
            <div id="shop-grid" className="grid scroll-mt-28 grid-cols-2 gap-x-4 gap-y-10 md:gap-x-6 xl:grid-cols-3">
              {shown.map((p, k) => (
                <div key={p.slug} data-reveal="card" style={{ viewTransitionName: `c-${p.slug}`, ["--d" as string]: (k % 3) * 90 }}>
                  <div className={look ? (look.includes(p.slug) ? "lk-picked" : "lk-faded") : "lk-card"} style={{ ["--li" as string]: look?.indexOf(p.slug) ?? 0 }}>
                    <ShopCard item={p} locale={locale} i={k} t={{ new: t.new, hit: t.hit, sale: saleLabel, added: t.added, turn: t.turn, wish: t.wish }} />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid place-items-center py-24 text-center">
              <svg viewBox="0 0 80 60" className="shop-empty-hanger w-24 text-ink/50" fill="none" stroke="currentColor" strokeWidth="2"><path d="M40 14a6 6 0 1 0-6-6M40 14v6L6 46h68L40 20" /></svg>
              <p className="mt-6 font-display text-2xl">{t.empty}</p>
              <button type="button" onClick={clear} className="shop-btn is-fill mt-6">{t.reset}</button>
            </div>
          )}
        </section>
      </div>

      {/* Afzalliklar */}
      <section className="mx-auto mt-24 max-w-[1440px] px-4 md:px-8">
        <ul className="shop-perks">
          {[0, 1, 2, 3].map((k) => (
            <li key={k} data-reveal style={{ ["--d" as string]: k * 120 }}>
              <svg viewBox="0 0 24 24" className="shop-perk-ic" fill="none" stroke="currentColor" strokeWidth="1.4">
                {[<path key="a" d="M2 7h11v9H2zM13 10h4l3 3v3h-7M6 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4ZM17 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z" />,
                  <path key="b" d="M4 12a8 8 0 1 0 2.3-5.6M4 4v4h4" />,
                  <path key="c" d="M12 3 5 6v5c0 4.5 3 8 7 10 4-2 7-5.5 7-10V6l-7-3ZM9 12l2 2 4-4" />,
                  <path key="d" d="M4 13v-1a8 8 0 0 1 16 0v1M4 13h3v5H4zM17 13h3v5h-3zM20 18c0 2-2 3-5 3h-2" />][k]}
              </svg>
              <div><p className="text-sm font-medium">{perks[k * 2]}</p><p className="text-xs text-ink-soft">{perks[k * 2 + 1]}</p></div>
            </li>
          ))}
        </ul>
      </section>

      {/* Mobil filtr varag'i */}
      <div className={`shop-sheet ${sheet ? "is-open" : ""}`} aria-hidden={!sheet}>
        <button type="button" className="shop-sheet-bg" onClick={() => setSheet(false)} aria-label={t.show} tabIndex={sheet ? 0 : -1} />
        <div className="shop-sheet-panel" data-lenis-prevent>
          <span className="mx-auto mb-5 block h-1 w-10 rounded-full bg-ink/15" />
          <div className="mb-5 flex items-center justify-between"><h2 className="text-[11px] font-semibold tracking-[0.25em] uppercase">{t.filters}</h2><button type="button" onClick={clear} className="text-[11px] text-ink-soft underline">{t.clear}</button></div>
          {filters}
          <button type="button" onClick={() => setSheet(false)} className="shop-btn is-fill mt-6 w-full justify-center">{t.show} · {list.length}</button>
        </div>
      </div>
      <LookBuilder items={items} locale={locale} t={tl} tm={tm} gender={f.gender === "kids" ? null : f.gender} onLook={onLook} />
    </main>
  );
}
