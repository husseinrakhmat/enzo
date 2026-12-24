import { Suspense } from "react";
import { connection } from "next/server";
import { CartImport } from "@/features/agent/CartImport";
import { markCartOpened } from "@/features/agent/server";
import type { CartLine } from "@/features/cart/store";
import { getShop } from "@/features/shop/repository";
import { getLocale } from "@/i18n";

// Agent bergan havola: /uz/cart/add?i=<variant>:<soni>,...&c=<suhbat>. Mahsulotlar savatga qo'shiladi va savat ochiladi.
async function Import({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  await connection();
  const [locale, sp] = await Promise.all([getLocale(), searchParams]);
  const raw = typeof sp.i === "string" ? sp.i : "";
  const wanted = raw.split(",").slice(0, 10).map((x) => x.split(":")).map(([id, q]) => ({ id, quantity: Math.min(10, Math.max(1, Number(q) || 1)) }));
  const shop = await getShop(locale);
  const lines: CartLine[] = [];
  for (const w of wanted) {
    for (const item of shop) {
      const v = item.variants.find((x) => x.id === w.id);
      if (v) lines.push({ variantId: v.id, slug: item.slug, title: item.title, size: v.size, price: item.price, image: item.image, quantity: w.quantity });
    }
  }
  if (typeof sp.c === "string") await markCartOpened(sp.c);
  return <CartImport lines={lines} to={`/${locale}/cart`} />;
}

export default function CartAddPage(props: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  return <Suspense><Import searchParams={props.searchParams} /></Suspense>;
}
