import { Suspense } from "react";
import { addVariant, createProduct, setStock, updateProduct } from "@/features/admin/actions";
import { requireAdmin } from "@/features/admin/guard";
import { adminT } from "@/features/admin/t";
import { ImageSlots } from "@/features/admin/ImageSlots";
import { F, Loading, Panel, S, btn, btnGhost } from "@/features/admin/ui";
import { getLocale } from "@/i18n";

const PS = ["draft", "active", "archived"] as const;

async function Products({ sp }: { sp: Promise<{ q?: string; err?: string }> }) {
  const db = await requireAdmin();
  const [locale, { q, err }] = await Promise.all([getLocale(), sp]);
  const t = adminT(locale);
  let query = db.from("products")
    .select("id, slug, title, base_price, compare_at_price, status, product_variants(id, sku, size, color, stock), product_images(role, url, width, height)")
    .order("created_at", { ascending: false }).limit(50);
  const term = q?.trim().slice(0, 80);
  if (term) query = query.or(`title.ilike.%${term.replace(/[%,()]/g, "")}%,slug.ilike.%${term.replace(/[%,()]/g, "")}%`);
  const [{ data: products }, { data: cats }] = await Promise.all([query, db.from("categories").select("id, slug, name").order("sort")]);
  const back = `/${locale}/admin/products`;
  return (
    <>
      <Panel index="01" title={t.newProduct}>
        <form action={createProduct} className="flex flex-wrap gap-2">
          <F name="title" placeholder={t.name} required minLength={2} className="min-w-48 flex-1" />
          <F name="slug" placeholder={t.slug} required pattern="[a-z0-9\-]{2,80}" className="w-48" />
          <F name="price" type="number" min={0} placeholder={t.price} required className="w-36" />
          <S name="category" defaultValue="" aria-label={t.cat}><option value="">{t.cat}</option>{cats?.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}</S>
          <S name="gender" defaultValue="unisex">{["men", "women", "unisex", "kids"].map((g) => <option key={g}>{g}</option>)}</S>
          <button className={btn}>{t.add}</button>
        </form>
      </Panel>
      <form className="flex gap-2"><F name="q" defaultValue={q} placeholder={t.search} className="flex-1" /><button className={btnGhost}>{t.search}</button></form>
      {err === "front" && <p className="rounded-card bg-red-50 px-5 py-3 text-sm text-red-700">{t.frontReq}</p>}
      {!products?.length && <p className="text-ink-soft">{t.none}</p>}
      {products?.map((p) => (
        <Panel key={p.id}>
          <form action={updateProduct} className="flex flex-wrap items-center gap-2">
            <input type="hidden" name="id" value={p.id} />
            <input type="hidden" name="back" value={back} />
            <div className="mr-auto min-w-0">
              <p className="font-medium">{p.title}</p>
              <p className="text-xs text-ink-soft">{p.slug}</p>
            </div>
            <label className="text-xs text-ink-soft">{t.price}<F name="price" type="number" min={0} defaultValue={p.base_price} className="ml-2 w-32" /></label>
            <label className="text-xs text-ink-soft">{t.compare}<F name="compare" type="number" min={0} defaultValue={p.compare_at_price ?? ""} className="ml-2 w-32" /></label>
            <S name="status" defaultValue={p.status} aria-label={t.status}>{PS.map((s) => <option key={s} value={s}>{t.pStatus[s]}</option>)}</S>
            <button className={btn}>{t.save}</button>
          </form>
          <div className="mt-4 flex flex-col gap-2 border-t border-line pt-3">
            {p.product_variants.map((v) => (
              <form key={v.id} action={setStock} className="flex flex-wrap items-center gap-2 text-sm">
                <input type="hidden" name="id" value={v.id} />
                <span className="w-40 truncate text-ink-soft">{v.sku}</span>
                <span className="w-32">{[v.size, v.color].filter(Boolean).join(" / ") || "—"}</span>
                <F name="stock" type="number" min={0} defaultValue={v.stock} aria-label={t.stock} className="w-24" />
                <button className={btnGhost}>{t.save}</button>
              </form>
            ))}
            <form action={addVariant} className="flex flex-wrap items-center gap-2 text-sm">
              <input type="hidden" name="product" value={p.id} />
              <F name="sku" placeholder={t.sku} required className="w-40" />
              <F name="size" placeholder={t.size} className="w-24" />
              <F name="color" placeholder={t.color} className="w-28" />
              <F name="stock" type="number" min={0} defaultValue={0} aria-label={t.stock} className="w-24" />
              <button className={btnGhost}>+ {t.newVariant}</button>
            </form>
          </div>
          <ImageSlots product={p.id} images={p.product_images} t={t} />
        </Panel>
      ))}
    </>
  );
}

export default function AdminProducts({ searchParams }: { searchParams: Promise<{ q?: string; err?: string }> }) {
  return <Suspense fallback={<Loading />}><Products sp={searchParams} /></Suspense>;
}
