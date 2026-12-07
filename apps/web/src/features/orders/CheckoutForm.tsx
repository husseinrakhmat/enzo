"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { formatMoney, type Locale, type Messages } from "@enzo/core/i18n";
import { cart, useCart } from "@/features/cart/store";
import { placeOrderAction, type PlaceOrderInput } from "./actions";

const methods = ["cash", "card_terminal", "click", "payme", "uzum"] as const;

export function CheckoutForm({ t, tCart, tLogin, locale }: { t: Messages["checkout"]; tCart: Messages["cart"]; tLogin: string; locale: Locale }) {
  const lines = useCart();
  const router = useRouter();
  const [pending, start] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const [payment, setPayment] = useState<PlaceOrderInput["payment"]>("cash");

  if (!lines.length) return <p className="text-zinc-500">{tCart.empty}</p>;
  const subtotal = lines.reduce((s, l) => s + l.price * l.quantity, 0);

  function submit(fd: FormData) {
    setError(null);
    start(async () => {
      const res = await placeOrderAction({
        items: lines.map((l) => ({ variant_id: l.variantId, quantity: l.quantity })),
        address: { region: String(fd.get("region")), city: String(fd.get("city")), line1: String(fd.get("line1")), phone: String(fd.get("phone")) },
        payment,
        promo: String(fd.get("promo") ?? ""),
        locale,
      });
      if (res.ok) { cart.clear(); router.push(`/${locale}/orders?success=${res.orderId}`); }
      else setError(res.error);
    });
  }

  const input = "w-full rounded-lg border px-3 py-2";
  return (
    <form action={submit} className="grid gap-8 md:grid-cols-2">
      <div className="flex flex-col gap-3">
        <input name="region" placeholder={t.region} className={input} defaultValue="Toshkent" required />
        <input name="city" placeholder={t.city} className={input} required />
        <input name="line1" placeholder={t.address} className={input} required minLength={3} />
        <input name="phone" placeholder={t.phone} className={input} defaultValue="+998" required inputMode="tel" />
        <p className="mt-2 text-sm font-medium">{t.payment}</p>
        {methods.map((m) => (
          <label key={m} className="flex items-center gap-2 text-sm">
            <input type="radio" name="payment" checked={payment === m} onChange={() => setPayment(m)} /> {t[m]}
          </label>
        ))}
      </div>
      <div className="flex flex-col gap-3 rounded-2xl bg-zinc-50 p-6">
        {lines.map((l) => (
          <div key={l.variantId} className="flex justify-between text-sm">
            <span>{l.title} · {l.size} × {l.quantity}</span><span>{formatMoney(l.price * l.quantity, locale)}</span>
          </div>
        ))}
        <input name="promo" placeholder={t.promo} className={input} />
        <div className="flex justify-between font-semibold"><span>{tCart.total}</span><span>{formatMoney(subtotal, locale)}</span></div>
        {error === "login" ? (
          <Link href={`/${locale}/login`} className="text-sm text-red-600 underline">{t.loginRequired} → {tLogin}</Link>
        ) : error && <p className="text-sm text-red-600">{t.errors[error as keyof typeof t.errors] ?? t.errors.generic}</p>}
        <button disabled={pending} className="rounded-lg bg-black py-3 text-white disabled:opacity-50">{pending ? "..." : t.place}</button>
      </div>
    </form>
  );
}
