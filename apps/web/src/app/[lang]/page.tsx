import { listProducts, searchProducts } from "@/features/catalog/repository";
import { Drop } from "@/features/drop/Drop";
import { Hero } from "@/features/home/Hero";
import { AiStylist, Categories, ProductRail, TelegramCta } from "@/features/home/Sections";
import { listShowcase } from "@/features/showcase/repository";
import { Showcase } from "@/features/showcase/Showcase";
import { getDictionary, getLocale } from "@/i18n";

export default async function Home() {
  const [t, locale] = await Promise.all([getDictionary(), getLocale()]);
  const [{ items }, products, showcase] = await Promise.all([searchProducts(locale, { sort: "new" }), listProducts(locale), listShowcase(locale)]);
  const h = t.home;
  return (
    <main className="flex flex-1 flex-col">
      <Hero t={h} locale={locale} />
      <Showcase items={showcase} locale={locale}
        t={{ ...t.showcase, addToCart: t.product.addToCart, added: t.product.added, chooseSize: t.product.chooseSize }} />
      <Drop t={t.drop} locale={locale} telegram={process.env.NEXT_PUBLIC_TELEGRAM_CHANNEL ?? "https://t.me"} />
      <ProductRail eyebrow={h.newIn.eyebrow} title={h.newIn.title} more={h.newIn.all} href={`/${locale}/catalog?sort=new`}
        items={items.slice(0, 8)} locale={locale} saleLabel={t.product.sale} />
      <Categories t={h.categories} nav={t.nav} locale={locale} />
      <AiStylist t={h.ai} stylist={t.stylist} products={products} locale={locale} />
      <ProductRail eyebrow={h.sale.eyebrow} title={h.sale.title} more={h.sale.all} href={`/${locale}/catalog`}
        items={items.filter((p) => p.compare_at_price && p.compare_at_price > p.price).slice(0, 4)} locale={locale} saleLabel={t.product.sale} tone="mist" />
      <TelegramCta t={h.telegram} />
    </main>
  );
}
