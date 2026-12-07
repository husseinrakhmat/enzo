"use client";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { formatMoney, type Locale, type Messages } from "@enzo/core/i18n";
import { cart } from "@/features/cart/store";
import type { ShowcaseItem } from "./repository";

type T = Messages["showcase"] & { addToCart: string; added: string; chooseSize: string };

const pad = (n: number) => String(n).padStart(2, "0");
const r1 = (n: number) => Math.round(n * 10) / 10; // server/klient float farqi gidratsiyani buzmasin

const Arrow = ({ dir, className = "w-10" }: { dir: "l" | "r" | "ne"; className?: string }) => (
  <svg className={`${className} h-3`} viewBox={dir === "ne" ? "0 0 12 12" : "0 0 40 12"} fill="none" stroke="currentColor" strokeWidth="1">
    <path d={dir === "l" ? "M40 6H1m5-5L1 6l5 5" : dir === "r" ? "M0 6h39m-5-5 5 5-5 5" : "M1 11 11 1M4 1h7v7"} />
  </svg>
);

// ——— 3D sahna geometriyasi ———
// Tayoq dunyoda o'ngga va chuqurlikka (−z) ketadi; perspektiva nuqtasi o'ng-pastda bo'lgani uchun
// ekranda u namunadagidek pastga-o'ngga tushadi, orqadagi kiyimlar yonboshidan zich ko'rinadi.
function scene(W: number, H: number, mobile: boolean) {
  const w = mobile ? Math.min(W * 0.72, H * 0.8) : Math.min(W * 0.56, H * 0.78);
  return {
    w,
    x0: W * (mobile ? 0.36 : 0.33),
    y0: H * 0.05,
    p: W * (mobile ? 1.6 : 1.25),
    ox: W * 1.02,
    oy: H * (mobile ? 0.62 : 0.58),
    sx: W * 0.013,
    sz: W * (mobile ? 0.12 : 0.085),
    gap: 1.15, // oldingi kiyim tayoqdan tortib olingan: birinchi orqadagisigacha masofa
  };
}
type Scene = ReturnType<typeof scene>;
const hookT = (k: number, s: Scene) => (k === 0 ? 0 : k < 0 ? -2.4 : s.gap + (k - 1));
function project(s: Scene, x: number, y: number, z: number) {
  const f = s.p / (s.p - z);
  return [s.ox + (x - s.ox) * f, s.oy + (y - s.oy) * f];
}

