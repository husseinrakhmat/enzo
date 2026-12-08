import { Suspense } from "react";
import { Catalog } from "@/features/shop/Catalog";
import { CATS, type Cat } from "@/features/shop/data";
import { getShop } from "@/features/shop/repository";
import { getDictionary, getLocale } from "@/i18n";

type SP = Record<string, string | string[] | undefined>;
const one = (v: SP[string]) => (Array.isArray(v) ? v[0] : v) || undefined;

async function Shop({ searchParams }: { searchParams: Promise<SP> }) {
  const sp = await searchParams;
  const [locale, t] = await Promise.all([getLocale(), getDictionary()]);
  const items = await getShop(locale);
  const c = one(sp.category);
  const cat = (c === "accessories" ? "acc" : CATS.includes(c as Cat) ? c : null) as Cat | null;
  const g = one(sp.gender);
  const gender = g === "men" || g === "women" || g === "kids" ? g : null;
  const senior = one(sp.age) === "senior";
  return <Catalog items={items} t={t.shop} tl={t.look} tm={t.mannequin} saleLabel={t.product.sale} locale={locale} init={{ cat, gender, senior, q: one(sp.q)?.slice(0, 100) }} />;
}

export default function CatalogPage({ searchParams }: PageProps<"/[lang]/catalog">) {
  return (
    <Suspense fallback={<div className="min-h-svh" />}>
      <Shop searchParams={searchParams} />
    </Suspense>
  );
}
