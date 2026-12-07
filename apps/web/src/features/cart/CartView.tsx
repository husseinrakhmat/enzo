"use client";
import Link from "next/link";
import { formatMoney, type Locale, type Messages } from "@enzo/core/i18n";
import { cart, useCart } from "./store";

export function CartView({ t, locale }: { t: Messages["cart"]; locale: Locale }) {
  const lines = useCart();
  if (!lines.length)
    return <p className="text-zinc-500">{t.empty} · <Link href={`/${locale}/catalog`} className="underline">{t.continue}</Link></p>;
  const total = lines.reduce((s, l) => s + l.price * l.quantity, 0);
  return (
    <div className="flex flex-col gap-4">
      {lines.map((l) => (
        <div key={l.variantId} className="flex items-center gap-4 border-b pb-4">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={l.image ?? ""} alt="" className="h-24 w-20 rounded-lg bg-zinc-100 object-cover" />
          <div className="flex-1">
            <Link href={`/${locale}/p/${l.slug}`} className="font-medium">{l.title}</Link>
            <p className="text-sm text-zinc-500">{l.size}</p>
            <p className="text-sm">{formatMoney(l.price, locale)}</p>
          </div>
          <input type="number" min={1} max={99} value={l.quantity} onChange={(e) => cart.setQuantity(l.variantId, Number(e.target.value))} className="w-16 rounded border px-2 py-1" />
          <button onClick={() => cart.setQuantity(l.variantId, 0)} className="text-sm text-red-600">{t.remove}</button>
        </div>
      ))}
      <div className="flex items-center justify-between">
        <span className="text-lg font-semibold">{t.total}: {formatMoney(total, locale)}</span>
        <Link href={`/${locale}/checkout`} className="rounded-lg bg-black px-6 py-3 text-white">{t.checkout}</Link>
      </div>
    </div>
  );
}
