import Image from "next/image";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { formatMoney } from "@enzo/core/i18n";
import { AddToCart } from "@/features/catalog/AddToCart";
import { getProduct } from "@/features/catalog/repository";
import { getDictionary, getLocale } from "@/i18n";

async function Product({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [locale, t] = await Promise.all([getLocale(), getDictionary()]);
  const p = await getProduct(locale, slug);
  if (!p) notFound();
  return (
    <div className="grid gap-10 md:grid-cols-2">
      <div className="grid gap-3">
        {(p.images.length ? p.images : [p.image]).filter(Boolean).map((src, i) => (
          <Image key={src!} src={src!} alt={p.title} width={800} height={1000} priority={i === 0} className="aspect-[4/5] w-full rounded-2xl bg-zinc-100 object-cover" unoptimized />
        ))}
      </div>
      <div className="flex flex-col gap-4">
        {p.category && <p className="text-sm text-zinc-500">{p.category}</p>}
        <h1 className="text-3xl font-semibold">{p.title}</h1>
        <p className="text-xl">
          {formatMoney(p.price, locale)}
          {p.compare_at_price && <s className="ml-3 text-base text-zinc-400">{formatMoney(p.compare_at_price, locale)}</s>}
        </p>
        <AddToCart product={p} t={t.product} locale={locale} />
        {p.description && <p className="whitespace-pre-line text-zinc-600">{p.description}</p>}
      </div>
    </div>
  );
}

export default function ProductPage({ params }: PageProps<"/[lang]/p/[slug]">) {
  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-10">
      <Suspense fallback={<p className="text-zinc-400">…</p>}><Product params={params} /></Suspense>
    </main>
  );
}
