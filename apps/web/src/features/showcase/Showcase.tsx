"use client";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { formatMoney, type Locale, type Messages } from "@enzo/core/i18n";
import { cart } from "@/features/cart/store";
import type { ShowcaseItem } from "./repository";

type T = Messages["showcase"] & { addToCart: string; added: string; chooseSize: string };

const pad = (n: number) => String(n).padStart(2, "0");
const Chevron = ({ dir }: { dir: "l" | "r" }) => (
  <svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d={dir === "l" ? "M15 5l-7 7 7 7" : "M9 5l7 7-7 7"} />
  </svg>
);

// Ilgichdagi k-o'rindagi kiyimning joyi: oldingisi katta, orqadagilar diagonal bo'ylab kichrayib uzoqlashadi
function place(k: number, mobile: boolean) {
  if (k < 0) return { x: mobile ? -40 : -22, y: 12, s: 1.06, o: 0, z: 40 };
  const reach = mobile ? 58 : 60;
  const r = (n: number) => Math.round(n * 100) / 100; // server/klient float farqi gidratsiyani buzmasin
  return {
    x: r((mobile ? 36 : 32) + reach * (1 - Math.pow(0.7, k))),
    y: r((mobile ? 10 : 12) - 8 * (1 - Math.pow(0.7, k))),
    s: r(Math.pow(0.72, k) * 1000) / 1000,
    o: k > 5 ? 0 : r(1 - k * 0.13),
    z: 30 - k,
  };
}

