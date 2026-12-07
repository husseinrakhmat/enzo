"use client";
import { useState } from "react";
import { ProductCard } from "@/features/catalog/ProductCard";
import type { Product } from "@/features/catalog/types";
import type { Recommendation } from "./service";

export function Stylist({ products }: { products: Product[] }) {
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
      <h2 className="text-lg font-semibold">AI stilist</h2>
      <form onSubmit={submit} className="mt-3 flex gap-2">
        <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Masalan: ofisga qishki kiyim" className="flex-1 rounded-lg border bg-white px-3 py-2 text-sm" />
        <button disabled={state === "loading" || query.length < 2} className="rounded-lg bg-black px-4 text-sm text-white disabled:opacity-50">
          {state === "loading" ? "..." : "Tavsiya"}
        </button>
      </form>
      {state === "error" && <p className="mt-2 text-sm text-red-600">Xato yuz berdi, qayta urinib ko&apos;ring.</p>}
      {items.length > 0 && (
        <div className="mt-4 grid grid-cols-2 gap-4 md:grid-cols-5">
          {items.map((i) => byId.get(i.id) && <ProductCard key={i.id} product={byId.get(i.id)!} note={i.reason} />)}
        </div>
      )}
    </section>
  );
}
