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
    const res = await fetch("/api/recommend", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ query }) });
    const data = await res.json();
    if (!res.ok) return setState("error");
    setItems(data.items);
    setState("idle");
  }

  const byId = new Map(products.map((p) => [p.id, p]));
  return (
    <section className="rounded-2xl bg-zinc-100 p-6">
      <h2 className="text-lg font-semibold">{t.title}</h2>
      <form onSubmit={submit} className="mt-3 flex gap-2">
        <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder={t.placeholder} className="flex-1 rounded-lg border bg-white px-3 py-2 text-sm" />
        <button disabled={state === "loading" || query.length < 2} className="rounded-lg bg-black px-4 text-sm text-white disabled:opacity-50">
          {state === "loading" ? "..." : t.submit}
        </button>
      </form>
      {state === "error" && <p className="mt-2 text-sm text-red-600">{t.error}</p>}
      {items.length > 0 && (
        <div className="mt-4 grid grid-cols-2 gap-4 md:grid-cols-5">
          {items.map((i) => { const p = byId.get(i.id); return p && <ProductCard key={i.id} product={{ id: p.id, slug: p.slug, title: p.name, price: p.price, compare_at_price: null, image: p.image }} locale={locale} note={i.reason} />; })}
        </div>
      )}
    </section>
  );
}
