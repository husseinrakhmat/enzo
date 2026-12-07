"use client";
import { useState } from "react";
import { formatMoney, type Locale, type Messages } from "@enzo/core/i18n";
import { cart } from "@/features/cart/store";
import type { ProductDetail } from "./types";

export function AddToCart({ product, t, locale }: { product: ProductDetail; t: Messages["product"]; locale: Locale }) {
  const [variantId, setVariantId] = useState<string | null>(product.variants.length === 1 ? product.variants[0].id : null);
  const [added, setAdded] = useState(false);
  const v = product.variants.find((x) => x.id === variantId);

  function add() {
    if (!v) return;
    cart.add({ variantId: v.id, slug: product.slug, title: product.title, size: v.size, price: v.price, image: product.image });
    setAdded(true);
  }
  return (
    <div className="flex flex-col gap-3">
      <p className="text-2xl font-semibold">{formatMoney(v?.price ?? product.price, locale)}</p>
      <p className="text-sm">{t.size}</p>
      <div className="flex flex-wrap gap-2">
        {product.variants.map((x) => (
          <button key={x.id} disabled={x.stock === 0} onClick={() => { setVariantId(x.id); setAdded(false); }}
            className={`min-w-12 rounded-lg border px-3 py-2 text-sm disabled:opacity-30 ${x.id === variantId ? "border-black bg-black text-white" : ""}`}>
            {x.size}
          </button>
        ))}
      </div>
      {v && v.stock > 0 && v.stock <= 5 && <p className="text-sm text-orange-600">{v.stock} {t.left}</p>}
      <button onClick={add} disabled={!v || v.stock === 0} className="rounded-lg bg-black py-3 text-white disabled:opacity-40">
        {!v ? t.chooseSize : v.stock === 0 ? t.outOfStock : added ? t.added : t.addToCart}
      </button>
    </div>
  );
}
