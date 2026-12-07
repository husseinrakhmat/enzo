import { listProducts, searchProducts } from "@/features/catalog/repository";
import { Drop } from "@/features/drop/Drop";
import { Latest } from "@/features/home/Latest";
import { Lookbook } from "@/features/home/Lookbook";
import { Offers } from "@/features/home/Offers";
import { Sale } from "@/features/home/Sale";
import { Hero } from "@/features/home/Hero";
import { AiStylist } from "@/features/home/AiStylist";
import { TelegramCta } from "@/features/home/Sections";
import { listShowcase } from "@/features/showcase/repository";
import { Showcase } from "@/features/showcase/Showcase";
import { getWardrobe } from "@/features/wardrobe/data";
import { Wardrobe } from "@/features/wardrobe/Wardrobe";
import { getDictionary, getLocale } from "@/i18n";

export default async function Home() {
  const [t, locale] = await Promise.all([getDictionary(), getLocale()]);
  const [{ items }, products, showcase] = await Promise.all([searchProducts(locale, { sort: "new" }), listProducts(locale), listShowcase(locale)]);
  const h = t.home;
  const wardrobe = getWardrobe(locale);
  return (
    <main className="flex flex-1 flex-col">
      <Hero t={h} locale={locale} />
      <Showcase items={showcase} locale={locale}
        t={{ ...t.showcase, addToCart: t.product.addToCart, added: t.product.added, chooseSize: t.product.chooseSize }} />
      <Drop t={t.drop} locale={locale} telegram={process.env.NEXT_PUBLIC_TELEGRAM_CHANNEL ?? "https://t.me"} />
      <Latest items={items} t={t.latest} locale={locale} />
      <Wardrobe pieces={wardrobe.pieces} capsules={wardrobe.capsules} tc={t.capsules} tm={t.mix} locale={locale} />
      <Lookbook items={showcase.filter((p) => p.kind === "clothing")} t={t.looks} s={t.showcase} addToCart={t.product.addToCart} added={t.product.added} locale={locale} />
      <AiStylist t={h.ai} stylist={t.stylist} products={products} locale={locale} />
      <Offers t={t.offers} locale={locale} />
      <Sale items={items} locale={locale}
        t={{ ...h.sale, sale: t.product.sale, view: t.showcase.details, prev: t.showcase.prev, next: t.showcase.next }} />
      <TelegramCta t={h.telegram} />
    </main>
  );
}
