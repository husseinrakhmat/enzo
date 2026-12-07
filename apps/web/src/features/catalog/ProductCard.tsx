import Link from "next/link";
import { formatMoney, type Locale } from "@enzo/core/i18n";
import type { ProductCardData } from "./types";

export function ProductCard({ product, locale, note, saleLabel, delay = 0 }: { product: ProductCardData; locale: Locale; note?: string; saleLabel?: string; delay?: number }) {
  const off = product.compare_at_price && product.compare_at_price > product.price
    ? Math.round((1 - product.price / product.compare_at_price) * 100) : 0;
  return (
    <Link href={`/${locale}/p/${product.slug}`} className="group flex flex-col gap-3">
      <div data-reveal="clip" style={{ "--d": delay } as React.CSSProperties} className="relative overflow-hidden rounded-card bg-mist shadow-soft transition-shadow duration-500 group-hover:shadow-raised">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={product.image ?? ""} alt={product.title} loading="lazy"
          className="aspect-[4/5] w-full object-cover group-hover:!scale-[1.06] group-hover:!duration-700" />
        <span className="absolute bottom-3 right-3 grid size-10 translate-y-3 place-items-center rounded-full bg-surface/90 opacity-0 shadow-soft backdrop-blur transition duration-500 ease-out-soft group-hover:translate-y-0 group-hover:opacity-100" aria-hidden>
          <svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M7 17 17 7M9 7h8v8" /></svg>
        </span>
        {off > 0 && (
          <span className="absolute left-3 top-3 rounded-full bg-surface/90 px-3 py-1 text-[11px] font-medium text-danger backdrop-blur">
            {saleLabel ? `${saleLabel} ` : ""}−{off}%
          </span>
        )}
      </div>
      <div data-reveal style={{ "--d": delay + 200 } as React.CSSProperties} className="px-1">
        <h3 className="font-serif text-lg leading-snug transition-colors group-hover:text-sage-dark">{product.title}</h3>
        <p className="mt-1 text-sm">
          <span className={off ? "font-medium text-danger" : "text-ink-soft"}>{formatMoney(product.price, locale)}</span>
          {off > 0 && <span className="ml-2 text-xs text-ink-soft/70 line-through">{formatMoney(product.compare_at_price!, locale)}</span>}
        </p>
        {note && <p className="mt-1 text-xs text-sage">{note}</p>}
      </div>
    </Link>
  );
}
