import Link from "next/link";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { adminT } from "@/features/admin/t";
import { getLocale } from "@/i18n";

export const metadata: Metadata = { robots: { index: false, follow: false } };

export default async function AdminLayout({ children }: { children: ReactNode }) {
  const locale = await getLocale();
  const t = adminT(locale);
  const base = `/${locale}/admin`;
  const nav = [["", t.nav.home], ["/orders", t.nav.orders], ["/products", t.nav.products], ["/promotions", t.nav.promotions], ["/couriers", t.nav.couriers], ["/returns", t.nav.returns], ["/agent", t.nav.agent]] as const;
  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-8">
      <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
        <h1 className="text-2xl font-semibold">{t.title}</h1>
        <nav className="flex flex-wrap gap-1">
          {nav.map(([p, l]) => <Link key={p} href={base + p} className="rounded-full px-4 py-1.5 text-sm text-ink-soft transition hover:bg-mist/60 hover:text-ink">{l}</Link>)}
        </nav>
      </div>
      {children}
    </main>
  );
}
