import { Suspense } from "react";
import { Wishlist, type WishItem } from "@/features/wishlist/Wishlist";
import { buildShop } from "@/features/shop/data";
import { getDictionary, getLocale } from "@/i18n";

async function Load() {
  const [locale, t] = await Promise.all([getLocale(), getDictionary()]);
  const items: WishItem[] = buildShop(locale).map((i) => ({
    slug: i.slug, title: i.title, image: i.image, back: i.back, price: i.price, compare: i.compare, hex: i.hex, color: i.color,
    variants: i.variants.map((x) => ({ id: x.id, size: x.size, stock: x.stock })),
  }));
  return <Wishlist items={items} locale={locale} t={t.wish} />;
}

export default function WishlistPage() {
  return (
    <main className="wl mx-auto w-full max-w-[1360px] px-4 pt-8 pb-28 md:px-8">
      <Suspense fallback={<div className="min-h-[70vh]" />}><Load /></Suspense>
    </main>
  );
}
