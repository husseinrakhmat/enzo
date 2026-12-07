import type { Product } from "./types";

const fmt = new Intl.NumberFormat("uz-UZ");

export function ProductCard({ product, note }: { product: Product; note?: string }) {
  return (
    <article className="group flex flex-col gap-2">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={product.image} alt={product.name} className="aspect-[4/5] w-full rounded-xl object-cover" loading="lazy" />
      <h3 className="text-sm font-medium">{product.name}</h3>
      <p className="text-sm text-zinc-500">{fmt.format(product.price)} so&apos;m</p>
      {note && <p className="text-xs text-emerald-700">{note}</p>}
    </article>
  );
}
