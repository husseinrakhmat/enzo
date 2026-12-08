"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useRef, useState, useTransition } from "react";
import { formatMoney, type Locale, type Messages } from "@enzo/core/i18n";
import { Odometer } from "@/features/cart/Odometer";
import { Steps } from "@/features/cart/Steps";
import { cart, useCart } from "@/features/cart/store";
import { placeOrderAction, type PlaceOrderInput } from "./actions";
import { saveLastOrder } from "./lastOrder";

const methods = ["cash", "card_terminal", "click", "payme", "uzum"] as const;
const fill = (s: string, v: Record<string, string | number>) => s.replace(/\{(\w+)\}/g, (_, k) => String(v[k]));

export type Zone = { region: string; fee: number; free_from: number | null };

// +998 90 123 45 67 ko'rinishida yozib boradi
function maskPhone(v: string) {
  const d = v.replace(/\D/g, "").replace(/^998/, "").slice(0, 9);
  return ["+998", d.slice(0, 2), d.slice(2, 5), d.slice(5, 7), d.slice(7, 9)].filter(Boolean).join(" ");
}

function Field({ label, hint, k, children }: { label: string; hint?: string; k: number; children: React.ReactNode }) {
  return (
    <label className="co-field" style={{ ["--k" as string]: k }}>
      {children}
      <span className="co-label">{label}</span>
      <span className="co-line" aria-hidden />
      {hint && <span className="co-hint">{hint}</span>}
    </label>
  );
}

function Glyph({ m }: { m: (typeof methods)[number] }) {
  if (m === "cash") return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4"><rect x="2.5" y="6" width="19" height="12" rx="2" /><circle cx="12" cy="12" r="2.5" /><path d="M6 9v.01M18 15v.01" /></svg>;
  if (m === "card_terminal") return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4"><rect x="6" y="2.5" width="12" height="19" rx="2" /><path d="M9 6h6v4H9zM9 14h.01M12 14h.01M15 14h.01M9 17h.01M12 17h.01M15 17h.01" /></svg>;
  return <span className="co-word">{m === "click" ? "Click" : m === "payme" ? "Payme" : "Uzum"}</span>;
}

