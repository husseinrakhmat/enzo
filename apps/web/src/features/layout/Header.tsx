import Link from "next/link";
import { Suspense } from "react";
import { getDictionary, getLocale } from "@/i18n";
import { AccountNav, type Menu } from "./AccountNav";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { ScrollState } from "./ScrollState";
import { TopLinks } from "./TopLinks";

const MENU: Record<string, { me: string; home: string; staff: string; admin: string; kit: string; courier: string }> = {
  uz: { me: "Hisobim", home: "Bosh sahifa", staff: "Xodimlar", admin: "Admin panel", kit: "Dizayn to'plami", courier: "Kuryer paneli" },
  "uz-Cyrl": { me: "Ҳисобим", home: "Бош саҳифа", staff: "Ходимлар", admin: "Админ панел", kit: "Дизайн тўплами", courier: "Курьер панели" },
  ru: { me: "Мой аккаунт", home: "Главная", staff: "Сотрудникам", admin: "Админ-панель", kit: "Дизайн-кит", courier: "Панель курьера" },
  en: { me: "My account", home: "Home", staff: "Staff", admin: "Admin panel", kit: "Design kit", courier: "Courier panel" },
};

export async function Header() {
  const [t, locale] = await Promise.all([getDictionary(), getLocale()]);
  const L = (p: string) => `/${locale}${p}`;
  const f = t.footer;
  const M = MENU[locale] ?? MENU.uz;
  const menu: Menu = {
    groups: [
      { h: M.me, links: [[t.nav.profile, L("/profile")], [t.nav.orders, L("/orders")], [t.ret.title, L("/returns")], [t.nav.wishlist, L("/wishlist")], [t.nav.cart, L("/cart")]] },
      { h: f.shop, links: [[t.nav.catalog, L("/catalog")], ["Showroom", L("/looks")], [t.nav.search, L("/search")], [M.home, L("")]] },
      { h: f.help, links: [[f.delivery, L("/help/delivery")], [f.returns, L("/help/returns")], [f.contacts, L("/contacts")], [f.about, L("/about")], [f.privacy, L("/privacy")], [f.offer, L("/offer")]] },
    ],
    staff: { h: M.staff, admin: [[M.admin, L("/admin")], [M.kit, L("/ui")]], courier: [[M.courier, L("/courier")]] },
  };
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
        <AccountNav locale={locale} t={{ search: t.nav.search, login: t.nav.login, wishlist: t.nav.wishlist, cart: t.nav.cart, profile: t.nav.profile, logout: t.nav.logout }} menu={menu} />
      </div>
    </header>
  );
}
