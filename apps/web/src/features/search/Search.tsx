"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Fragment, useEffect, useLayoutEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { formatMoney, type Locale, type Messages } from "@enzo/core/i18n";
import { useWish, wish } from "@/features/shop/wish";

/*
  Qidiruv — "shisha linza" (liquid glass).
  Motion (motion-animation-master katalogidan):
  A16 typewriter placeholder · A17 niqobli sarlavha · A19 sanagich · A36 stagger · A37/B52 panjara FLIP reflow ·
  A51 rasm sekin yaqinlashishi · A53 moslik chizig'i · A54 yuguruvchi indikator · B01 prujina · B12 3D egilish ·
  B33 suyuq shisha (kursor yaltirog'i) · B54 fon dreyfi · B55 spotlight · B58 bosqichma-bosqich ochilish.
  Kamaytirilgan harakat: hammasi oddiy ko'rinish/yo'qolishga tushadi.
*/
export type SItem = {
  slug: string; title: string; image: string; price: number; compare: number | null; hex: string; color: string;
  cat: number; badge: "new" | "hit" | null; reviews: number; hay: string;
};
type T = Messages["search"];
type Props = { items: SItem[]; locale: Locale; initial: string; t: T; cats: string[]; sorts: string[]; badges: { new: string; hit: string }; wishLabel: string };

const v = (o: Record<string, string | number>) => o as CSSProperties;
const RECENT = "enzo:search:recent:v1";
const EASE = "cubic-bezier(.16,1,.3,1)";
const still = () => typeof window !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;
const fine = () => matchMedia("(pointer: fine)").matches && !still();

