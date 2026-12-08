"use client";
import Link from "next/link";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { formatMoney, type Locale, type Messages } from "@enzo/core/i18n";
import { Letters, Seg, css, useExit } from "@/features/looks/fx";
import type { Rail as RailData, RailItem } from "./rail";

type T = Messages["auth"]["rail"];
const pad = (n: number) => String(n).padStart(2, "0");
const still = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Yaqindan ko'rish: kiyim ilgichdagi joyidan markazga "uchib" keladi (FLIP), old/orqa 3D aylanadi */
function Focus({ items, at, from, t, locale, onNav, onClose }: {
  items: RailItem[]; at: number; from: DOMRect | null; t: T; locale: Locale; onNav: (d: number) => void; onClose: () => void;
}) {
  const it = items[at];
  const [side, setSide] = useState<"f" | "b">("f");
  const [out, close] = useExit(onClose, 420);
  const fly = useRef<HTMLDivElement>(null);

  // FLIP: birinchi kadrda ilgichdagi o'lcham va joyda turadi, keyin o'z o'rniga suzib keladi
  useLayoutEffect(() => {
    const el = fly.current;
    if (!el || !from || still()) return;
    const to = el.getBoundingClientRect();
    const s = from.height / to.height;
    el.style.transition = "none";
    el.style.transform = `translate(${from.left + from.width / 2 - (to.left + to.width / 2)}px, ${from.top - to.top}px) scale(${s})`;
    el.getBoundingClientRect();
    el.style.transition = "";
    el.style.transform = "";
  }, [from]);

  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") { setSide("f"); onNav(1); }
      if (e.key === "ArrowLeft") { setSide("f"); onNav(-1); }
    };
    addEventListener("keydown", key);
    return () => removeEventListener("keydown", key);
  });

  return (
    <div className={`ar-focus ${out ? "is-out" : ""}`} role="dialog" aria-modal aria-label={it.title}>
      <button type="button" className="ar-veil" onClick={close} aria-label={t.close} />
      <button type="button" onClick={close} className="ar-close"><span>{t.close}</span><i aria-hidden /></button>
      <div ref={fly} className="ar-fly">
        <div className={`ar-flip ${side === "b" ? "is-b" : ""}`} key={it.slug}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={it.image} alt={it.title} className="ar-face" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          {it.back && <img src={it.back} alt="" className="ar-face ar-face-b" />}
        </div>
        <span className="ar-floor" aria-hidden />
      </div>
      <div className="ar-meta" key={it.slug}>
        <p className="ar-count">{pad(at + 1)} / {pad(items.length)}</p>
        <h3 className="font-display text-2xl md:text-3xl"><Letters text={it.title} delay={120} /></h3>
        <p className="mt-1 text-sm text-ink-soft">
          {it.color && <>{it.color} · </>}
          <span className="tabular-nums text-ink">{formatMoney(it.price, locale)}</span>
          {it.compare && <s className="ml-2 tabular-nums opacity-60">{formatMoney(it.compare, locale)}</s>}
        </p>
        <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
          {it.back && <Seg className="ar-seg" label={t.front} value={side} onChange={setSide} options={[{ k: "f", label: t.front }, { k: "b", label: t.back }]} />}
          <Link href={`/${locale}/p/${it.slug}`} className="ar-link">{t.view}<i aria-hidden>↗</i></Link>
        </div>
      </div>
      <button type="button" className="ar-nav ar-prev" onClick={() => { setSide("f"); onNav(-1); }} aria-label="←"><span aria-hidden>←</span></button>
      <button type="button" className="ar-nav ar-next" onClick={() => { setSide("f"); onNav(1); }} aria-label="→"><span aria-hidden>→</span></button>
    </div>
  );
}

/**
 * Login ilgichi: kiyimlar yonboshlab osilgan, kursor kelsa — old tomoniga buriladi va qo'shnilarini suradi.
 * Bosilsa — yaqindan ko'rish. `tour` — o'zi bittalab aylanib chiqadi (ro'yxatdan o'tishdagi tanishtiruv).
 */
