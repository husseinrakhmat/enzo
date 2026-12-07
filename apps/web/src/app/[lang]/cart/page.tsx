import { Suspense } from "react";
import { CartView } from "@/features/cart/CartView";
import { listZones } from "@/features/orders/zones";
import { getShop } from "@/features/shop/repository";
import { getDictionary, getLocale } from "@/i18n";

async function Bag() {
  const [t, locale] = await Promise.all([getDictionary(), getLocale()]);
  const [shop, zones] = await Promise.all([getShop(locale), listZones()]);
  const info = Object.fromEntries(shop.map(({ slug, hex, color, compare, variants, cat }) => [slug, { slug, hex, color, compare, variants, cat }]));
  // Toshkent shahri bo'yicha taxminiy yetkazish; aniq narx checkout'da manzilga qarab
  const zone = zones.find((z) => z.region === "tashkent_city") ?? zones.find((z) => z.region === "*") ?? null;
  const pairs = [...shop].sort((a, b) => Number(b.cat === "acc") - Number(a.cat === "acc") || b.rating - a.rating);
  const s = t.shop;
  return <CartView t={t.cart} tc={t.checkout} locale={locale} info={info} zone={zone} pairs={pairs}
    cardT={{ new: s.new, hit: s.hit, sale: t.product.sale, added: s.added, turn: s.turn, wish: s.wish }} />;
}

export default function CartPage() {
  return <Suspense><Bag /></Suspense>;
}
