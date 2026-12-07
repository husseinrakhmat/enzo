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
      <form onSubmit={submit} className="flex gap-2 rounded-full bg-surface p-1.5 shadow-soft">
        <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder={t.placeholder} aria-label={t.title}
          className="min-w-0 flex-1 bg-transparent px-4 text-sm outline-none placeholder:text-ink-soft" />
        <button disabled={state === "loading" || query.length < 2}
          className="rounded-full bg-sage px-6 py-2.5 text-sm text-white transition hover:bg-sage-dark disabled:opacity-50">
          {state === "loading" ? "…" : t.submit}
        </button>
      </form>
      {state === "error" && <p className="mt-3 text-sm text-danger">{t.error}</p>}
      {items.length > 0 && (
        <div className="mt-8 grid grid-cols-2 gap-5 md:grid-cols-5">
          {items.map((i) => { const p = byId.get(i.id); return p && <ProductCard key={i.id} product={{ id: p.id, slug: p.slug, title: p.name, price: p.price, compare_at_price: null, image: p.image }} locale={locale} note={i.reason || undefined} />; })}
        </div>
      )}
    </div>
  );
}
