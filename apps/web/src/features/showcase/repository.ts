import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { locales, type Locale } from "@enzo/core/i18n";
import { hasSupabase } from "@/lib/supabase/env";
import { createPublicClient } from "@/lib/supabase/public";
import { showcaseSeed } from "./seed";

export type ShowcaseItem = {
  slug: string;
  kind: "clothing" | "accessory";
  title: string;
  description: string;
  price: number;
  material: string;
  color: string;
  variants: { id: string; size: string | null; stock: number }[];
  image: string;
  body: string | null;
};

const sizeOrder = ["XS", "S", "M", "L", "XL", "XXL"];
type L10n = Partial<Record<Locale, string>>;

// Bosh sahifadagi "ilgich" vitrinasi: 'showcase' tegli mahsulotlar, attributes.showcase tartibida
export async function listShowcase(locale: Locale): Promise<ShowcaseItem[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("products");
  if (!hasSupabase) {
    const li = locales.indexOf(locale);
    return showcaseSeed.map((p) => ({
      slug: p.slug, kind: p.kind, price: p.price,
      variants: p.sizes.length ? p.sizes.map((size) => ({ id: `${p.slug}-${size}`, size, stock: 12 })) : [{ id: `${p.slug}-one`, size: null, stock: 12 }], image: p.image, body: p.body,
      title: p.title[li], description: p.description[li], material: p.material[li], color: p.color[li],
    }));
  }
  const { data, error } = await createPublicClient()
    .from("products")
    .select("slug, title, description, base_price, attributes, images:product_images(url, role), variants:product_variants(id, size, stock), tr:product_translations(locale, title, description)")
    .contains("tags", ["showcase"])
    .eq("status", "active");
  if (error) throw error;
  return data
    .map((p) => {
      const a = (p.attributes ?? {}) as { showcase?: number; kind?: string; material?: L10n; color?: L10n };
      const tr = (p.tr as { locale: string; title: string; description: string | null }[]).find((t) => t.locale === locale);
      const img = (r: string) => (p.images as { url: string; role: string }[]).find((i) => i.role === r)?.url ?? null;
      const variants = (p.variants as { id: string; size: string | null; stock: number }[])
        .sort((x, y) => sizeOrder.indexOf(x.size ?? "") - sizeOrder.indexOf(y.size ?? ""));
      return {
        order: a.showcase ?? 99,
        item: {
          slug: p.slug,
          kind: a.kind === "accessory" ? "accessory" : "clothing",
          title: tr?.title ?? p.title,
          description: tr?.description ?? p.description ?? "",
          price: p.base_price,
          material: a.material?.[locale] ?? a.material?.uz ?? "",
          color: a.color?.[locale] ?? a.color?.uz ?? "",
          variants,
          image: img("front") ?? "",
          body: img("on_model"),
        } satisfies ShowcaseItem,
      };
    })
    .sort((x, y) => x.order - y.order)
    .filter((x) => x.item.image) // oldi rasmsiz chiqmaydi
    .map((x) => x.item);
}
