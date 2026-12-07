import { listProducts } from "@/features/catalog/repository";
import { ProductCard } from "@/features/catalog/ProductCard";
import { Stylist } from "@/features/recommendations/Stylist";

export default async function Home() {
  const products = await listProducts();
  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-4 py-10">
      <header>
        <h1 className="text-3xl font-bold tracking-tight">ENZO</h1>
        <p className="text-zinc-500">Kiyimlar do&apos;koni — AI tavsiyalari bilan</p>
      </header>
      <Stylist products={products} />
      <section className="grid grid-cols-2 gap-6 md:grid-cols-4">
        {products.map((p) => <ProductCard key={p.id} product={p} />)}
      </section>
    </main>
  );
}