export function CheckoutForm({ t, tCart, tLogin, regions, locale, zones }: { t: Messages["checkout"]; tCart: Messages["cart"]; tLogin: string; regions: Messages["regions"]; locale: Locale; zones: Zone[] }) {
  const lines = useCart();
  const router = useRouter();
  const form = useRef<HTMLFormElement>(null);
  const [pending, start] = useTransition();
  const [error, setError] = useState<{ e: string; n: number } | null>(null);
  const [region, setRegion] = useState<string>("tashkent_city");
  const [phone, setPhone] = useState("+998");
  const [step, setStep] = useState(1);
  const [payment, setPayment] = useState<PlaceOrderInput["payment"]>("cash");

  if (!lines.length)
    return (
      <div className="bag-empty">
        <p className="font-display text-3xl font-light">{tCart.empty}</p>
        <Link href={`/${locale}/catalog`} className="shop-btn is-fill mt-8">{tCart.continue}<span aria-hidden>→</span></Link>
      </div>
    );

  const count = lines.reduce((n, l) => n + l.quantity, 0);
  const subtotal = lines.reduce((s, l) => s + l.price * l.quantity, 0);
  const zone = zones.find((z) => z.region === region) ?? zones.find((z) => z.region === "*");
  const fee = !zone ? 0 : zone.free_from != null && subtotal >= zone.free_from ? 0 : zone.fee;
  const desc = t.payDesc.split("|");

  // Manzil to'ldirilsa yo'l ko'rsatkichi "To'lov" qadamiga o'tadi
  const track = () => {
    const f = form.current; if (!f) return;
    const ok = ["city", "line1", "phone"].every((n) => (f.elements.namedItem(n) as HTMLInputElement | null)?.checkValidity());
    setStep(ok ? 2 : 1);
  };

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
      if (res.ok) {
        saveLastOrder({ id: res.orderId, items: lines.map((l) => ({ title: l.title, size: l.size, quantity: l.quantity, price: l.price, image: l.image })), total: subtotal + fee, fee, payment, address: { region: String(fd.get("region")), city: String(fd.get("city")), line1: String(fd.get("line1")), phone: String(fd.get("phone")) }, at: Date.now() });
        cart.clear(); if (res.payUrl) window.location.assign(res.payUrl); else router.push(`/${locale}/orders?success=${res.orderId}`); }
      else setError((x) => ({ e: res.error, n: (x?.n ?? 0) + 1 }));
    });
  }

  return (
    <>
      <Steps labels={tCart.steps} current={step} />
      <div className="mt-10 flex flex-wrap items-end justify-between gap-4">
        <h1 className="font-display text-4xl leading-none font-light md:text-6xl">
          {t.title.split(" ").map((w, k) => <span key={k} className="shop-mask"><span style={{ ["--d" as string]: 1 + k }}>{w}</span></span>)}
        </h1>
        <Link href={`/${locale}/cart`} className="link-underline text-xs text-ink-soft">← {t.back}</Link>
      </div>

      <form ref={form} action={submit} onInput={track} onChange={track} className="mt-10 grid grid-cols-[minmax(0,1fr)] items-start gap-10 lg:grid-cols-[minmax(0,1fr)_420px] lg:gap-14">
        <div className="grid gap-6">
          <section className="co-sec" style={{ ["--k" as string]: 0 }}>
            <h2 className="co-h"><span>01.</span>{t.s1}</h2>
            <div className="grid gap-x-5 gap-y-6 sm:grid-cols-2">
              <Field label={t.phone} hint={t.phoneHint} k={0}>
                <input name="phone" value={phone} onChange={(e) => setPhone(maskPhone(e.target.value))} required inputMode="tel" autoComplete="tel" placeholder=" " pattern="\+998 \d{2} \d{3} \d{2} \d{2}" />
              </Field>
              <Field label={t.region} k={1}>
                <select name="region" value={region} onChange={(e) => setRegion(e.target.value)} required>
                  {Object.entries(regions).map(([key, name]) => <option key={key} value={key}>{name}</option>)}
                </select>
                <span className="co-caret" aria-hidden>⌄</span>
              </Field>
              <Field label={t.city} k={2}><input name="city" required placeholder=" " autoComplete="address-level2" /></Field>
              <Field label={t.address} k={3}><input name="line1" required minLength={3} placeholder=" " autoComplete="street-address" /></Field>
            </div>
          </section>

          <section className="co-sec" style={{ ["--k" as string]: 1 }}>
            <h2 className="co-h"><span>02.</span>{t.s2}</h2>
            <div className="co-ship">
              <svg viewBox="0 0 24 24" className="co-ship-ic" fill="none" stroke="currentColor" strokeWidth="1.4"><path d="M3 7h11v9H3zM14 10h4l3 3v3h-7M6.5 19a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3ZM17.5 19a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z" /></svg>
              <div><p className="font-medium">{t.courier}</p><p className="text-xs text-ink-soft">{regions[region as keyof typeof regions]} · {t.eta}</p></div>
              <span key={fee} className="ml-auto text-sm tabular-nums">{fee ? formatMoney(fee, locale) : <span className="bag-free-tag">{t.free}</span>}</span>
            </div>
          </section>

          <section className="co-sec" style={{ ["--k" as string]: 2 }}>
            <h2 className="co-h"><span>03.</span>{t.s3}</h2>
            <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3" role="radiogroup" aria-label={t.payment}>
              {methods.map((m, k) => (
                <label key={m} className={`co-pay ${payment === m ? "is-on" : ""}`} style={{ ["--k" as string]: k }}>
                  <input type="radio" name="payment" value={m} checked={payment === m} onChange={() => setPayment(m)} className="sr-only" />
                  <span className="co-pay-ic"><Glyph m={m} /></span>
                  <span className="co-pay-check" aria-hidden>✓</span>
                  <span className="mt-4 block text-sm font-medium">{t[m]}</span>
                  <span className="mt-1 block text-xs text-ink-soft">{desc[k]}</span>
                </label>
              ))}
            </div>
          </section>
        </div>

        <aside className="co-receipt lg:sticky lg:top-28">
          <div className="flex items-baseline justify-between">
            <p className="text-[11px] tracking-[0.3em] uppercase">{tCart.summary}</p>
            <span className="text-xs text-ink-soft">{fill(t.items, { n: count })}</span>
          </div>
          <ul className="co-items" data-lenis-prevent>
            {lines.map((l, k) => (
              <li key={l.variantId} style={{ ["--k" as string]: k }}>
                <span className="co-thumb">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={l.image ?? ""} alt="" />
                  <b>{l.quantity}</b>
                </span>
                <span className="min-w-0 flex-1"><span className="block truncate text-sm">{l.title}</span><span className="text-xs text-ink-soft">{l.size}</span></span>
                <span className="text-sm tabular-nums">{formatMoney(l.price * l.quantity, locale)}</span>
              </li>
            ))}
          </ul>
          <Field label={t.promo} hint={t.promoNote} k={0}><input name="promo" placeholder=" " maxLength={40} autoComplete="off" className="uppercase" /></Field>
          <dl className="co-rows">
            <div><dt>{t.subtotal}</dt><dd><Odometer value={subtotal} locale={locale} /></dd></div>
            <div><dt>{t.delivery}</dt><dd>{fee ? <Odometer value={fee} locale={locale} /> : t.free}</dd></div>
          </dl>
          <div className="bag-sum-total">
            <span className="text-[11px] tracking-[0.25em] uppercase">{tCart.total}</span>
            <Odometer value={subtotal + fee} locale={locale} className="font-display text-3xl" />
          </div>
          {error && (
            <p key={error.n} className="co-error">
              {error.e === "login"
                ? <Link href={`/${locale}/login`} className="underline">{t.loginRequired} → {tLogin}</Link>
                : t.errors[error.e as keyof typeof t.errors] ?? t.errors.generic}
            </p>
          )}
          <button disabled={pending} className={`pdp-add bag-go ${pending ? "is-busy" : ""}`}>
            <span className="relative flex items-center justify-center gap-3">
              {pending ? <><span className="co-spin" aria-hidden />{t.placing}</> : <>{payment === "cash" || payment === "card_terminal" ? t.place : `${t.pay} · ${t[payment]}`}<span aria-hidden className="bag-go-arrow">→</span></>}
            </span>
          </button>
          <p className="mt-4 flex items-center justify-center gap-2 text-[11px] text-ink-soft">
            <svg viewBox="0 0 24 24" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="1.6"><rect x="5" y="11" width="14" height="10" rx="2" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></svg>{t.secure}
          </p>
          <p className="mt-2 text-center text-[10px] text-ink-soft/80">{t.agree}</p>
        </aside>
      </form>
    </>
  );
}
