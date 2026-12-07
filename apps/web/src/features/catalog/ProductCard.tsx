import { formatMoney, type Locale } from "@enzo/core/i18n";
import type { Product } from "./types";

export function ProductCard({ product, locale, note }: { product: Product; locale: Locale; note?: string }) {
  return (
    <article className="group flex flex-col gap-2">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={product.image} alt={product.name} className="aspect-[4/5] w-full rounded-xl object-cover" loading="lazy" />
      <h3 className="text-sm font-medium">{product.name}</h3>
      <p className="text-sm text-zinc-500">{formatMoney(product.price, locale)}</p>
      {note && <p className="text-xs text-emerald-700">{note}</p>}
    </article>
  );
}
