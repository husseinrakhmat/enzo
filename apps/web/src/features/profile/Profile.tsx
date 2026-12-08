"use client";
import Link from "next/link";
import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { formatMoney, type Locale, type Messages } from "@enzo/core/i18n";
import { Odometer } from "@/features/cart/Odometer";
import { MyMannequin } from "@/features/mannequin/MyMannequin";
import { useWish } from "@/features/shop/wish";
import { updateProfileAction } from "./actions";
import { FIT_KEY, SIZES, sizeOf, type Fit } from "./fit";

/*
  Profil — "shaxsiy atelye":
  1) yengdan sirg'alib chiqadigan 3D a'zolik kartasi (egiladi, bosilsa aylanadi), ism ip bilan "tikiladi"
  2) arqonda tebranib tushadigan narx yorliqlari (statistika)
  3) o'raladigan o'lchov lentasi — belgilarni surib o'lcham hisoblanadi
  4) printerdan chiqayotgandek cheklar (so'nggi buyurtmalar)
  5) qo'lda ushlangan kartalardek yoyiladigan sevimlilar
*/
export type ProfileData = {
  id: string | null; name: string | null; phone: string | null; since: string | null;
  orders: { id: string; status: string; delivery: string | null; total: number; at: string; items: { title: string; size: string | null; quantity: number }[] }[];
  count: number; spent: number;
};
type T = Messages["profile"];
type ShopLite = { slug: string; title: string; image: string; price: number };

const ME_KEY = "enzo:me:v1";
const TAPE = [50, 130];
const STAGE: Record<string, number> = { shipped: 2, picked_up: 2, on_the_way: 2, delivered: 3 };
const v = (o: Record<string, string | number>) => o as CSSProperties;
// server va brauzer ICU farqi gidratatsiyani buzmasligi uchun sanani qo'lda formatlaymiz (Toshkent, UTC+5)
const ymd = (iso: string) => { const d = new Date(new Date(iso).getTime() + 5 * 3600e3); return [d.getUTCDate(), d.getUTCMonth() + 1, d.getUTCFullYear()].map((n) => String(n).padStart(2, "0")); };


/** ekranga kirganini bir marta bildiradi */
function useSeen<E extends Element>() {
  const ref = useRef<E>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (setSeen(true), io.disconnect()), { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return [ref, seen] as const;
}

function Count({ to, on }: { to: number; on: boolean }) {
  const el = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    if (!on || !el.current) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { el.current.textContent = String(to); return; }
    const t0 = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const k = Math.min(1, (now - t0) / 1100);
      if (el.current) el.current.textContent = String(Math.round(to * (1 - Math.pow(1 - k, 3))));
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [to, on]);
  return <span ref={el}>0</span>;
}

/** Ism — ignaning orqasidan tikilib chiqadi (shtrixli kontur + keyin to'ladigan rang) */
function Stitched({ text }: { text: string }) {
  const ref = useRef<SVGTextElement>(null);
  const [box, setBox] = useState({ x: 0, y: 0, w: 600, h: 120 });
  useLayoutEffect(() => {
    const b = ref.current?.getBBox();
    if (b && b.width) setBox({ x: b.x - 6, y: b.y - 4, w: b.width + 12, h: b.height + 8 });
  }, [text]);
  return (
    <svg className="pf-sign" viewBox={`${box.x} ${box.y} ${box.w} ${box.h}`} style={v({ "--sw": box.w })} role="img" aria-label={text}>
      <defs><clipPath id="pf-sign-clip"><rect className="pf-sign-rect" x={box.x} y={box.y} width={box.w} height={box.h} /></clipPath></defs>
      <text ref={ref} x="0" y="96" className="pf-sign-fill">{text}</text>
      <text x="0" y="96" className="pf-sign-stitch" clipPath="url(#pf-sign-clip)">{text}</text>
      <circle className="pf-sign-needle" cx={box.x} cy={box.y + box.h * 0.62} r="5" />
    </svg>
  );
}