export function Showcase({ items, t, locale }: { items: ShowcaseItem[]; t: T; locale: Locale }) {
  const clothes = items.filter((i) => i.kind === "clothing");
  const accessories = items.filter((i) => i.kind === "accessory");
  const [tab, setTab] = useState<"clothing" | "accessory">("clothing");
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState<ShowcaseItem | null>(null);
  const [size, setSize] = useState({ w: 860, h: 760, mobile: false });
  const stage = useRef<HTMLDivElement>(null);
  const lock = useRef(0);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const current = clothes[index];

  const go = useCallback((d: number) => setIndex((i) => Math.min(clothes.length - 1, Math.max(0, i + d))), [clothes.length]);

  // Sahna o'lchami: barcha 3D hisoblar pikselda
  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => {
      const { width, height } = e.contentRect;
      if (width > 0) setSize({ w: Math.round(width), h: Math.round(height), mobile: window.innerWidth < 768 });
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // G'ildirak: bo'lim ekran markazida bo'lsa, ilgich chetiga yetmaguncha kiyimlarni suradi
  useEffect(() => {
    const el = stage.current;
    if (!el || open || tab !== "clothing") return;
    const onWheel = (e: WheelEvent) => {
      const d = Math.abs(e.deltaY) > Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
      if (Math.abs(d) < 4) return;
      const dir = d > 0 ? 1 : -1;
      if ((dir > 0 && index === clothes.length - 1) || (dir < 0 && index === 0)) return;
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
    if (open && size.mobile) stage.current?.closest("section")?.scrollIntoView({ behavior: "smooth" });
  }, [open, size.mobile]);

  function onKey(e: React.KeyboardEvent) {
    if (open) { if (e.key === "Escape") setOpen(null); return; }
    if (tab !== "clothing") return;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") { e.preventDefault(); go(1); }
    if (e.key === "ArrowLeft" || e.key === "ArrowUp") { e.preventDefault(); go(-1); }
    if (e.key === "Enter" && current) setOpen(current);
  }

  if (!current) return null;
  const total = clothes.length;
  const s = scene(size.w, size.h, size.mobile);
  // Tayoq: oldingi kiyim ilgagidan o'tib, chap-yuqoriga (tomoshabinga) va o'ng-pastga (chuqurlikka) cho'ziladi
  const railY = s.y0 + s.w * 0.012;
  const [ax, ay] = project(s, s.x0 - 2.2 * s.sx, railY, 2.2 * s.sz);
  const [bx, by] = project(s, s.x0 + 16 * s.sx, railY, -16 * s.sz);

  return (
    <section aria-roledescription="carousel" aria-label={t.title} tabIndex={0} onKeyDown={onKey}
      className="showcase relative isolate overflow-hidden text-ink outline-none">
      <div className="relative mx-auto h-[min(900px,calc(100svh-7rem))] min-h-[620px] w-full max-w-[1500px] max-md:h-auto">
        {/* Tablar: namunadagi CLOTHING / ACCESSORY */}
        <div role="tablist" className="absolute top-8 right-6 z-[70] flex gap-8 max-md:static max-md:justify-end max-md:px-6 max-md:pt-6 text-[11px] tracking-[0.25em] uppercase md:right-12">
          {(["clothing", "accessory"] as const).map((k) => (
            <button key={k} role="tab" aria-selected={tab === k} onClick={() => { setTab(k); setOpen(null); }} style={{ textTransform: "uppercase" }}
              className={`border-b pb-1 transition ${tab === k ? "border-ink text-ink" : "border-transparent text-ink-soft hover:text-ink"}`}>
              {k === "clothing" ? t.clothing : t.accessory}
            </button>
          ))}
        </div>

        {/* ——— Kiyimlar: 3D ilgich ——— */}
        <div className={`absolute inset-0 grid transition duration-[900ms] ease-expo max-md:static md:grid-cols-[1.7fr_1fr]
          ${tab === "clothing" ? "" : "pointer-events-none opacity-0 max-md:hidden"}
          ${open ? "pointer-events-none -translate-x-[18%] opacity-0 max-md:hidden" : ""}`} aria-hidden={tab !== "clothing" || !!open}>
          <div ref={stage} className="relative h-full overflow-hidden max-md:h-[56svh]"
            data-lenis-prevent-wheel="" /* Lenis bu yerda g'ildirakni olmaydi: chetda brauzerning o'zi aylantiradi */
            style={{ perspective: `${r1(s.p)}px`, perspectiveOrigin: `${r1(s.ox)}px ${r1(s.oy)}px` }}
            onTouchStart={(e) => { touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY }; }}
            onTouchEnd={(e) => {
              const st = touch.current; touch.current = null;
              if (!st) return;
              const dx = e.changedTouches[0].clientX - st.x;
              if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(e.changedTouches[0].clientY - st.y)) go(dx < 0 ? 1 : -1);
            }}>
            {/* Metall tayoq */}
            <svg className="pointer-events-none absolute inset-0 size-full overflow-visible" aria-hidden>
              <defs>
                <linearGradient id="sc-rod" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0" stopColor="#8d8a85" /><stop offset="0.5" stopColor="#4a4844" /><stop offset="1" stopColor="#6d6a65" stopOpacity="0.7" />
                </linearGradient>
              </defs>
              <line x1={r1(ax)} y1={r1(ay)} x2={r1(bx)} y2={r1(by)} stroke="url(#sc-rod)" strokeWidth="3.5" strokeLinecap="round" />
            </svg>
            {clothes.map((it, i) => {
              const k = i - index;
              const tk = hookT(k, s);
              const back = k > 0;
              const x = s.x0 + tk * s.sx + (k < 0 ? -s.w * 0.9 : 0);
              const z = -tk * s.sz;
              return (
                <button key={it.slug} type="button" tabIndex={-1}
                  onClick={() => { if (k < 0) return; setIndex(i); setOpen(it); }}
                  aria-label={it.title}
                  className="sc-item absolute left-0 top-0"
                  style={{
                    transform: `translate3d(${r1(x)}px, ${r1(s.y0)}px, ${r1(z)}px) translateX(-50%) rotateY(${back ? 64 : 0}deg)`,
                    opacity: k < 0 || k > 10 ? 0 : 1,
                    zIndex: 40 - k,
                    filter: back ? `brightness(${(100 - Math.min(k, 8) * 2.5) / 100})` : undefined,
                    pointerEvents: k < 0 ? "none" : undefined,
                  }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={it.image} alt="" draggable={false} loading={k > 6 ? "lazy" : "eager"} style={{ width: r1(s.w) }}
                    className={`sc-img block select-none ${k === 0 ? "sc-front" : ""}`} />
                </button>
              );
            })}

            {/* Chap vertikal ko'rsatkich: 01 | 11 */}
            <div className="absolute top-1/2 left-6 z-50 flex -translate-y-1/2 flex-col items-center gap-3 text-[11px] tracking-[0.15em] text-ink-soft tabular-nums max-md:hidden md:left-10">
              <span>{pad(index + 1)}</span>
              <span className="relative h-16 w-px bg-ink/15">
                <span className="absolute top-0 left-0 w-px bg-ink transition-all duration-700 ease-expo" style={{ height: `${((index + 1) / total) * 100}%` }} />
              </span>
              <span>{pad(total)}</span>
            </div>
            <p className="absolute bottom-6 left-6 z-50 text-[10px] tracking-[0.3em] text-ink-soft uppercase md:left-10">ENZO · {t.eyebrow} · 26</p>
          </div>

          {/* Ma'lumot paneli */}
          <aside className="relative z-50 flex flex-col justify-center px-6 pb-10 md:pr-12 md:pl-2">
            <div key={current.slug} className="sc-info flex flex-col" aria-live="polite">
              <p className="text-[11px] tracking-[0.2em] text-ink-soft tabular-nums">{pad(index + 1)} / {pad(total)}</p>
              <h3 className="mt-5 font-display text-3xl font-light tracking-[0.14em] uppercase md:text-[2.6rem] md:leading-tight">{current.title}</h3>
              <span className="mt-6 block h-px w-6 bg-ink/50" />
              <p className="mt-6 max-w-sm text-sm leading-relaxed text-ink-soft">{current.description}</p>
              <Specs item={current} t={t} locale={locale} />
              <button onClick={() => setOpen(current)}
                className="group mt-9 flex w-fit items-center gap-3 border-b border-ink/40 pb-1.5 text-[11px] tracking-[0.25em] uppercase transition hover:border-ink">
                {t.details}<span className="transition duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"><Arrow dir="ne" className="w-3" /></span>
              </button>
            </div>
            <div className="mt-12 flex items-center justify-between md:absolute md:right-12 md:bottom-10 md:left-2">
              <button aria-label={t.prev} onClick={() => go(-1)} disabled={index === 0} className="p-2 transition hover:-translate-x-1 disabled:opacity-25"><Arrow dir="l" /></button>
              <span className="text-[11px] tracking-[0.2em] tabular-nums">{pad(index + 1)} / {pad(total)}</span>
              <button aria-label={t.next} onClick={() => go(1)} disabled={index === total - 1} className="p-2 transition hover:translate-x-1 disabled:opacity-25"><Arrow dir="r" /></button>
            </div>
          </aside>
        </div>

        {/* ——— Aksessuarlar: to'r ——— */}
        <div className={`absolute inset-0 overflow-y-auto px-6 pt-24 pb-16 transition duration-700 ease-expo max-md:static md:px-12
          ${tab === "accessory" && !open ? "" : "pointer-events-none translate-y-6 opacity-0 max-md:hidden"}`} aria-hidden={tab !== "accessory" || !!open}>
          <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-3 lg:grid-cols-5">
            {accessories.map((it, i) => (
              <button key={it.slug} onClick={() => setOpen(it)} className="group text-left">
                <div className="aspect-square overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={it.image} alt={it.title} loading="lazy" className="size-full object-cover transition duration-700 ease-expo group-hover:scale-105" />
                </div>
                <p className="mt-4 text-[11px] tracking-[0.2em] text-ink-soft">{pad(i + 1)} / {pad(accessories.length)}</p>
                <p className="mt-1 text-sm tracking-[0.14em] uppercase">{it.title}</p>
                <p className="mt-1 text-sm text-ink-soft">{formatMoney(it.price, locale)}</p>
              </button>
            ))}
          </div>
        </div>

        {/* ——— Batafsil ko'rinish ——— */}
        {open && (() => {
          const list = open.kind === "clothing" ? clothes : accessories;
          const at = list.findIndex((x) => x.slug === open.slug);
          const step = (d: number) => { const n = list[at + d]; if (!n) return; setOpen(n); if (n.kind === "clothing") setIndex(at + d); };
          return <Detail key={open.slug} item={open} t={t} locale={locale} at={at} count={list.length} onStep={step} onBack={() => setOpen(null)} />;
        })()}
      </div>
    </section>
  );
}

function Specs({ item, t, locale }: { item: ShowcaseItem; t: T; locale: Locale }) {
  const sizes = item.variants.filter((v) => v.size).map((v) => v.size);
  const row = "grid grid-cols-[8rem_1fr] gap-4";
  return (
    <dl className="mt-9 flex flex-col gap-3 text-[11px] tracking-[0.18em] uppercase">
      <div className={row}><dt className="text-ink-soft">{t.material}</dt><dd>{item.material}</dd></div>
      <div className={row}><dt className="text-ink-soft">{t.color}</dt><dd>{item.color}</dd></div>
      <div className={row}><dt className="text-ink-soft">{t.size}</dt><dd>{sizes.length ? sizes.join(" / ") : t.oneSize}</dd></div>
      <div className={row}><dt className="text-ink-soft">{t.price}</dt><dd>{formatMoney(item.price, locale)}</dd></div>
    </dl>
  );
}

function Detail({ item, t, locale, at, count, onStep, onBack }: { item: ShowcaseItem; t: T; locale: Locale; at: number; count: number; onStep: (d: number) => void; onBack: () => void }) {
  const views = [item.body, item.image].filter(Boolean) as string[];
  const [view, setView] = useState(0);
  const [variant, setVariant] = useState(item.variants.length === 1 ? item.variants[0].id : null);
  const [added, setAdded] = useState(false);
  const v = item.variants.find((x) => x.id === variant);
  const hanging = item.kind === "clothing";

  return (
    <div className="sc-detail absolute inset-0 z-50 grid gap-8 px-6 pt-20 pb-24 max-md:static max-md:pb-10 md:grid-cols-[1.25fr_1fr_0.9fr] md:gap-10 md:px-12">
      {/* Chap: tanlangan kiyim ilgichda */}
      <div className="relative min-h-0 max-md:aspect-[4/5]">
        {hanging && (
          <svg className="pointer-events-none absolute inset-0 size-full overflow-visible max-md:hidden" aria-hidden>
            <line x1="12%" y1="-12%" x2="100%" y2="18%" stroke="#6d6a65" strokeWidth="3" strokeLinecap="round" />
          </svg>
        )}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={item.image} alt={item.title} className={`sc-front absolute inset-0 size-full object-contain ${hanging ? "object-top" : ""}`}
          style={{ filter: "drop-shadow(-14px 22px 22px rgb(40 32 24 / 0.13))" }} />
      </div>

      {/* O'rta: tavsif */}
      <div className="sc-info flex flex-col justify-center">
        <p className="text-[11px] tracking-[0.2em] text-ink-soft tabular-nums">{pad(at + 1)} / {pad(count)}</p>
        <h3 className="mt-5 font-display text-3xl font-light tracking-[0.14em] uppercase md:text-[2.2rem] md:leading-tight">{item.title}</h3>
        <span className="mt-6 block h-px w-6 bg-ink/50" />
        <p className="mt-6 max-w-sm text-sm leading-relaxed text-ink-soft">{item.description}</p>
        <Specs item={item} t={t} locale={locale} />
        {item.variants.length > 1 && (
          <div className="mt-8 flex flex-wrap gap-2">
            {item.variants.map((x) => (
              <button key={x.id} disabled={x.stock === 0} onClick={() => { setVariant(x.id); setAdded(false); }}
                className={`min-w-11 border px-3 py-2 text-[11px] tracking-[0.15em] transition disabled:opacity-30 ${x.id === variant ? "border-ink bg-ink text-white" : "border-ink/25 hover:border-ink"}`}>
                {x.size}
              </button>
            ))}
          </div>
        )}
        <div className="mt-6 flex flex-wrap items-center gap-6">
          <button disabled={!v || v.stock === 0}
            onClick={() => { if (!v) return; cart.add({ variantId: v.id, slug: item.slug, title: item.title, size: v.size, price: item.price, image: item.image }); setAdded(true); }}
            className="bg-ink px-7 py-3.5 text-[11px] tracking-[0.25em] text-white uppercase transition hover:bg-sage disabled:opacity-40 disabled:hover:bg-ink">
            {!v ? t.chooseSize : added ? t.added : t.addToCart}
          </button>
          <Link href={`/${locale}/p/${item.slug}`} className="group flex items-center gap-2 border-b border-ink/40 pb-1 text-[11px] tracking-[0.25em] uppercase hover:border-ink">
            {t.product}<Arrow dir="ne" className="w-3" />
          </Link>
        </div>
      </div>

      {/* O'ng: kiyimda ko'rinishi */}
      <div className="flex min-h-0 flex-col">
        <button onClick={onBack} className="group mb-6 flex items-center gap-3 self-end text-[10px] tracking-[0.25em] text-ink-soft uppercase hover:text-ink">
          {t.back}<span className="text-base leading-none transition group-hover:rotate-90">×</span>
        </button>
        <div className="flex items-center justify-between border-b border-ink/15 text-[10px] tracking-[0.25em] uppercase">
          {views.map((src, i) => (
            <button key={src} onClick={() => setView(i)}
              className={`-mb-px border-b pb-2 transition ${i === view ? "border-ink text-ink" : "border-transparent text-ink-soft hover:text-ink"}`}>
              {i === 0 && item.body ? t.onBody : t.item}
            </button>
          ))}
          <span className="pb-2 text-ink-soft tabular-nums">{pad(view + 1)} / {pad(views.length)}</span>
        </div>
        <div className="relative mt-4 min-h-0 flex-1 overflow-hidden bg-[#e4e1dc] max-md:aspect-[2/3]">
          {views.map((src, i) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={src} src={src} alt={item.title}
              className={`absolute inset-0 size-full transition duration-700 ease-expo ${src === item.body ? "object-cover" : "object-contain p-6"} ${i === view ? "scale-100 opacity-100" : "scale-[1.03] opacity-0"}`} />
          ))}
        </div>
      </div>

      {/* Pastki strelkalar */}
      <div className="flex items-center justify-between md:absolute md:right-12 md:bottom-8 md:left-[calc(48px+(100%-96px)*0.3)]">
        <button aria-label={t.prev} onClick={() => onStep(-1)} disabled={at === 0} className="p-2 transition hover:-translate-x-1 disabled:opacity-25"><Arrow dir="l" /></button>
        <span className="text-[11px] tracking-[0.2em] tabular-nums">{pad(at + 1)} / {pad(count)}</span>
        <button aria-label={t.next} onClick={() => onStep(1)} disabled={at === count - 1} className="p-2 transition hover:translate-x-1 disabled:opacity-25"><Arrow dir="r" /></button>
      </div>
    </div>
  );
}
