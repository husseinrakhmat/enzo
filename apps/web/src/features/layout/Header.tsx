import Link from "next/link";
import { Suspense } from "react";
import { getDictionary, getLocale } from "@/i18n";
import { AccountNav } from "./AccountNav";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { ScrollState } from "./ScrollState";
import { TopLinks } from "./TopLinks";

export async function Header() {
  const [t, locale] = await Promise.all([getDictionary(), getLocale()]);
  const L = (p: string) => `/${locale}${p}`;
  const navLink = "link-underline-hover font-luxe text-[11px] uppercase tracking-[0.2em] transition-colors hover:text-sage";
  return (
    <header className="site-header sticky top-0 z-40">
      <ScrollState />
      {/* Yuqori lenta: shior + havolalar + til */}
      <div className="topbar bg-sage text-white">
        <div className="flex items-center justify-between px-6 py-1.5 font-luxe text-[10px] uppercase tracking-[0.2em] md:px-12">
          <p className="font-script text-xl normal-case tracking-normal">{t.home.slogan}</p>
          <div className="flex items-center gap-5">
            <TopLinks locale={locale} track={t.nav.track} delivery={t.footer.delivery} help={t.nav.help} />
            <Suspense fallback={<span className="px-2.5">{locale.slice(0, 2).toUpperCase()}</span>}><LanguageSwitcher locale={locale} label={t.nav.language} /></Suspense>
          </div>
        </div>
      </div>
      {/* Asosiy menyu — fon hero devoriga ulanadi; skrollda shaffof-xira bo'ladi */}
      <div className="main-row grid grid-cols-[1fr_auto_1fr] items-center px-6 py-5 transition-all duration-500 md:px-12">
        <nav className="hidden gap-9 md:flex">
          <Link href={L("/catalog?gender=men")} className={navLink}>{t.nav.men}</Link>
          <Link href={L("/catalog?gender=women")} className={navLink}>{t.nav.women}</Link>
          <Link href={L("/catalog?gender=kids")} className={navLink}>{t.nav.kids}</Link>
          <Link href={L("/catalog?category=accessories")} className={navLink}>{t.nav.accessories}</Link>
          <Link href={L("/looks")} className={navLink}>Showroom</Link>
        </nav>
        <Link href={L("")} className="col-start-2 font-logo text-[2.1rem] font-medium leading-none tracking-[0.28em] transition-[letter-spacing] duration-700 hover:tracking-[0.34em]">ENZO</Link>
        <AccountNav locale={locale} t={{ search: t.nav.search, login: t.nav.login, wishlist: t.nav.wishlist, cart: t.nav.cart, profile: t.nav.profile }} />
      </div>
    </header>
  );
}