function AtelierCard({ name, no, since, size, fit, t }: { name: string; no: string; since: string; size: string; fit: Fit; t: T }) {
  const card = useRef<HTMLButtonElement>(null);
  const [flip, setFlip] = useState(false);
  const dims = t.dims.split("|");
  const tilt = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || !card.current) return;
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    card.current.style.setProperty("--rx", `${(0.5 - y) * 16}deg`);
    card.current.style.setProperty("--ry", `${(x - 0.5) * 22}deg`);
    card.current.style.setProperty("--mx", `${x * 100}%`);
    card.current.style.setProperty("--my", `${y * 100}%`);
  };
  const rest = () => { card.current?.style.setProperty("--rx", "0deg"); card.current?.style.setProperty("--ry", "0deg"); };
  return (
    <div className="pf-stage" onPointerMove={tilt} onPointerLeave={rest}>
      <div className="pf-emerge">
        <button type="button" ref={card} className={`pf-card ${flip ? "is-flip" : ""}`} onClick={() => setFlip((f) => !f)} aria-pressed={flip} aria-label={t.flip}>
          <span className="pf-face pf-front">
            <span className="pf-holo" />
            <span className="flex items-start justify-between">
              <span className="pf-logo">ENZO</span>
              <span className="pf-tier">{t.member}</span>
            </span>
            <span className="pf-chip"><i /><i /><i /></span>
            <span className="pf-cardname">{name}</span>
            <span className="pf-meta"><span><small>{t.no}</small>{no}</span><span><small>{t.since}</small>{since}</span></span>
          </span>
          <span className="pf-face pf-back">
            <span className="pf-band" />
            <span className="pf-backsize"><small>{t.size}</small><b>{size}</b></span>
            <span className="pf-backdims">
              {[fit.h, fit.c, fit.w, fit.p].map((x, k) => <span key={k}><small>{dims[k]}</small>{x}</span>)}
            </span>
            <span className="pf-barcode" aria-hidden />
          </span>
        </button>
      </div>
      <div className="pf-sleeve" aria-hidden><span>ENZO · ATELIER</span></div>
      <p className="pf-hint">{t.flip}</p>
    </div>
  );
}

function Sec({ n, label, children, className = "" }: { n: number; label: string; children: ReactNode; className?: string }) {
  return (
    <section data-reveal="unfold" className={`pf-sec ${className}`} suppressHydrationWarning>
      <p className="pf-label"><span>{String(n).padStart(2, "0")}.</span>{label}</p>
      {children}
    </section>
  );
}

function Tags({ items }: { items: { k: string; node: ReactNode }[] }) {
  return (
    <ul className="pf-tags">
      {items.map((x, k) => (
        <li key={k} className="pf-tagwrap" style={v({ "--k": k })}>
          <span className="pf-string" />
          <div className="pf-tag" tabIndex={0}>
            <span className="pf-hole" />
            <span className="pf-tagv">{x.node}</span>
            <span className="pf-tagk">{x.k}</span>
          </div>
        </li>
      ))}
    </ul>
  );
}

function Tape({ fit, set, t }: { fit: Fit; set: (f: Fit) => void; t: T }) {
  const dims = t.dims.split("|");
  const fits = t.fits.split("|");
  const pos = (x: number) => `${((x - TAPE[0]) / (TAPE[1] - TAPE[0])) * 100}%`;
  const keys = ["h", "c", "w", "p"] as const;
  const rng: Record<(typeof keys)[number], [number, number]> = { h: [140, 205], c: [70, 125], w: [55, 115], p: [75, 130] };
  const size = sizeOf(fit);
  return (
    <div className="pf-fit">
      <div className="pf-tapebox">
        <div className="pf-tape">
          <div className="pf-tapein">
            {Array.from({ length: 9 }, (_, k) => <span key={k} className="pf-num" style={{ left: pos(TAPE[0] + k * 10) }}>{TAPE[0] + k * 10}</span>)}
            {(["c", "w", "p"] as const).map((k, i) => (
              <span key={k} className="pf-pin" style={v({ left: pos(fit[k]), "--i": i })}><b>{dims[i + 1]}<i>{fit[k]}</i></b></span>
            ))}
          </div>
          <span className="pf-roll" aria-hidden />
        </div>
      </div>
      <div className="pf-fitgrid">
        <div className="grid gap-5">
          {keys.map((k, i) => (
            <label key={k} className="pf-range" style={v({ "--k": i, "--p": (fit[k] - rng[k][0]) / (rng[k][1] - rng[k][0]) })}>
              <span className="flex justify-between text-xs tracking-[0.14em] uppercase"><span>{dims[i]}</span><span className="tabular-nums">{fit[k]} {t.cm}</span></span>
              <input type="range" min={rng[k][0]} max={rng[k][1]} value={fit[k]} onChange={(e) => set({ ...fit, [k]: Number(e.target.value) })} />
            </label>
          ))}
          <div role="radiogroup" aria-label={t.fit} className="pf-seg" style={v({ "--f": fit.f })}>
            <span className="pf-seg-pill" />
            {fits.map((f, i) => <button key={f} type="button" role="radio" aria-checked={fit.f === i} onClick={() => set({ ...fit, f: i })}>{f}</button>)}
          </div>
        </div>
        <div className="pf-sizebox">
          <small>{t.size}</small>
          <span className="pf-size" key={size}>{size}</span>
          <span className="pf-sizes">{SIZES.map((s) => <i key={s} className={s === size ? "is-on" : ""}>{s}</i>)}</span>
        </div>
      </div>
    </div>
  );
}