export function Rail({ rail, t, locale, tour = false, onTourEnd }: { rail: RailData; t: T; locale: Locale; tour?: boolean; onTourEnd?: () => void }) {
  const { items } = rail;
  const [on, setOn] = useState<number | null>(null);
  const [auto, setAuto] = useState(true);
  const [focus, setFocus] = useState<{ at: number; from: DOMRect | null } | null>(null);
  const rack = useRef<HTMLUListElement>(null);
  const season = t.seasons.split("|")[rail.season];

  // Avtomatik "kursor": kiyimlarni navbat bilan buradi; foydalanuvchi aralashsa to'xtaydi
  useEffect(() => {
    if (!auto || focus || !items.length) return;
    const ms = tour ? 900 : 2200;
    let k = -1;
    const id = setInterval(() => {
      k += 1;
      if (tour && k >= items.length) { clearInterval(id); setOn(null); onTourEnd?.(); return; }
      setOn(k % items.length);
      const el = rack.current?.children[k % items.length] as HTMLElement | undefined;
      if (el && rack.current && rack.current.scrollWidth > rack.current.clientWidth) rack.current.scrollTo({ left: el.offsetLeft - rack.current.clientWidth / 2, behavior: "smooth" });
    }, ms);
    return () => clearInterval(id);
  }, [auto, focus, tour, items.length, onTourEnd]);

  // Kursor ketgach — ilgich yana markazga qaytadi
  useEffect(() => {
    const r = rack.current;
    if (on === null && r) r.scrollTo({ left: (r.scrollWidth - r.clientWidth) / 2, behavior: "smooth" });
  }, [on]);

  const open = (i: number, el: HTMLElement | null) => {
    setAuto(false);
    setFocus({ at: i, from: el?.querySelector("img")?.getBoundingClientRect() ?? null });
  };
  if (!items.length) return null;
  const cur = items[on ?? 0];

  return (
    <section className={`ar ${focus ? "ar-dim" : ""} ${tour ? "is-tour" : ""}`} aria-label={t.eyebrow}>
      <header className="ar-head">
        <p className="ar-eyebrow"><span>{t.eyebrow}</span><i aria-hidden />{t.collection.replace("{s}", season)} · {rail.year}</p>
      </header>
      <div className="ar-stage">
        <span className="ar-rod" aria-hidden><i /><i /></span>
        <ul ref={rack} className="ar-rack" onPointerLeave={() => setOn(null)}>
          {items.map((it, i) => (
            <li key={it.slug} className={`ar-slot ${on === i ? "is-on" : ""}`} style={css({ "--i": i, "--hex": it.hex })}>
              <button type="button" className="ar-g" aria-label={it.title}
                onPointerEnter={(e) => { if (e.pointerType === "mouse") { setAuto(false); setOn(i); } }}
                onFocus={() => { setAuto(false); setOn(i); }}
                onClick={(e) => open(i, e.currentTarget)}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={it.image} alt="" draggable={false} loading={i < 6 ? "eager" : "lazy"} />
              </button>
            </li>
          ))}
        </ul>
      </div>
      <div className="ar-cap" aria-live="polite">
        {on === null ? (
          <p className="ar-hint" key="hint">{t.hint}</p>
        ) : (
          <p key={cur.slug} className="ar-now">
            <span className="font-serif text-lg text-ink">{cur.title}</span>
            <span className="tabular-nums">{formatMoney(cur.price, locale)}</span>
          </p>
        )}
      </div>
      {focus && (
        <Focus items={items} at={focus.at} from={focus.from} t={t} locale={locale}
          onNav={(d) => setFocus({ at: (focus.at + d + items.length) % items.length, from: null })}
          onClose={() => setFocus(null)} />
      )}
    </section>
  );
}
