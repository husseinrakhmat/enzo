import Link from "next/link";
import { formatMoney, type Locale } from "@enzo/core/i18n";
import type { ProductCardData } from "./types";

export function ProductCard({ product, locale, note }: { product: ProductCardData; locale: Locale; note?: string }) {
  const sale = product.compare_at_price && product.compare_at_price > product.price;
  return (
    <Link href={`/${locale}/p/${product.slug}`} className="group flex flex-col gap-2">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={product.image ?? ""} alt={product.title} className="aspect-[4/5] w-full rounded-xl bg-zinc-100 object-cover transition group-hover:opacity-90" loading="lazy" />
      <h3 className="text-sm font-medium">{product.title}</h3>
      <p className="text-sm">
        <span className={sale ? "font-semibold text-red-600" : "text-zinc-600"}>{formatMoney(product.price, locale)}</span>
        {sale && <span className="ml-2 text-xs text-zinc-400 line-through">{formatMoney(product.compare_at_price!, locale)}</span>}
      </p>
      {note && <p className="text-xs text-emerald-700">{note}</p>}
    </Link>
  );
}
