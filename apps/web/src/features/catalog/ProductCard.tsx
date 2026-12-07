import Link from "next/link";
import { formatMoney, type Locale } from "@enzo/core/i18n";
import type { ProductCardData } from "./types";

export function ProductCard({ product, locale, note, saleLabel }: { product: ProductCardData; locale: Locale; note?: string; saleLabel?: string }) {
  const off = product.compare_at_price && product.compare_at_price > product.price
    ? Math.round((1 - product.price / product.compare_at_price) * 100) : 0;
  return (
    <Link href={`/${locale}/p/${product.slug}`} className="group flex flex-col gap-3">
      <div className="relative overflow-hidden rounded-card bg-mist shadow-soft">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={product.image ?? ""} alt={product.title} loading="lazy"
          className="aspect-[4/5] w-full object-cover transition duration-700 group-hover:scale-[1.04]" />
        {off > 0 && (
          <span className="absolute left-3 top-3 rounded-full bg-surface/90 px-3 py-1 text-[11px] font-medium text-danger backdrop-blur">
            {saleLabel ? `${saleLabel} ` : ""}−{off}%
          </span>
        )}
      </div>
      <div className="px-1">
        <h3 className="font-serif text-lg leading-snug">{product.title}</h3>
        <p className="mt-1 text-sm">
          <span className={off ? "font-medium text-danger" : "text-ink-soft"}>{formatMoney(product.price, locale)}</span>
          {off > 0 && <span className="ml-2 text-xs text-ink-soft/70 line-through">{formatMoney(product.compare_at_price!, locale)}</span>}
        </p>
        {note && <p className="mt-1 text-xs text-sage">{note}</p>}
      </div>
    </Link>
  );
}