// Qidiruv uchun normallashtirish: kichik harf, apostrof va urg'ularsiz
const norm = (s: string) => s.toLowerCase().normalize("NFKD").replace(/\p{M}/gu, "").replace(/[ʻʼ’‘`'"]/g, "");
const tokens = (q: string) => norm(q).split(/\s+/).filter(Boolean);

// Rang oilalari: har bir buyum eng yaqin oilaga tushadi
const FAM = ["#1c1c1c", "#f4f2ec", "#e6dcc6", "#c5b59c", "#8d8c88", "#cfd1d4", "#404143", "#5d6447", "#6f8db0"];
const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const famOf = (hex: string) => {
  const a = rgb(hex);
  let best = 0, d = Infinity;
  FAM.forEach((f, i) => { const b = rgb(f), x = (a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2 + (a[2] - b[2]) ** 2; if (x < d) { d = x; best = i; } });
  return best;
};

// Ikki so'z o'xshashligi (bigramlar) — "balki shuni nazarda tutgansiz"
const grams = (s: string) => { const r = new Set<string>(); for (let i = 0; i < s.length - 1; i++) r.add(s.slice(i, i + 2)); return r; };
const sim = (a: string, b: string) => { const A = grams(a), B = grams(b); let n = 0; A.forEach((g) => B.has(g) && n++); return (2 * n) / (A.size + B.size || 1); };

/** Matndagi mos qismlarni belgilaydi (A53: tagidan chiziq "chiziladi") */
function Marked({ text, q }: { text: string; q: string[] }) {
  if (!q.length) return <>{text}</>;
  const n = norm(text);
  const hit = new Array(text.length).fill(false);
  q.forEach((w) => { let i = n.indexOf(w); while (i >= 0 && w) { for (let k = i; k < i + w.length && k < hit.length; k++) hit[k] = true; i = n.indexOf(w, i + w.length); } });
  const out: ReactNode[] = [];
  let i = 0;
  while (i < text.length) {
    let j = i; while (j < text.length && hit[j] === hit[i]) j++;
    out.push(hit[i] ? <mark key={i} className="sr-mark">{text.slice(i, j)}</mark> : <Fragment key={i}>{text.slice(i, j)}</Fragment>);
    i = j;
  }
  return <>{out}</>;
}

/** A16: placeholder o'zi yoziladi va o'chadi */
function useTypewriter(words: string[], paused: boolean) {
  const [s, set] = useState("");
  useEffect(() => {
    if (paused) return;
    if (still()) { const id = requestAnimationFrame(() => set(words[0])); return () => cancelAnimationFrame(id); }
    let w = 0, c = 0, del = false, id = 0;
    const tick = () => {
      const word = words[w];
      if (!del) { c++; set(word.slice(0, c)); if (c === word.length) { del = true; id = window.setTimeout(tick, 1700); return; } id = window.setTimeout(tick, 75 + Math.random() * 60); }
      else { c--; set(word.slice(0, c)); if (c === 0) { del = false; w = (w + 1) % words.length; id = window.setTimeout(tick, 380); return; } id = window.setTimeout(tick, 32); }
    };
    id = window.setTimeout(tick, 900);
    return () => clearTimeout(id);
  }, [words, paused]);
  return s;
}

/** A54: segmentli tanlagich — faol tugma ostida shisha "tabletka" prujina bilan yuguradi */
function Seg({ items, value, onChange, label, cls = "" }: { items: string[]; value: number; onChange: (i: number) => void; label: string; cls?: string }) {
  const box = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const el = box.current; if (!el) return;
    const place = () => {
      const b = el.querySelectorAll<HTMLButtonElement>("button")[value];
      if (b) { el.style.setProperty("--x", `${b.offsetLeft}px`); el.style.setProperty("--w", `${b.offsetWidth}px`); }
    };
    place();
    const ro = new ResizeObserver(place); ro.observe(el);
    return () => ro.disconnect();
  }, [value, items]);
  return (
    <div ref={box} role="tablist" aria-label={label} className={`sr-seg ${cls}`}>
      <span className="sr-seg-pill" aria-hidden />
      {items.map((s, i) => (
        <button key={s} type="button" role="tab" aria-selected={i === value} onClick={() => onChange(i)} style={v({ "--k": i })}>{s}</button>
      ))}
    </div>
  );
}

/** A19: raqam o'zgarganda pastdan "aylanib" chiqadi */
function Roll({ n }: { n: number }) {
  return <span className="sr-roll" aria-live="polite"><span key={n}>{n}</span></span>;
}

function Card({ item, q, locale, t, badges, wishLabel, on, onWish }: { item: SItem; q: string[]; locale: Locale; t: T; badges: Props["badges"]; wishLabel: string; on: boolean; onWish: (e: React.MouseEvent<HTMLButtonElement>) => void }) {
  const off = item.compare ? Math.round((1 - item.price / item.compare) * 100) : 0;
  const tilt = (e: React.PointerEvent<HTMLAnchorElement>) => {
    if (e.pointerType !== "mouse" || !fine()) return;
    const el = e.currentTarget, r = el.getBoundingClientRect();
    el.style.setProperty("--tx", String((e.clientX - r.left) / r.width - 0.5));
    el.style.setProperty("--ty", String((e.clientY - r.top) / r.height - 0.5));
  };
  const rest = (e: React.PointerEvent<HTMLAnchorElement>) => { e.currentTarget.style.setProperty("--tx", "0"); e.currentTarget.style.setProperty("--ty", "0"); };
  return (
    <Link href={`/${locale}/p/${item.slug}`} className="sr-face" onPointerMove={tilt} onPointerLeave={rest}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={item.image} alt="" className="sr-img" loading="lazy" draggable={false} />
      <span className="sr-tags">
        {item.badge && <span className="sr-chip">{badges[item.badge]}</span>}
        {off > 0 && <span className="sr-chip is-sale">−{off}%</span>}
      </span>
      <button type="button" className={`sr-heart ${on ? "is-on" : ""}`} aria-pressed={on} aria-label={wishLabel} onClick={onWish}>
        <svg viewBox="0 0 24 24"><path d="M12 20s-7-4.4-9-9.2C1.7 7.6 4 4.5 7.2 4.5c2 0 3.6 1.2 4.8 2.8 1.2-1.6 2.8-2.8 4.8-2.8 3.2 0 5.5 3.1 4.2 6.3C19 15.6 12 20 12 20Z" /></svg>
      </button>
      <span className="sr-plate">
        <span className="sr-plate-t"><Marked text={item.title} q={q} /></span>
        <span className="sr-plate-m">
          <i style={{ background: item.hex }} /><Marked text={item.color} q={q} />
          <b>{formatMoney(item.price, locale)}</b>{item.compare && <s>{formatMoney(item.compare, locale)}</s>}
        </span>
        <span className="sr-plate-go"><span>{t.view} <span aria-hidden>→</span></span></span>
      </span>
    </Link>
  );
}

export function Search({ items, locale, initial, t, cats, sorts, badges, wishLabel }: Props) {
  const router = useRouter();
  const [q, setQ] = useState(initial);
  const [cat, setCat] = useState(0);
  const [fam, setFam] = useState(-1);
  const [sort, setSort] = useState(0);
  const [open, setOpen] = useState(false);
  const [act, setAct] = useState(-1);
  const [recent, setRecent] = useState<string[]>([]);
  const [gone, setGone] = useState<string | null>(null);
  const liked = useWish();
  const input = useRef<HTMLInputElement>(null);
  const cap = useRef<HTMLDivElement>(null);
  const famNames = t.families.split("|");
  const examples = useMemo(() => t.examples.split("|"), [t.examples]);
  const hint = useTypewriter(examples, q.length > 0);

  const prepared = useMemo(() => items.map((i) => ({ ...i, n: norm(i.hay), nt: norm(i.title), fam: famOf(i.hex) })), [items]);
  const tq = useMemo(() => tokens(q), [q]);

  // Qidiruv + filtr + saralash
  const results = useMemo(() => {
    const hits = prepared.filter((i) => (!cat || i.cat === cat) && (fam < 0 || i.fam === fam) && tq.every((w) => i.n.includes(w)));
    const score = (i: (typeof prepared)[number]) => tq.reduce((s, w) => s + (i.nt.startsWith(w) ? 6 : i.nt.includes(w) ? 3 : 1), 0);
    const by = [
      (a: (typeof hits)[number], b: (typeof hits)[number]) => score(b) - score(a) || b.reviews - a.reviews,
      (a: (typeof hits)[number], b: (typeof hits)[number]) => Number(b.badge === "new") - Number(a.badge === "new") || b.reviews - a.reviews,
      (a: (typeof hits)[number], b: (typeof hits)[number]) => a.price - b.price,
      (a: (typeof hits)[number], b: (typeof hits)[number]) => b.price - a.price,
    ][sort];
    return [...hits].sort(by);
  }, [prepared, tq, cat, fam, sort]);

  const famCount = useMemo(() => FAM.map((_, i) => prepared.filter((p) => p.fam === i).length), [prepared]);
  const suggest = open && tq.length ? results.slice(0, 5) : [];
  const maybe = useMemo(() => {
    if (results.length || !tq.length) return [];
    const w = norm(q);
    return [...prepared].map((p) => ({ p, s: Math.max(sim(w, p.nt), ...p.nt.split(" ").map((x) => sim(w, x))) })).sort((a, b) => b.s - a.s).slice(0, 3).filter((x) => x.s > 0.2).map((x) => x.p.title);
  }, [results.length, tq.length, q, prepared]);

  // Oxirgi qidiruvlar (brauzerda saqlanadi)
  useEffect(() => {
    const id = requestAnimationFrame(() => { try { setRecent(JSON.parse(localStorage.getItem(RECENT) ?? "[]")); } catch {} });
    return () => cancelAnimationFrame(id);
  }, []);
  const remember = (s: string) => {
    const w = s.trim(); if (w.length < 2) return;
    setRecent((r) => { const n = [w, ...r.filter((x) => norm(x) !== norm(w))].slice(0, 6); try { localStorage.setItem(RECENT, JSON.stringify(n)); } catch {} return n; });
  };
  const forget = (s: string) => {
    setGone(s);
    setTimeout(() => {
      setGone(null);
      setRecent((r) => { const n = r.filter((x) => x !== s); try { localStorage.setItem(RECENT, JSON.stringify(n)); } catch {} return n; });
    }, still() ? 0 : 320);
  };
  // Yozishdan to'xtagach — so'rov eslab qolinadi
  useEffect(() => {
    if (!q.trim() || !results.length) return;
    const id = setTimeout(() => remember(q), 1600);
    return () => clearTimeout(id);
  }, [q, results.length]);

  // URL'ni yangilash (?q=) — sahifa qayta yuklanmaydi
  useEffect(() => {
    const id = setTimeout(() => {
      const u = new URL(location.href);
      if (q.trim()) u.searchParams.set("q", q.trim()); else u.searchParams.delete("q");
      history.replaceState(history.state, "", u);
    }, 300);
    return () => clearTimeout(id);
  }, [q]);

  // "/" — qidiruvga o'tish
  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement).tagName;
      if (e.key === "/" && tag !== "INPUT" && tag !== "TEXTAREA") { e.preventDefault(); input.current?.focus(); }
    };
    addEventListener("keydown", k);
    return () => removeEventListener("keydown", k);
  }, []);

  // B33: suyuq shisha — yaltiroq kursor ortidan yuradi
  const glare = (e: React.PointerEvent<HTMLElement>) => {
    const el = e.currentTarget, r = el.getBoundingClientRect();
    el.style.setProperty("--lx", `${e.clientX - r.left}px`);
    el.style.setProperty("--ly", `${e.clientY - r.top}px`);
  };
  // B01: kapsula bosilganda prujinadek "siqiladi"
  const squish = () => {
    if (still() || !cap.current) return;
    cap.current.animate([{ transform: "scale(1)" }, { transform: "scale(1.012, .965)" }, { transform: "scale(.996, 1.01)" }, { transform: "scale(1)" }], { duration: 520, easing: EASE });
  };

  const choose = (s: string) => { setQ(s); setAct(-1); remember(s); input.current?.focus(); squish(); };
  const go = (slug: string) => { remember(q); router.push(`/${locale}/p/${slug}`); };
  const onKey = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") { e.preventDefault(); setOpen(true); setAct((a) => Math.min(a + 1, suggest.length - 1)); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setAct((a) => Math.max(a - 1, -1)); }
    else if (e.key === "Enter") { e.preventDefault(); if (act >= 0 && suggest[act]) go(suggest[act].slug); else { remember(q); setOpen(false); squish(); } }
    else if (e.key === "Escape") { if (open && q) setOpen(false); else { setQ(""); } }
  };
  const resetAll = () => { setQ(""); setCat(0); setFam(-1); setSort(0); squish(); };

  const onWish = (slug: string) => (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault(); e.stopPropagation();
    wish.toggle(slug);
    if (!still()) e.currentTarget.animate([{ transform: "scale(1)" }, { transform: "scale(.7)" }, { transform: "scale(1.3)" }, { transform: "scale(1)" }], { duration: 520, easing: "cubic-bezier(.34,1.56,.64,1)" });
  };

  // A37 / B52: natijalar o'zgarganda — qolganlar suzib joyiga boradi, yangilari paydo bo'ladi, ketganlari eriydi
  const wrap = useRef<HTMLDivElement>(null);
  const ghosts = useRef<HTMLDivElement>(null);
  const prev = useRef(new Map<string, { el: HTMLElement; x: number; y: number; w: number; h: number }>());
  const first = useRef(true);
  const key = results.map((r) => r.slug).join(",");
  useLayoutEffect(() => {
    const w = wrap.current, gl = ghosts.current; if (!w || !gl) return;
    const base = w.getBoundingClientRect();
    const now = new Map<string, { el: HTMLElement; x: number; y: number; w: number; h: number }>();
    w.querySelectorAll<HTMLElement>("[data-slug]").forEach((el) => {
      const r = el.getBoundingClientRect();
      now.set(el.dataset.slug!, { el, x: r.left - base.left, y: r.top - base.top, w: r.width, h: r.height });
    });
    const calm = still();
    let k = 0;
    now.forEach((n, slug) => {
      const p = prev.current.get(slug);
      if (calm) return;
      if (p) {
        const dx = p.x - n.x, dy = p.y - n.y;
        if (Math.abs(dx) > 1 || Math.abs(dy) > 1) n.el.animate([{ transform: `translate(${dx}px, ${dy}px)` }, { transform: "none" }], { duration: 720, easing: EASE });
      } else if (n.y < innerHeight * 1.6) {
        n.el.animate(
          [{ opacity: 0, transform: "perspective(900px) translateY(46px) rotateX(16deg) scale(.94)", filter: "blur(10px)" }, { opacity: 1, transform: "none", filter: "blur(0)" }],
          { duration: 900, delay: (first.current ? 650 : 60) + Math.min(k++, 10) * 55, easing: EASE, fill: "backwards" },
        );
      }
    });
    if (!calm) prev.current.forEach((p, slug) => {
      if (now.has(slug)) return;
      const g = p.el;
      Object.assign(g.style, { position: "absolute", left: `${p.x}px`, top: `${p.y}px`, width: `${p.w}px`, height: `${p.h}px`, margin: "0", pointerEvents: "none" });
      gl.appendChild(g);
      g.animate([{ opacity: 1, transform: "none", filter: "blur(0)" }, { opacity: 0, transform: "scale(.86) translateY(14px)", filter: "blur(8px)" }], { duration: 380, easing: "cubic-bezier(.4,0,1,1)", fill: "forwards" }).onfinish = () => g.remove();
    });
    prev.current = now;
    first.current = false;
  }, [key]);

  // B55: panjara ustida yumshoq yorug'lik kursor ortidan yuradi
  const spot = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const el = e.currentTarget, r = el.getBoundingClientRect();
    el.style.setProperty("--sx", `${e.clientX - r.left}px`);
    el.style.setProperty("--sy", `${e.clientY - r.top}px`);
  };

  const tint = fam >= 0 ? FAM[fam] : null;
  const words = t.title.split(" ");

  return (
    <div className="sr-root" style={tint ? v({ "--tint": tint }) : undefined}>
      {/* B54: fonda sekin suzuvchi rang dog'lari (shisha ortida "tirik" fon) */}
      <div className={`sr-amb ${tint ? "is-tint" : ""}`} aria-hidden><i /><i /><i /></div>

      <header className="sr-hero">
        <p className="pf-label pf-label-hero"><span>01.</span> {t.eyebrow}</p>
        <h1 className="sr-title" aria-label={t.title}>
          {words.map((w, i) => <span key={i} className="sr-wm" aria-hidden><span style={v({ "--k": i })}>{w}</span></span>)}
        </h1>
        <p className="sr-lead">{t.lead}</p>
      </header>

      {/* Suyuq shisha kapsula */}
      <div className="sr-dock">
        <div ref={cap} className={`sr-cap ${open && suggest.length ? "is-open" : ""}`} onPointerMove={glare} onPointerDown={squish}>
          <span className="sr-glint" aria-hidden />
          <svg className={`sr-lens ${q ? "is-busy" : ""}`} viewBox="0 0 24 24" aria-hidden><circle cx="11" cy="11" r="6.5" /><path d="m20 20-4.2-4.2" /></svg>
          <div className="sr-field">
            <input
              ref={input} value={q} aria-label={t.label} role="combobox" aria-expanded={!!suggest.length} aria-controls="sr-list" aria-autocomplete="list"
              aria-activedescendant={act >= 0 ? `sr-o-${act}` : undefined} autoComplete="off" spellCheck={false} enterKeyHint="search"
              onChange={(e) => { setQ(e.target.value); setOpen(true); setAct(-1); }}
              onFocus={() => setOpen(true)} onBlur={() => setTimeout(() => setOpen(false), 140)} onKeyDown={onKey}
            />
            {!q && <span className="sr-ph" aria-hidden>{t.placeholder}<b>{hint}</b><i className="sr-caret" /></span>}
          </div>
          {q ? (
            <button type="button" className="sr-x" onClick={() => { setQ(""); input.current?.focus(); }} aria-label={t.clear}>
              <svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18" /></svg>
            </button>
          ) : <kbd className="sr-kbd" title={t.slash}>/</kbd>}
        </div>

        {/* Takliflar varag'i (shisha) */}
        <div id="sr-list" role="listbox" className={`sr-sheet ${suggest.length ? "is-open" : ""}`} style={v({ "--a": act })}>
          {suggest.length > 0 && <span className="sr-sheet-pill" aria-hidden />}
          {suggest.map((s, i) => (
            <button key={s.slug} id={`sr-o-${i}`} role="option" aria-selected={i === act} type="button" className="sr-opt" style={v({ "--k": i })}
              onPointerEnter={() => setAct(i)} onMouseDown={(e) => e.preventDefault()} onClick={() => go(s.slug)}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={s.image} alt="" />
              <span className="sr-opt-t"><span><Marked text={s.title} q={tq} /></span><small>{cats[s.cat]} · {s.color}</small></span>
              <b>{formatMoney(s.price, locale)}</b>
            </button>
          ))}
          {suggest.length > 0 && <p className="sr-keys">{t.keys}</p>}
        </div>
      </div>

      {/* So'rov bo'sh bo'lsa: ko'p qidiriladigan va oxirgi so'rovlar */}
      <div className="sr-quick">
        {recent.length > 0 && (
          <div className="sr-qrow">
            <span className="sr-small">{t.recent}</span>
            {recent.map((r, i) => (
              <span key={r} className={`sr-pill is-recent ${gone === r ? "is-gone" : ""}`} style={v({ "--k": i })}>
                <button type="button" onClick={() => choose(r)}>{r}</button>
                <button type="button" className="sr-pill-x" aria-label={t.clear} onClick={() => forget(r)}>×</button>
              </span>
            ))}
          </div>
        )}
        <div className="sr-qrow">
          <span className="sr-small">{t.trending}</span>
          {examples.map((r, i) => <button key={r} type="button" className="sr-pill" style={v({ "--k": i + 2 })} onClick={() => choose(r)}>{r}</button>)}
        </div>
      </div>

      {/* Filtrlar: kategoriya, rang sferalari, saralash */}
      <section className="sr-filters">
        <Seg items={cats} value={cat} onChange={setCat} label={cats[0]} />
        <div className="sr-orbs" role="group" aria-label={t.colors}>
          <span className="sr-small">{t.colors}</span>
          {FAM.map((h, i) => famCount[i] > 0 && (
            <button key={h} type="button" className={`sr-orb ${fam === i ? "is-on" : ""} ${fam >= 0 && fam !== i ? "is-dim" : ""}`} aria-pressed={fam === i}
              style={v({ "--c": h, "--k": i })} onClick={() => setFam((f) => (f === i ? -1 : i))} title={famNames[i]}>
              <i /><span>{famNames[i]}</span>
            </button>
          ))}
        </div>
        <Seg items={sorts} value={sort} onChange={setSort} label={sorts[0]} cls="is-small" />
      </section>

      <div className="sr-head">
        <p className="sr-count"><Roll n={results.length} /> <span>{t.found.replace("{n}", "").trim()}</span></p>
        <p className="sr-for" key={q.trim() || "-"}>{q.trim() ? t.forQ.replace("{q}", q.trim()) : t.all}</p>
        {(q || cat || fam >= 0 || sort) ? <button type="button" className="sr-reset" onClick={resetAll}>{t.reset}</button> : null}
      </div>

      <div ref={wrap} className="sr-wrap" onPointerMove={spot}>
        <ul className="sr-grid">
          {results.map((r) => (
            <li key={r.slug} data-slug={r.slug} className="sr-item">
              <Card item={r} q={tq} locale={locale} t={t} badges={badges} wishLabel={wishLabel} on={liked.includes(r.slug)} onWish={onWish(r.slug)} />
            </li>
          ))}
        </ul>
        <div ref={ghosts} className="sr-ghosts" aria-hidden />
        {!results.length && (
          <div className="sr-none">
            <svg viewBox="0 0 120 120" className="sr-none-ico" aria-hidden><circle cx="52" cy="52" r="30" pathLength={1} /><path d="m75 75 26 26" pathLength={1} /><path className="sr-none-eye" d="M42 50h.01M62 50h.01" /></svg>
            <h2>{t.none}</h2>
            <p>{t.noneText}</p>
            {maybe.length > 0 && (
              <div className="sr-qrow is-center">
                <span className="sr-small">{t.maybe}</span>
                {maybe.map((m, i) => <button key={m} type="button" className="sr-pill" style={v({ "--k": i })} onClick={() => { setCat(0); setFam(-1); choose(m); }}>{m}</button>)}
              </div>
            )}
            <button type="button" className="sr-cta" onClick={resetAll}>{t.reset}</button>
          </div>
        )}
      </div>
    </div>
  );
}