export function Showcase({ items, t, locale }: { items: ShowcaseItem[]; t: T; locale: Locale }) {
  const clothes = items.filter((i) => i.kind === "clothing");
  const accessories = items.filter((i) => i.kind === "accessory");
  const [tab, setTab] = useState<"clothing" | "accessory">("clothing");
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState<ShowcaseItem | null>(null);
  const [mobile, setMobile] = useState(false);
  const stage = useRef<HTMLDivElement>(null);
  const lock = useRef(0);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const current = clothes[index];

  const go = useCallback((d: number) => setIndex((i) => Math.min(clothes.length - 1, Math.max(0, i + d))), [clothes.length]);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const on = () => setMobile(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);

  // G'ildirak: ilgich chetiga yetmaguncha sahifa o'rniga kiyimlarni suradi
  useEffect(() => {
    const el = stage.current;
    if (!el || open || tab !== "clothing") return;
    const onWheel = (e: WheelEvent) => {
      const d = Math.abs(e.deltaY) > Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
      if (Math.abs(d) < 4) return;
      const dir = d > 0 ? 1 : -1;
      const atEdge = (dir > 0 && index === clothes.length - 1) || (dir < 0 && index === 0);
      if (atEdge) return;
      // Faqat bo'lim ekranning markazida bo'lsa — aks holda sahifa odatdagidek aylanadi
      const box = el.getBoundingClientRect();
      if (box.top > innerHeight * 0.4 || box.bottom < innerHeight * 0.6) return;
      e.preventDefault();
      const now = performance.now();
      if (now - lock.current < 520) return;
      lock.current = now;
      go(dir);
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [index, clothes.length, go, open, tab]);

  // Mobilda bloklar ketma-ket turadi: ochilgan ko'rinish ekranga tushsin
  useEffect(() => {
    if (open && mobile) stage.current?.closest("section")?.scrollIntoView({ behavior: "smooth" });
  }, [open, mobile]);

  function onKey(e: React.KeyboardEvent) {
    if (open) { if (e.key === "Escape") setOpen(null); return; }
    if (tab !== "clothing") return;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") { e.preventDefault(); go(1); }
    if (e.key === "ArrowLeft" || e.key === "ArrowUp") { e.preventDefault(); go(-1); }
    if (e.key === "Enter" && current) setOpen(current);
  }

  // Tayoq ilgaklar orqali o'tadi: 0- va 6-o'rinlar bir chiziqda yotadi
  const a = place(0, mobile), b = place(6, mobile);
  const rail = (x: number) => Math.round((a.y + 1.2 + ((b.y - a.y) / (b.x - a.x)) * (x - a.x)) * 100) / 100;

  if (!current) return null;
  const total = tab === "clothing" ? clothes.length : accessories.length;

  return (
    <section aria-roledescription="carousel" aria-label={t.title} tabIndex={0} onKeyDown={onKey}
      className="showcase relative isolate overflow-hidden bg-[#e6e3dd] text-ink outline-none">
      <div className="mx-auto flex w-full max-w-[1400px] flex-wrap items-end justify-between gap-6 px-6 pt-16 md:px-12 md:pt-20">
        <div>
          <p className="eyebrow flex items-center gap-3 text-ink-soft"><span className="inline-block h-px w-8 bg-sage" />{t.eyebrow}</p>
          <h2 className="mt-4 font-display text-4xl leading-tight md:text-6xl">{t.title}</h2>
        </div>
        <div role="tablist" className="flex gap-1 rounded-full border border-ink/15 p-1 text-sm">
          {(["clothing", "accessory"] as const).map((k) => (
            <button key={k} role="tab" aria-selected={tab === k} onClick={() => { setTab(k); setOpen(null); }}
              className={`rounded-full px-5 py-2 transition duration-300 ${tab === k ? "bg-ink text-white" : "text-ink-soft hover:text-ink"}`}>
              {k === "clothing" ? t.clothing : t.accessory}
            </button>
          ))}
        </div>
      </div>

      <div className="relative mx-auto h-[min(860px,calc(100svh-4rem))] min-h-[640px] w-full max-w-[1400px] max-md:h-auto">
        {/* ——— Kiyimlar: ilgich ——— */}
        <div className={`absolute inset-0 grid transition duration-[900ms] ease-expo max-md:static md:grid-cols-[1.55fr_1fr]
          ${tab === "clothing" ? "" : "pointer-events-none opacity-0 max-md:hidden"}
          ${open ? "pointer-events-none -translate-x-[18%] opacity-0 max-md:hidden" : ""}`} aria-hidden={tab !== "clothing" || !!open}>
          <div ref={stage} className="sc-stage relative h-full overflow-hidden max-md:h-[50svh]"
            onTouchStart={(e) => { touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY }; }}
            onTouchEnd={(e) => {
              const s = touch.current; touch.current = null;
              if (!s) return;
              const dx = e.changedTouches[0].clientX - s.x;
              if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(e.changedTouches[0].clientY - s.y)) go(dx < 0 ? 1 : -1);
            }}>
            {/* Ilgich tayog'i: kiyim ilgaklaridan o'tuvchi diagonal chiziq */}
            <svg className="pointer-events-none absolute inset-0 size-full" preserveAspectRatio="none" viewBox="0 0 100 100" aria-hidden>
              <line x1="0" y1={rail(0)} x2="100" y2={rail(100)} stroke="#1c1b19" strokeOpacity="0.5" vectorEffect="non-scaling-stroke" style={{ strokeWidth: 2 }} />
            </svg>
            {clothes.map((it, i) => {
              const k = i - index;
              const p = place(k, mobile);
              return (
                <button key={it.slug} type="button" tabIndex={-1}
                  onClick={() => (k === 0 ? setOpen(it) : k > 0 && go(k))}
                  aria-label={it.title}
                  className="sc-item absolute left-0 top-0 origin-top"
                  style={{
                    transform: `translate3d(${p.x}cqw, ${p.y}cqh, 0) translateX(-50%) scale(${p.s})`,
                    opacity: p.o, zIndex: p.z,
                    filter: k > 0 ? `brightness(${(100 - k * 4) / 100}) saturate(${(100 - k * 8) / 100})` : undefined,
                    pointerEvents: p.o === 0 ? "none" : undefined,
                  }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={it.image} alt="" draggable={false} loading={k > 3 ? "lazy" : "eager"}
                    className={`sc-img block select-none ${k === 0 ? "sc-front" : ""}`} />
                </button>
              );
            })}
            <p className="absolute bottom-6 left-6 text-xs max-md:hidden tracking-[0.2em] text-ink-soft uppercase md:left-12">{t.hint}</p>
          </div>

          {/* Ma'lumot paneli */}
          <aside className="relative z-50 flex flex-col justify-center gap-6 px-6 pb-12 md:pr-12 md:pl-4">
            <div className="flex items-center justify-between">
              <p className="font-display text-5xl tabular-nums md:text-6xl">{pad(index + 1)}<span className="text-2xl text-ink-soft"> / {pad(total)}</span></p>
              <div className="flex gap-2">
                <button aria-label={t.prev} onClick={() => go(-1)} disabled={index === 0}
                  className="grid size-12 place-items-center rounded-full border border-ink/20 transition hover:bg-ink hover:text-white disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-ink"><Chevron dir="l" /></button>
                <button aria-label={t.next} onClick={() => go(1)} disabled={index === clothes.length - 1}
                  className="grid size-12 place-items-center rounded-full border border-ink/20 transition hover:bg-ink hover:text-white disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-ink"><Chevron dir="r" /></button>
              </div>
            </div>
            <div className="h-px w-full overflow-hidden bg-ink/10">
              <div className="h-full bg-ink transition-all duration-700 ease-expo" style={{ width: `${((index + 1) / total) * 100}%` }} />
            </div>
            <div key={current.slug} className="sc-info flex flex-col gap-5" aria-live="polite">
              <h3 className="font-display text-3xl leading-tight md:text-4xl">{current.title}</h3>
              <p className="max-w-md text-ink-soft">{current.description}</p>
              <Specs item={current} t={t} />
              <p className="text-xl">{formatMoney(current.price, locale)}</p>
              <button onClick={() => setOpen(current)}
                className="group inline-flex w-fit items-center gap-3 rounded-full bg-ink px-7 py-3.5 text-sm text-white transition hover:bg-sage">
                {t.details}<span className="transition group-hover:translate-x-1"><Chevron dir="r" /></span>
              </button>
            </div>
          </aside>
        </div>

        {/* ——— Aksessuarlar: to'r ——— */}
        <div className={`absolute inset-0 overflow-y-auto px-6 pt-10 pb-16 transition duration-700 ease-expo max-md:static md:px-12
          ${tab === "accessory" && !open ? "" : "pointer-events-none translate-y-6 opacity-0 max-md:hidden"}`} aria-hidden={tab !== "accessory" || !!open}>
          <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-3 lg:grid-cols-5">
            {accessories.map((it, i) => (
              <button key={it.slug} onClick={() => setOpen(it)} className="group text-left" style={{ transitionDelay: `${i * 60}ms` }}>
                <div className="aspect-square overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={it.image} alt={it.title} loading="lazy" className="size-full object-cover transition duration-700 ease-expo group-hover:scale-105" />
                </div>
                <p className="mt-4 text-xs tracking-[0.2em] text-ink-soft">{pad(i + 1)}</p>
                <p className="mt-1 font-serif text-lg">{it.title}</p>
                <p className="text-sm text-ink-soft">{formatMoney(it.price, locale)}</p>
              </button>
            ))}
          </div>
        </div>

        {/* ——— Batafsil ko'rinish ——— */}
        {open && <Detail key={open.slug} item={open} t={t} locale={locale} onBack={() => setOpen(null)} />}
      </div>
    </section>
  );
}

function Specs({ item, t }: { item: ShowcaseItem; t: T }) {
  const sizes = item.variants.filter((v) => v.size).map((v) => v.size);
  return (
    <dl className="grid grid-cols-[7rem_1fr] gap-y-3 border-t border-ink/10 pt-5 text-sm">
      <dt className="text-ink-soft">{t.material}</dt><dd>{item.material}</dd>
      <dt className="text-ink-soft">{t.color}</dt><dd>{item.color}</dd>
      <dt className="text-ink-soft">{t.size}</dt><dd>{sizes.length ? sizes.join(" · ") : t.oneSize}</dd>
    </dl>
  );
}

function Detail({ item, t, locale, onBack }: { item: ShowcaseItem; t: T; locale: Locale; onBack: () => void }) {
  const views = [item.body, item.image].filter(Boolean) as string[];
  const [view, setView] = useState(0);
  const [variant, setVariant] = useState(item.variants.length === 1 ? item.variants[0].id : null);
  const [added, setAdded] = useState(false);
  const v = item.variants.find((x) => x.id === variant);

  return (
    <div className="sc-detail absolute inset-0 z-50 grid gap-8 px-6 pt-8 pb-12 max-md:static md:grid-cols-[1.2fr_1fr] md:px-12">
      <div className="relative flex min-h-0 gap-4 max-md:flex-col-reverse">
        <div className="flex shrink-0 gap-3 md:flex-col">
          {views.map((src, i) => (
            <button key={src} onClick={() => setView(i)} aria-label={i === 0 && item.body ? t.onBody : t.item}
              className={`w-16 overflow-hidden border transition md:w-20 ${i === view ? "border-ink" : "border-transparent opacity-60 hover:opacity-100"}`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={src} alt="" className="aspect-[2/3] w-full object-cover" />
            </button>
          ))}
        </div>
        <div className="relative min-h-0 flex-1 overflow-hidden max-md:aspect-[2/3]">
          {views.map((src, i) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={src} src={src} alt={item.title}
              className={`absolute inset-0 size-full object-contain transition duration-700 ease-expo ${i === view ? "scale-100 opacity-100" : "scale-[1.03] opacity-0"}`} />
          ))}
          {item.body && view === 0 && <span className="absolute top-4 left-4 rounded-full bg-white/70 px-3 py-1 text-xs tracking-[0.15em] uppercase backdrop-blur">{t.onBody}</span>}
        </div>
      </div>

      <div className="flex flex-col justify-center gap-5">
        <button onClick={onBack} className="group flex w-fit items-center gap-2 text-sm text-ink-soft hover:text-ink">
          <span className="transition group-hover:-translate-x-1"><Chevron dir="l" /></span>{t.back}
        </button>
        <h3 className="font-display text-4xl leading-tight md:text-5xl">{item.title}</h3>
        <p className="max-w-md text-ink-soft">{item.description}</p>
        <Specs item={item} t={t} />
        <p className="text-2xl">{formatMoney(item.price, locale)}</p>
        {item.variants.length > 1 && (
          <div className="flex flex-wrap gap-2">
            {item.variants.map((x) => (
              <button key={x.id} disabled={x.stock === 0} onClick={() => { setVariant(x.id); setAdded(false); }}
                className={`min-w-12 rounded-full border px-4 py-2 text-sm transition disabled:opacity-30 ${x.id === variant ? "border-ink bg-ink text-white" : "border-ink/20 hover:border-ink"}`}>
                {x.size}
              </button>
            ))}
          </div>
        )}
        <div className="flex flex-wrap items-center gap-4">
          <button disabled={!v || v.stock === 0}
            onClick={() => { if (!v) return; cart.add({ variantId: v.id, slug: item.slug, title: item.title, size: v.size, price: item.price, image: item.image }); setAdded(true); }}
            className="rounded-full bg-ink px-8 py-3.5 text-sm text-white transition hover:bg-sage disabled:opacity-40 disabled:hover:bg-ink">
            {!v ? t.chooseSize : added ? t.added : t.addToCart}
          </button>
          <Link href={`/${locale}/p/${item.slug}`} className="link-underline pb-0.5 text-sm">{t.product}</Link>
        </div>
      </div>
    </div>
  );
}
