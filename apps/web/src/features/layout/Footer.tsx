import Link from "next/link";
import { getDictionary, getLocale } from "@/i18n";

export async function Footer() {
  const [t, locale] = await Promise.all([getDictionary(), getLocale()]);
  const f = t.footer;
  const L = (p: string) => `/${locale}${p}`;
  const cols = [
    { title: f.shop, links: [[t.nav.women, "/catalog?gender=women"], [t.nav.men, "/catalog?gender=men"], [t.nav.kids, "/catalog?gender=kids"], [t.nav.accessories, "/catalog?category=accessories"]] },
    { title: f.help, links: [[f.delivery, "/help/delivery"], [f.returns, "/help/returns"], [t.nav.track, "/orders"], [f.contacts, "/contacts"]] },
    { title: f.about, links: [[f.about, "/about"], [f.privacy, "/privacy"], [f.offer, "/offer"]] },
  ];
  const pay = ["Click", "Payme", "Uzum", "Visa", "Humo", "Uzcard", f.cash];
  return (
    <footer className="mt-auto bg-ink text-white/80">
      <div className="mx-auto grid max-w-[1400px] gap-12 px-6 py-16 md:grid-cols-[1.4fr_repeat(3,1fr)] md:px-12">
        <div data-reveal>
          <Link href={L("")} className="font-logo text-4xl tracking-[0.18em] text-white">ENZO</Link>
          <p className="mt-3 font-script text-3xl text-moss">{t.home.slogan}</p>
          <p className="mt-6 max-w-xs text-sm text-white/60">{t.brand.tagline}</p>
        </div>
        {cols.map((c, i) => (
          <nav key={c.title} data-reveal style={{ "--d": (i + 1) * 100 } as React.CSSProperties}>
            <h3 className="eyebrow text-white/50">{c.title}</h3>
            <ul className="mt-5 space-y-3 text-sm">
              {c.links.map(([label, href]) => <li key={href}><Link href={L(href)} className="link-underline-hover transition-colors hover:text-moss">{label}</Link></li>)}
            </ul>
          </nav>
        ))}
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-[1400px] flex-col gap-4 px-6 py-6 text-xs text-white/50 md:flex-row md:items-center md:justify-between md:px-12">
          <p>© 2026 ENZO. {f.rights}.</p>
          <div className="flex flex-wrap items-center gap-2">
            <span className="mr-1">{f.payments}:</span>
            {pay.map((p) => <span key={p} className="rounded-full border border-white/15 px-3 py-1 text-white/70">{p}</span>)}
          </div>
        </div>
      </div>
    </footer>
  );
}
