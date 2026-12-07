import { CheckoutForm } from "@/features/orders/CheckoutForm";
import { listZones } from "@/features/orders/zones";
import { getDictionary, getLocale } from "@/i18n";

export default async function CheckoutPage() {
  const [t, locale, zones] = await Promise.all([getDictionary(), getLocale(), listZones()]);
  return (
    <main className="bag mx-auto w-full max-w-[1360px] px-4 pt-8 pb-24 md:px-8">
      <CheckoutForm t={t.checkout} tCart={t.cart} tLogin={t.nav.login} regions={t.regions} locale={locale} zones={zones} />
    </main>
  );
}
