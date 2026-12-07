"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { ProductCard } from "@/features/catalog/ProductCard";
import type { Product } from "@/features/catalog/types";
import type { Locale, Messages } from "@enzo/core/i18n";
import type { Recommendation } from "./service";

export function Stylist({ products, t, locale, suggestions = [], compact = false }: { products: Product[]; t: Messages["stylist"]; locale: Locale; suggestions?: string[]; compact?: boolean }) {
  const [query, setQuery] = useState("");
  const [items, setItems] = useState<Recommendation[]>([]);
  const [state, setState] = useState<"idle" | "loading" | "error">("idle");

  // Mix & Match'dan kelgan obraz (ko'prik): kichik rasmlar + so'rov
  const [from, setFrom] = useState<{ images: string[] } | null>(null);
  const typing = useRef<number[]>([]);

  const run = useCallback(async (q: string) => {
    setState("loading");
    try {
      const res = await fetch("/api/recommend", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ query: q, locale }) });
      const data = await res.json();
      if (!res.ok) return setState("error");
      setItems(data.items);
      setState("idle");
    } catch { setState("error"); }
  }, [locale]);

  function submit(e: React.FormEvent) { e.preventDefault(); setFrom(null); run(query); }

  // "enzo:stylist" hodisasi: so'rov yozuv mashinkasidek teriladi, so'ng avtomatik yuboriladi
  useEffect(() => {
    const on = (e: Event) => {
      const d = (e as CustomEvent<{ query: string; images: string[] }>).detail;
      typing.current.forEach(clearTimeout); typing.current = [];
      setFrom({ images: d.images }); setItems([]); setState("idle"); setQuery("");
      const step = Math.max(12, Math.min(32, 1400 / d.query.length));
      for (let n = 1; n <= d.query.length; n++) typing.current.push(window.setTimeout(() => setQuery(d.query.slice(0, n)), 900 + n * step));
      typing.current.push(window.setTimeout(() => run(d.query), 1100 + d.query.length * step));
    };
    addEventListener("enzo:stylist", on);
    return () => { removeEventListener("enzo:stylist", on); typing.current.forEach(clearTimeout); };
  }, [run]);

  const byId = new Map(products.map((p) => [p.id, p]));
  return (
    <div>
      {from && (
        <div key={from.images.join()} className="stylist-from mb-4 flex items-center justify-between gap-3 rounded-full bg-ink/5 py-1.5 pr-2 pl-1.5 text-ink ring-1 ring-ink/10">
          <span className="flex items-center gap-3">
            <span className="flex -space-x-2">
              {from.images.map((src, k) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img key={src} src={src} alt="" style={{ ["--i" as string]: k }} className="stylist-thumb size-9 rounded-full bg-ivory object-contain p-0.5 ring-2 ring-white" />
              ))}
            </span>
            <span className="text-[10px] tracking-[0.22em] uppercase">{t.fromMix}</span>
          </span>
          <a href="#mix" className="rounded-full px-3 py-1.5 text-[10px] tracking-[0.2em] uppercase hover:bg-ink/10">← {t.backMix}</a>
        </div>
      )}
      <form onSubmit={submit} className="flex gap-2 rounded-full bg-surface p-1.5 shadow-soft ring-sage/30 transition focus-within:ring-4">
        <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder={t.placeholder} aria-label={t.title}
          className="min-w-0 flex-1 bg-transparent px-4 text-sm outline-none placeholder:text-ink-soft" />
        <button disabled={state === "loading" || query.length < 2}
          className="min-w-24 rounded-full bg-sage px-6 py-2.5 text-sm text-white transition duration-300 hover:bg-sage-dark active:scale-95 disabled:opacity-50">
          {state === "loading" ? <span className="inline-block size-4 animate-[spin_0.8s_linear_infinite] rounded-full border-2 border-white/40 border-t-white align-middle" aria-label="…" /> : t.submit}
        </button>
      </form>
      {suggestions.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-2">
          {suggestions.map((q, k) => (
            <button key={q} type="button" disabled={state === "loading"} onClick={() => { setFrom(null); setQuery(q); run(q); }}
              style={{ ["--i" as string]: k }} className="stylist-chip rounded-full px-3.5 py-1.5 text-[11px] tracking-wide transition disabled:opacity-50">{q}</button>
          ))}
        </div>
      )}
      {state === "error" && <p className="mt-3 text-sm text-danger">{t.error}</p>}
      {items.length > 0 && (
        <div className={`mt-8 grid grid-cols-2 gap-5 ${compact ? "sm:grid-cols-3" : "md:grid-cols-5"}`}>
          {items.map((i, n) => { const p = byId.get(i.id); return p && <div key={i.id} data-reveal="scale" style={{ "--d": n * 90 } as React.CSSProperties}><ProductCard product={{ id: p.id, slug: p.slug, title: p.name, price: p.price, compare_at_price: null, image: p.image }} locale={locale} note={i.reason || undefined} /></div>; })}
        </div>
      )}
    </div>
  );
}
