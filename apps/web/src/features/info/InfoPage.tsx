import Link from "next/link";
import { Suspense } from "react";
import { formatMoney, type Locale } from "@enzo/core/i18n";
import { listZones } from "@/features/orders/zones";
import { getLocale } from "@/i18n";
import { COMPANY, infoPack, type Slug } from "./content";
import { Copy, Toc } from "./Toc";

type P = ReturnType<typeof infoPack>;

async function Zones({ ui, locale }: { ui: P["ui"]; locale: Locale }) {
  const zones = await listZones();
  const sorted = [...zones].sort((a, b) => (a.region === "*" ? 1 : b.region === "*" ? -1 : 0));
  return (
    <div className="inf-zones">
      {sorted.map((z, k) => (
        <div key={z.region} className="inf-zone" data-reveal="card" style={{ ["--d" as string]: k * 90 }}>
          <p className="eyebrow text-ink-soft">{z.region === "*" ? ui.other : ui.city}</p>
          <p className="mt-4 font-display text-4xl tabular-nums">{z.fee ? formatMoney(z.fee, locale) : ui.free}</p>
          {z.free_from != null && <p className="mt-2 text-sm text-ink-soft">{formatMoney(z.free_from, locale)} {ui.from.replace(/^—\s*/, "")}</p>}
          <span className="inf-zone-line" aria-hidden />
        </div>
      ))}
    </div>
  );
}

function Steps({ ui, locale }: { ui: P["ui"]; locale: Locale }) {
  return (
    <div className="inf-steps" data-reveal>
      <ol>
        {ui.steps.split("|").map((s, i) => (
          <li key={s} style={{ ["--i" as string]: i }}><span className="tabular-nums">{String(i + 1).padStart(2, "0")}</span>{s}</li>
        ))}
      </ol>
      <div className="mt-6 flex flex-wrap items-center gap-4">
        <Link href={`/${locale}/orders`} className="inf-cta">{ui.start}<i aria-hidden>→</i></Link>
        <span className="text-sm text-ink-soft">{ui.days}</span>
      </div>
    </div>
  );
}

function Contacts({ ui }: { ui: P["ui"] }) {
  const cards = [
    { k: "Telegram", v: `@${COMPANY.telegram}`, href: `https://t.me/${COMPANY.telegram}` },
    { k: "Telegram", v: `@${COMPANY.telegram2}`, href: `https://t.me/${COMPANY.telegram2}` },
    { k: ui.phone, v: COMPANY.phone, href: `tel:${COMPANY.phone.replace(/\s/g, "")}` },
    { k: ui.email, v: COMPANY.email, href: `mailto:${COMPANY.email}` },
    { k: "Instagram", v: `@${COMPANY.instagram}`, href: `https://instagram.com/${COMPANY.instagram}` },
    { k: ui.hours, v: COMPANY.hours, href: null },
    { k: ui.address, v: ui.addr, href: null },
  ];
  return (
    <div className="inf-cards">
      {cards.map((c, k) => (
        <div key={c.v} className="inf-card" data-reveal="card" style={{ ["--d" as string]: k * 70 }}>
          <p className="eyebrow text-ink-soft">{c.k}</p>
          {c.href ? <a href={c.href} target={c.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className="mt-3 block font-display text-2xl link-underline-hover">{c.v}</a>
            : <p className="mt-3 font-display text-2xl">{c.v}</p>}
          {c.href && <Copy text={c.v} label={ui.copy} done={ui.copied} />}
        </div>
      ))}
    </div>
  );
}

/** Footer sahifalari: yetkazish, qaytarish, aloqa, biz haqimizda, maxfiylik, oferta */
export async function InfoPage({ slug }: { slug: Slug }) {
  const locale = await getLocale();
  const { ui, pages } = infoPack(locale);
  const p = pages[slug];
  const legal = slug === "privacy" || slug === "offer";
  return (
    <main className="inf mx-auto w-full max-w-[1400px] px-6 pt-16 pb-24 md:px-12 md:pt-24">
      <header className="inf-hero">
        <p className="eyebrow text-sage">{p.eyebrow}</p>
        <h1 className="mt-5 font-display text-5xl leading-[0.95] font-light md:text-8xl">
          {p.title.split(" ").map((w, k) => <span key={k} className="shop-mask"><span style={{ ["--d" as string]: 1 + k }}>{w}</span></span>)}
        </h1>
        <p className="inf-lead mt-6 max-w-2xl text-lg text-ink-soft">{p.lead}</p>
        {legal && <p className="mt-4 text-xs text-ink-soft">{ui.updated}: {ui.date}</p>}
      </header>

      {slug === "delivery" && <Suspense fallback={<div className="inf-zones h-44" />}><Zones ui={ui} locale={locale} /></Suspense>}
      {slug === "returns" && <Steps ui={ui} locale={locale} />}
      {slug === "contacts" && <Contacts ui={ui} />}

      <div className="mt-16 grid gap-12 md:mt-24 md:grid-cols-[240px_1fr] md:gap-20">
        <aside className="hidden md:block"><Toc items={p.secs.map((s) => s.h)} label={ui.toc} /></aside>
        <article className="inf-body">
          {p.secs.map((s, i) => (
            <section key={s.h} id={`s${i + 1}`} className="inf-sec" data-reveal>
              <span className="inf-num tabular-nums" aria-hidden>{String(i + 1).padStart(2, "0")}</span>
              <h2 className="font-display text-3xl md:text-4xl">{s.h.replace(/^\d+\.\s*/, "")}</h2>
              {s.p.map((t) => <p key={t} className="mt-4 max-w-2xl leading-relaxed text-ink-soft">{t}</p>)}
            </section>
          ))}
        </article>
      </div>

      {slug !== "contacts" && (
        <aside className="inf-ask" data-reveal="scale">
          <p className="font-display text-3xl md:text-5xl">{ui.ask}</p>
          <a href={`https://t.me/${COMPANY.telegram}`} target="_blank" rel="noreferrer" className="inf-cta is-light">{ui.write}<i aria-hidden>↗</i></a>
        </aside>
      )}
    </main>
  );
}