export function Profile({ data, shop, locale, t, to, tc, tm, live }: { data: ProfileData; shop: ShopLite[]; locale: Locale; t: T; to: Messages["orders"]; tc: Messages["courier"]["status"]; tm: Messages["mannequin"]; live: boolean }) {
  const secs = t.secs.split("|");
  const stats = t.stats.split("|");
  const steps = to.journey.split("|");
  const wishSlugs = useWish();
  const wish = wishSlugs.map((s) => shop.find((i) => i.slug === s)).filter((x): x is ShopLite => !!x).slice(-7);

  const [fit, setFitState] = useState<Fit>({ h: 176, c: 94, w: 78, p: 98, f: 1 });
  const [me, setMe] = useState({ name: data.name ?? "", phone: data.phone ?? "" });
  const [now, setNow] = useState(0);
  const [save, setSave] = useState<"idle" | "busy" | "done">("idle");
  useEffect(() => {
    const id = requestAnimationFrame(() => {
      setNow(Date.now());
      try {
        const f = JSON.parse(localStorage.getItem(FIT_KEY) ?? "null");
        if (f) setFitState(f);
        if (!live) { const m = JSON.parse(localStorage.getItem(ME_KEY) ?? "null"); if (m) setMe(m); }
      } catch {}
    });
    return () => cancelAnimationFrame(id);
  }, [live]);
  const setFit = (f: Fit) => { setFitState(f); try { localStorage.setItem(FIT_KEY, JSON.stringify(f)); } catch {} };

  const name = (live ? data.name : me.name) || t.guest;
  const hex = (data.id ?? "").replace(/-/g, "");
  const no = hex ? `${parseInt(hex.slice(0, 6), 16) % 10000}`.padStart(4, "0") + " " + `${parseInt(hex.slice(6, 12), 16) % 10000}`.padStart(4, "0") : "0000 2026";
  const sinceD = data.since ? new Date(data.since) : null;
  const since = data.since ? ymd(data.since).slice(1).join(".") : "—";
  const days = sinceD && now ? Math.max(1, Math.ceil((now - sinceD.getTime()) / 864e5)) : 1;

  const [tagRef, tagOn] = useSeen<HTMLDivElement>();
  const [mqRef, mqOn] = useSeen<HTMLDivElement>();
  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSave("busy");
    const ok = live ? await updateProfileAction({ full_name: me.name, phone: me.phone }) : (localStorage.setItem(ME_KEY, JSON.stringify(me)), true);
    setSave(ok ? "done" : "idle");
    setTimeout(() => setSave("idle"), 2200);
  };

  return (
    <div className="pf-root">
      {/* 01 — karta */}
      <header className="pf-hero">
        <div className="pf-hero-text">
          <p className="pf-label pf-label-hero"><span>01.</span>{secs[0]}</p>
          <p className="pf-hi">{t.hi}</p>
          <h1 className="pf-name"><Stitched text={name} /></h1>
          <p className="pf-lead">{t.lead}</p>
          {!live && <p className="pf-demo">{t.demo}</p>}
        </div>
        <AtelierCard name={name} no={no} since={since} size={sizeOf(fit)} fit={fit} t={t} />
      </header>

      {/* 02 — yorliqlar */}
      <Sec n={2} label={secs[1]}>
        <div ref={tagRef} className={tagOn ? "is-on" : ""}>
          <Tags items={[
            { k: stats[0], node: <Count to={data.count} on={tagOn} /> },
            { k: stats[1], node: <Odometer value={tagOn ? data.spent : 0} locale={locale} /> },
            { k: stats[2], node: <Count to={wish.length} on={tagOn} /> },
            { k: stats[3], node: <Count to={days} on={tagOn} /> },
          ]} />
        </div>
      </Sec>

      {/* 03 — lenta */}
      <Sec n={3} label={secs[2]}>
        <h2 className="pf-h2">{t.fitTitle}</h2>
        <p className="pf-sub">{t.fitLead}</p>
        <Tape fit={fit} set={setFit} t={t} />
      </Sec>

      {/* 04 — maneken */}
      <Sec n={4} label={secs[3]}>
        <h2 className="pf-h2">{tm.title}</h2>
        <div ref={mqRef} className="min-h-[62svh]">{mqOn && <MyMannequin fit={fit} setFit={setFit} t={tm} locale={locale} />}</div>
      </Sec>

      {/* 05 — cheklar */}
      <Sec n={5} label={secs[4]}>
        <div className="pf-row-head">
          <h2 className="pf-h2">{to.mine}</h2>
          <Link href={`/${locale}/orders`} className="pf-more">{t.all}<span aria-hidden>→</span></Link>
        </div>
        {data.orders.length ? (
          <div className="pf-printer">
            <span className="pf-slot" aria-hidden />
            <ul className="pf-rcpts">
              {data.orders.map((o, k) => {
                const stage = STAGE[o.delivery ?? ""] ?? STAGE[o.status] ?? 1;
                const off = o.status === "cancelled" || o.status === "refunded";
                return (
                  <li key={o.id} className="pf-rcpt" style={v({ "--k": k, "--p": stage / 3 })}>
                    <Link href={`/${locale}/orders`} className="block">
                      <span className="flex items-baseline justify-between gap-3"><b className="font-display text-lg tracking-[0.08em]">#{o.id.slice(0, 8).toUpperCase()}</b><span className="ord-chip">{o.delivery && o.status !== "delivered" ? tc[o.delivery as keyof typeof tc] : to.status[o.status as keyof typeof to.status] ?? o.status}</span></span>
                      <span className="mt-1 block text-xs text-ink-soft">{ymd(o.at).join(".")}</span>
                      <span className="pf-dots" />
                      {o.items.slice(0, 3).map((i, j) => <span key={j} className="flex justify-between gap-3 text-sm"><span className="truncate">{i.title}{i.size ? ` · ${i.size}` : ""}</span><span className="tabular-nums text-ink-soft">×{i.quantity}</span></span>)}
                      <span className="pf-dots" />
                      {!off && <span className="ord-track" aria-label={steps[stage]}><span className="ord-track-fill" />{steps.map((s, i) => <i key={i} className={i <= stage ? "is-on" : ""} title={s} />)}</span>}
                      <span className="mt-3 flex justify-between font-display text-xl"><span>{to.total}</span><span className="tabular-nums">{formatMoney(o.total, locale)}</span></span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ) : <Empty text={t.ordersEmpty} href={`/${locale}/catalog`} cta={t.shop} />}
      </Sec>

      {/* 06 — sevimlilar */}
      <Sec n={6} label={secs[5]}>
        <h2 className="pf-h2">{secs[5]}</h2>
        {wish.length ? (
          <ul className="pf-fan" style={v({ "--n": wish.length })}>
            {wish.map((i, k) => (
              <li key={i.slug} className="pf-fcard" style={v({ "--k": k, "--o": k - (wish.length - 1) / 2 })}>
                <Link href={`/${locale}/p/${i.slug}`}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={i.image} alt="" loading="lazy" />
                  <span className="pf-fcap"><span className="truncate">{i.title}</span><span className="tabular-nums">{formatMoney(i.price, locale)}</span></span>
                </Link>
              </li>
            ))}
          </ul>
        ) : <Empty text={t.wishEmpty} href={`/${locale}/catalog`} cta={t.shop} />}
      </Sec>

      {/* 07 — hisob */}
      <Sec n={7} label={secs[6]}>
        <form onSubmit={submit} className="pf-form">
          <label className="pf-field"><input value={me.name} onChange={(e) => setMe({ ...me, name: e.target.value })} placeholder=" " maxLength={80} autoComplete="name" /><span>{t.name}</span><i /></label>
          <label className="pf-field"><input value={me.phone} onChange={(e) => setMe({ ...me, phone: e.target.value })} placeholder=" " maxLength={20} inputMode="tel" autoComplete="tel" /><span>{t.phone}</span><i /></label>
          <div className="flex flex-wrap items-center gap-3">
            <button type="submit" className={`pf-save is-${save}`} disabled={save === "busy"}>
              <span className="pf-save-a">{t.save}</span><span className="pf-save-b" aria-live="polite">{save === "done" ? `✓ ${t.saved}` : ""}</span>
            </button>
          </div>
        </form>
        {live && (
          <form action="/auth/signout" method="post" className="mt-10">
            <button type="submit" className="pf-out"><span>{t.logout}</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M14 4h4a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-4M10 16l4-4-4-4M14 12H4" /></svg></button>
          </form>
        )}
      </Sec>
    </div>
  );
}

function Empty({ text, href, cta }: { text: string; href: string; cta: string }) {
  return (
    <div className="pf-empty">
      <span className="pf-empty-needle" aria-hidden />
      <p>{text}</p>
      <Link href={href} className="pf-more">{cta}<span aria-hidden>→</span></Link>
    </div>
  );
}
