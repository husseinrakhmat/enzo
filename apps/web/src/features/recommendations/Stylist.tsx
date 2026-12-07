"use client";
import { useState } from "react";
import { ProductCard } from "@/features/catalog/ProductCard";
import type { Product } from "@/features/catalog/types";
import type { Locale, Messages } from "@enzo/core/i18n";
import type { Recommendation } from "./service";

export function Stylist({ products, t, locale }: { products: Product[]; t: Messages["stylist"]; locale: Locale }) {
  const [query, setQuery] = useState("");
  const [items, setItems] = useState<Recommendation[]>([]);
  const [state, setState] = useState<"idle" | "loading" | "error">("idle");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setState("loading");
    const res = await fetch("/api/recommend", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ query, locale }) });
    const data = await res.json();
    if (!res.ok) return setState("error");
    setItems(data.items);
    setState("idle");
  }

  const byId = new Map(products.map((p) => [p.id, p]));
  return (
    <div>
      <form onSubmit={submit} className="flex gap-2 rounded-full bg-surface p-1.5 shadow-soft ring-sage/30 transition focus-within:ring-4">
        <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder={t.placeholder} aria-label={t.title}
          className="min-w-0 flex-1 bg-transparent px-4 text-sm outline-none placeholder:text-ink-soft" />
        <button disabled={state === "loading" || query.length < 2}
          className="min-w-24 rounded-full bg-sage px-6 py-2.5 text-sm text-white transition duration-300 hover:bg-sage-dark active:scale-95 disabled:opacity-50">
          {state === "loading" ? <span className="inline-block size-4 animate-[spin_0.8s_linear_infinite] rounded-full border-2 border-white/40 border-t-white align-middle" aria-label="…" /> : t.submit}
        </button>
      </form>
      {state === "error" && <p className="mt-3 text-sm text-danger">{t.error}</p>}
      {items.length > 0 && (
        <div className="mt-8 grid grid-cols-2 gap-5 md:grid-cols-5">
          {items.map((i, n) => { const p = byId.get(i.id); return p && <div key={i.id} data-reveal="scale" style={{ "--d": n * 90 } as React.CSSProperties}><ProductCard product={{ id: p.id, slug: p.slug, title: p.name, price: p.price, compare_at_price: null, image: p.image }} locale={locale} note={i.reason || undefined} /></div>; })}
        </div>
      )}
    </div>
  );
}
