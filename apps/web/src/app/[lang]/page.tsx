import { listProducts, searchProducts } from "@/features/catalog/repository";
import { Hero } from "@/features/home/Hero";
import { AiStylist, Benefits, Categories, Marquee, ProductRail, TelegramCta } from "@/features/home/Sections";
import { getDictionary, getLocale } from "@/i18n";

export default async function Home() {
  const [t, locale] = await Promise.all([getDictionary(), getLocale()]);
  const [{ items }, products] = await Promise.all([searchProducts(locale, { sort: "new" }), listProducts(locale)]);
  const h = t.home;
  return (
    <main className="flex flex-1 flex-col">
      <Hero t={h} locale={locale} />
      <Marquee items={[h.newCollection.join(" "), h.slogan, ...h.benefits.map((b) => b.title)]} />
      <Benefits t={h.benefits} />
      <Categories t={h.categories} nav={t.nav} locale={locale} />
      <ProductRail eyebrow={h.newIn.eyebrow} title={h.newIn.title} more={h.newIn.all} href={`/${locale}/catalog?sort=new`}
        items={items.slice(0, 8)} locale={locale} saleLabel={t.product.sale} />
      <AiStylist t={h.ai} stylist={t.stylist} products={products} locale={locale} />
      <ProductRail eyebrow={h.sale.eyebrow} title={h.sale.title} more={h.sale.all} href={`/${locale}/catalog`}
        items={items.filter((p) => p.compare_at_price && p.compare_at_price > p.price).slice(0, 4)} locale={locale} saleLabel={t.product.sale} tone="mist" />
      <TelegramCta t={h.telegram} />
    </main>
  );
}
