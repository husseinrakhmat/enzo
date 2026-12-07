import { Suspense } from "react";
import { LOOKS } from "@/features/shop/data";
import { getShop } from "@/features/shop/repository";
import { Showroom } from "@/features/shop/Showroom";
import { getDictionary, getLocale } from "@/i18n";

async function Room() {
  const [locale, t] = await Promise.all([getLocale(), getDictionary()]);
  const items = await getShop(locale);
  const by = new Map(items.map((i) => [i.slug, i]));
  const looks = LOOKS.map((l) => ({ ...l, items: l.slugs.map((s) => by.get(s)!).filter(Boolean) }));
  const s = t.shop;
  return <Showroom looks={looks} items={items} t={s} locale={locale} cardT={{ new: s.new, hit: s.hit, sale: t.product.sale, added: s.added, turn: s.turn, wish: s.wish }} />;
}

export default function LooksPage() {
  return <Suspense fallback={<div className="min-h-svh" />}><Room /></Suspense>;
}
