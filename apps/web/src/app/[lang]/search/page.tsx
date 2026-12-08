import { Suspense } from "react";
import { Search, type SItem } from "@/features/search/Search";
import { CATS } from "@/features/shop/data";
import { getShop } from "@/features/shop/repository";
import { getDictionary, getLocale } from "@/i18n";

async function Load({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const [sp, locale, t] = await Promise.all([searchParams, getLocale(), getDictionary()]);
  const cats = t.shop.cats.split("|");
  const items: SItem[] = (await getShop(locale)).map((i) => ({
    slug: i.slug, title: i.title, image: i.image, price: i.price, compare: i.compare, hex: i.hex, color: i.color,
    cat: CATS.indexOf(i.cat) + 1, badge: i.badge, reviews: i.reviews,
    hay: [i.title, i.color, i.material, i.description, cats[CATS.indexOf(i.cat) + 1]].join(" "),
  }));
  const q = typeof sp.q === "string" ? sp.q.slice(0, 80) : "";
  return <Search items={items} locale={locale} initial={q} t={t.search} cats={cats} sorts={t.shop.sorts.split("|")} badges={{ new: t.shop.new, hit: t.shop.hit }} wishLabel={t.shop.wish} />;
}

export default function SearchPage({ searchParams }: PageProps<"/[lang]/search">) {
  return (
    <main className="sr relative isolate mx-auto w-full max-w-[1360px] px-4 pt-8 pb-28 md:px-8">
      <Suspense fallback={<div className="min-h-[80vh]" />}><Load searchParams={searchParams} /></Suspense>
    </main>
  );
}
