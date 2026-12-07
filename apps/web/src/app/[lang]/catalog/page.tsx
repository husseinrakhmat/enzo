import Link from "next/link";
import { Suspense } from "react";
import { PAGE_SIZE, listCategories, searchProducts } from "@/features/catalog/repository";
import { ProductCard } from "@/features/catalog/ProductCard";
import type { SearchFilters } from "@/features/catalog/types";
import { getDictionary, getLocale } from "@/i18n";

type SP = Record<string, string | string[] | undefined>;
const one = (v: SP[string]) => (Array.isArray(v) ? v[0] : v) || undefined;
const num = (v: SP[string]) => { const n = Number(one(v)); return Number.isFinite(n) && n > 0 ? n : undefined; };

function parse(sp: SP): SearchFilters {
  const pick = <T extends string>(v: SP[string], ok: readonly T[]) => (ok.includes(one(v) as T) ? (one(v) as T) : undefined);
  return {
    q: one(sp.q)?.slice(0, 100), category: one(sp.category),
    gender: pick(sp.gender, ["men", "women", "kids"] as const),
    age: pick(sp.age, ["baby", "kids", "teen", "adult"] as const),
    sort: pick(sp.sort, ["new", "price_asc", "price_desc"] as const),
    min: num(sp.min), max: num(sp.max), page: num(sp.page) ?? 1,
  };
}

async function Results({ searchParams }: { searchParams: Promise<SP> }) {
  const sp = await searchParams;
  const f = parse(sp);
  const [locale, t] = await Promise.all([getLocale(), getDictionary()]);
  const [{ total, items }, cats] = await Promise.all([searchProducts(locale, f), listCategories(locale)]);
  const c = t.catalog;
  const sel = "rounded-lg border px-3 py-2";
  const next = new URLSearchParams(Object.entries({ ...f, page: (f.page ?? 1) + 1 }).filter(([, v]) => v !== undefined).map(([k, v]) => [k, String(v)]));
  return (
    <>
      <form className="flex flex-wrap gap-2">
        <input name="q" defaultValue={f.q} placeholder={c.search} className={`${sel} flex-1`} />
        <select name="category" defaultValue={f.category ?? ""} className={sel}>
          <option value="">{c.all}</option>
          {cats.map((x) => <option key={x.slug} value={x.slug}>{x.parent ? "— " : ""}{x.name}</option>)}
        </select>
        <select name="gender" defaultValue={f.gender ?? ""} className={sel}>
          <option value="">{c.gender}</option><option value="men">{c.men}</option><option value="women">{c.women}</option><option value="kids">{c.kids}</option>
        </select>
        <select name="age" defaultValue={f.age ?? ""} className={sel}>
          <option value="">{c.age}</option><option value="baby">{c.baby}</option><option value="kids">{c.kids}</option><option value="teen">{c.teen}</option><option value="adult">{c.adult}</option>
        </select>
        <select name="sort" defaultValue={f.sort ?? "new"} className={sel}>
          <option value="new">{c.newest}</option><option value="price_asc">{c.priceAsc}</option><option value="price_desc">{c.priceDesc}</option>
        </select>
        <button className="rounded-lg bg-black px-4 py-2 text-white">{c.apply}</button>
      </form>
      <p className="text-sm text-zinc-500">{total} {c.found}</p>
      {items.length ? (
        <section className="grid grid-cols-2 gap-6 md:grid-cols-4">
          {items.map((p) => <ProductCard key={p.id} product={p} locale={locale} saleLabel={t.product.sale} />)}
        </section>
      ) : <p className="text-zinc-500">{c.empty}</p>}
      {(f.page ?? 1) * PAGE_SIZE < total && (
        <Link href={`/${locale}/catalog?${next}`} className="self-center rounded-lg border px-6 py-2">{c.more}</Link>
      )}
    </>
  );
}

export default async function CatalogPage({ searchParams }: PageProps<"/[lang]/catalog">) {
  const t = await getDictionary();
  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-10">
      <h1 className="text-2xl font-semibold">{t.catalog.title}</h1>
      <Suspense fallback={<p className="text-zinc-400">…</p>}>
        <Results searchParams={searchParams} />
      </Suspense>
    </main>
  );
}
