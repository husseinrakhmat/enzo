"use client";
import Link from "next/link";
import { CartBadge } from "@/features/cart/CartBadge";
import { useSignedIn } from "@/features/auth/useSignedIn";
import { AccountMenu, type MenuGroup } from "./AccountMenu";

const icon = "size-[18px] shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5";
const Search = () => <svg className={icon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>;
const User = () => <svg className={icon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><circle cx="12" cy="8" r="4" /><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6" /></svg>;
const Heart = () => <svg className={icon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M12 20s-7-4.4-9-9.2C1.7 7.6 4 4.5 7.2 4.5c2 0 3.6 1.2 4.8 2.8 1.2-1.6 2.8-2.8 4.8-2.8 3.2 0 5.5 3.1 4.2 6.3C19 15.6 12 20 12 20Z" /></svg>;

type Labels = { search: string; login: string; wishlist: string; cart: string; profile: string; logout: string };
export type Menu = { groups: MenuGroup[]; staff: { h: string; admin: [string, string][]; courier: [string, string][] } };
const navLink = "group flex items-center gap-2 font-luxe text-[11px] uppercase tracking-[0.2em] transition-colors hover:text-sage";

// Mehmon: qidiruv + "Kirish". Kirgan foydalanuvchi: qidiruv, sevimlilar, profil, savat.
export function AccountNav({ locale, t, menu }: { locale: string; t: Labels; menu: Menu }) {
  const signedIn = useSignedIn();
  const L = (p: string) => `/${locale}${p}`;
  return (
    <nav className="col-start-3 flex items-center justify-end gap-6">
      <Link href={L("/search")} className={navLink}><Search /><span className="hidden lg:inline">{t.search}</span></Link>
      {signedIn ? (
        <>
          <Link href={L("/wishlist")} className={`${navLink} animate-rise hidden sm:flex`}><Heart /><span className="hidden lg:inline">{t.wishlist}</span></Link>
          <span className="animate-rise"><AccountMenu groups={menu.groups} staff={menu.staff} label={t.profile} logout={t.logout} icon={<User />} /></span>
          <span className="animate-rise"><CartBadge href={L("/cart")} label={t.cart} /></span>
        </>
      ) : (
        <Link href={L("/login")} aria-busy={signedIn === null}
          className={`group flex items-center gap-2 rounded-full border border-ink/25 px-4 py-2 font-luxe text-[11px] uppercase tracking-[0.2em] transition duration-300 hover:border-sage hover:bg-sage hover:text-white active:scale-95 ${signedIn === null ? "opacity-0" : "animate-rise"}`}>
          <User /><span>{t.login}</span>
        </Link>
      )}
    </nav>
  );
}
