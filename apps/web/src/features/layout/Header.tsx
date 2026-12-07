import Link from "next/link";
import { localeNames, locales } from "@enzo/core/i18n";
import { CartBadge } from "@/features/cart/CartBadge";
import { getDictionary, getLocale } from "@/i18n";

export async function Header() {
  const [t, locale] = await Promise.all([getDictionary(), getLocale()]);
  return (
    <header className="border-b">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-3">
        <Link href={`/${locale}`} className="text-xl font-bold tracking-tight">ENZO</Link>
        <nav className="flex items-center gap-4 text-sm">
          <div className="flex gap-2">
            {locales.map((l) => (
              <Link key={l} href={`/${l}`} className={l === locale ? "font-semibold" : "text-zinc-500"}>{localeNames[l]}</Link>
            ))}
          </div>
          <Link href={`/${locale}/catalog`}>{t.nav.catalog}</Link>
          <Link href={`/${locale}/orders`}>{t.nav.orders}</Link>
          <CartBadge href={`/${locale}/cart`} label={t.nav.cart} />
          <Link href={`/${locale}/login`}>{t.nav.login}</Link>
        </nav>
      </div>
    </header>
  );
}
