import Link from "next/link";
import { localeNames, locales } from "@enzo/core/i18n";
import { CartBadge } from "@/features/cart/CartBadge";
import { getDictionary, getLocale } from "@/i18n";

const icon = "size-[18px] shrink-0";
const Search = () => <svg className={icon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>;
const User = () => <svg className={icon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><circle cx="12" cy="8" r="4" /><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6" /></svg>;
const Heart = () => <svg className={icon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M12 20s-7-4.4-9-9.2C1.7 7.6 4 4.5 7.2 4.5c2 0 3.6 1.2 4.8 2.8 1.2-1.6 2.8-2.8 4.8-2.8 3.2 0 5.5 3.1 4.2 6.3C19 15.6 12 20 12 20Z" /></svg>;

export async function Header() {
  const [t, locale] = await Promise.all([getDictionary(), getLocale()]);
  const h = t.home.topbar;
  const L = (p: string) => `/${locale}${p}`;
  const navLink = "eyebrow text-[11px] tracking-[0.18em] hover:text-sage";
  return (
    <header>
      {/* Yuqori lenta */}
      <div className="bg-sage text-white">
        <div className="flex items-center justify-between px-6 py-2 text-[10px] uppercase tracking-[0.18em] md:px-12">
          <p className="truncate">{h.delivery}</p>
          <div className="hidden items-center gap-3 md:flex">
            <span>{h.app}</span><span className="opacity-50">|</span>
            <Link href={L("/orders")}>{h.track}</Link><span className="opacity-50">|</span>
            <span>{h.help}</span><span className="opacity-50">|</span>
            {locales.map((l) => <Link key={l} href={`/${l}`} className={l === locale ? "font-semibold" : "opacity-70 hover:opacity-100"}>{localeNames[l]}</Link>)}
          </div>
        </div>
      </div>
      {/* Asosiy menyu */}
      <div className="grid grid-cols-[1fr_auto_1fr] items-center bg-[#d4dae2] px-6 py-5 md:px-12">
        <nav className="hidden gap-8 md:flex">
          <Link href={L("/catalog?gender=men")} className={navLink}>{t.nav.men}</Link>
          <Link href={L("/catalog?gender=women")} className={navLink}>{t.nav.women}</Link>
          <Link href={L("/catalog?gender=kids")} className={navLink}>{t.nav.kids}</Link>
          <Link href={L("/catalog?category=accessories")} className={navLink}>{t.nav.accessories}</Link>
        </nav>
        <Link href={L("")} className="col-start-2 text-3xl font-semibold tracking-[0.12em]">ENZO</Link>
        <nav className="col-start-3 flex items-center justify-end gap-6">
          <Link href={L("/catalog")} className={`${navLink} flex items-center gap-2`}><Search /><span className="hidden lg:inline">{t.nav.search}</span></Link>
          <Link href={L("/login")} className={`${navLink} flex items-center gap-2`}><User /><span className="hidden lg:inline">{t.nav.login}</span></Link>
          <Link href={L("/wishlist")} className={`${navLink} hidden items-center gap-2 sm:flex`}><Heart /><span className="hidden lg:inline">{t.nav.wishlist}</span></Link>
          <CartBadge href={L("/cart")} label={t.nav.cart} />
        </nav>
      </div>
    </header>
  );
}
