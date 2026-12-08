import Image from "next/image";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { formatMoney } from "@enzo/core/i18n";
import { AddToCart } from "@/features/catalog/AddToCart";
import { getProduct } from "@/features/catalog/repository";
import { CATS, reviewsFor } from "@/features/shop/data";
import { ProductView } from "@/features/shop/ProductView";
import { getShop } from "@/features/shop/repository";
import { getReviews } from "@/features/reviews/repository";
import { getDictionary, getLocale } from "@/i18n";

async function Product({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [locale, t] = await Promise.all([getLocale(), getDictionary()]);
  const shop = await getShop(locale);
  const item = shop.find((i) => i.slug === slug);
  if (item) {
    // O'xshashlar: avval shu kategoriya, keyin boshqa kategoriyalardan mos tushadiganlar
    const related = [...shop.filter((i) => i.slug !== slug && i.cat === item.cat), ...shop.filter((i) => i.cat !== item.cat && i.cat !== "acc")].slice(0, 8);
    const s = t.shop;
    const real = await getReviews(slug);
    return (
      <ProductView item={item} related={related} reviews={reviewsFor(locale)} real={real} rv={t.rv} t={s} tp={t.product} locale={locale}
        catName={s.cats.split("|")[CATS.indexOf(item.cat) + 1]} cardT={{ new: s.new, hit: s.hit, sale: t.product.sale, added: s.added, turn: s.turn, wish: s.wish }} />
    );
  }
  const p = await getProduct(locale, slug);
  if (!p) notFound();
  return (
    <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 py-10 md:grid-cols-2">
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
    <Suspense fallback={<div className="min-h-svh" />}><Product params={params} /></Suspense>
  );
}
