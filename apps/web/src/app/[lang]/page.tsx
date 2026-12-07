import { listProducts } from "@/features/catalog/repository";
import { ProductCard } from "@/features/catalog/ProductCard";
import { Stylist } from "@/features/recommendations/Stylist";
import { getDictionary, getLocale } from "@/i18n";

export default async function Home() {
  const [products, t, locale] = await Promise.all([listProducts(), getDictionary(), getLocale()]);
  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-4 py-10">
      <p className="text-zinc-500">{t.brand.tagline}</p>
      <Stylist products={products} t={t.stylist} locale={locale} />
      <section className="grid grid-cols-2 gap-6 md:grid-cols-4">
        {products.map((p) => <ProductCard key={p.id} product={p} locale={locale} />)}
      </section>
    </main>
  );
}
