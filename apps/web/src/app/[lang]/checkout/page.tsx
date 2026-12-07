import { CheckoutForm } from "@/features/orders/CheckoutForm";
import { listZones } from "@/features/orders/zones";
import { getDictionary, getLocale } from "@/i18n";

export default async function CheckoutPage() {
  const [t, locale, zones] = await Promise.all([getDictionary(), getLocale(), listZones()]);
  return (
    <main className="mx-auto flex w-full max-w-5xl flex-col gap-6 px-4 py-10">
      <h1 className="text-2xl font-semibold">{t.checkout.title}</h1>
      <CheckoutForm t={t.checkout} tCart={t.cart} tLogin={t.nav.login} regions={t.regions} locale={locale} zones={zones} />
    </main>
  );
}
