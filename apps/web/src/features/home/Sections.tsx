import Link from "next/link";
import type { Locale, Messages } from "@enzo/core/i18n";
import { ProductCard } from "@/features/catalog/ProductCard";
import type { Product, ProductCardData } from "@/features/catalog/types";
import { Stylist } from "@/features/recommendations/Stylist";

const Arrow = ({ className = "size-4" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M5 12h14m-5-5 5 5-5 5" /></svg>
);

// Sarlavhani so'zlarga bo'lib, har birini niqob ichidan ko'taradi
export function Words({ text, d = 0 }: { text: string; d?: number }) {
  return text.split(" ").map((w, i) => (
    <span key={i} className="w" style={{ "--i": i, "--d": d } as React.CSSProperties}><span>{w}</span>{" "}</span>
  ));
}

// Bo'lim sarlavhasi: eyebrow + display sarlavha + ixtiyoriy "hammasi" havolasi
function Heading({ eyebrow, title, accent, href, more }: { eyebrow: string; title: string; accent?: string; href?: string; more?: string }) {
  return (
    <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
      <div>
        <p data-reveal="fade" className="eyebrow flex items-center gap-3 text-ink-soft"><span className="inline-block h-px w-8 bg-sage" />{eyebrow}</p>
        <h2 data-reveal="words" className="mt-4 font-display text-4xl leading-tight md:text-6xl">
          <Words text={title} />{accent && <span className="ml-3 font-script text-5xl font-normal text-sage md:text-6xl">{accent}</span>}
        </h2>
      </div>
      {href && more && (
        <Link data-reveal="fade" href={href} className="group link-underline flex items-center gap-2 pb-1 text-sm">
          {more}<Arrow className="size-4 transition group-hover:translate-x-1" />
        </Link>
      )}
    </div>
  );
}

const wrap = "mx-auto w-full max-w-[1400px] px-6 md:px-12";

export function Categories({ t, nav, locale }: { t: Messages["home"]["categories"]; nav: Messages["nav"]; locale: Locale }) {
  const items = [
    { label: nav.women, href: "/catalog?gender=women", bg: "from-[#e8ddd3] to-[#c9bdaf]", tall: true },
    { label: nav.men, href: "/catalog?gender=men", bg: "from-[#dbe2dc] to-[#a7b8a7]" },
    { label: nav.kids, href: "/catalog?gender=kids", bg: "from-[#e3e7ea] to-[#b9c4ca]" },
    { label: nav.accessories, href: "/catalog?category=accessories", bg: "from-[#ece6dc] to-[#d6cbbd]" },
  ];
  return (
    <section className={`${wrap} py-24`}>
      <Heading eyebrow={t.eyebrow} title={t.title} />
      <div className="grid grid-cols-2 gap-5 md:grid-cols-4">
        {items.map((c, i) => (
          <div key={c.href} data-reveal className={i % 2 ? "md:mt-10" : ""} style={{ "--d": i * 110 } as React.CSSProperties}>
          <Link href={`/${locale}${c.href}`} data-tilt
            className={`group relative flex aspect-[3/4] flex-col justify-between overflow-hidden rounded-card bg-gradient-to-br ${c.bg} p-6 shadow-soft`}>
            <span className="spotlight pointer-events-none absolute inset-0" aria-hidden />
            <span className="pointer-events-none absolute -right-10 -top-10 size-48 rounded-full bg-white/30 blur-2xl transition duration-700 group-hover:scale-150" aria-hidden />
            <span className="relative font-display text-7xl text-white/50 transition duration-700 ease-out-soft group-hover:translate-x-2 group-hover:text-white/70 md:text-8xl">0{i + 1}</span>
            <div className="relative">
              <p className="font-script text-3xl text-ink/60">{t.accent}</p>
              <div className="mt-1 flex items-center justify-between">
                <h3 className="font-display text-2xl md:text-3xl">{c.label}</h3>
                <span className="grid size-10 place-items-center rounded-full bg-surface/80 transition duration-300 group-hover:rotate-[-45deg] group-hover:bg-sage group-hover:text-white"><Arrow /></span>
              </div>
            </div>
          </Link>
          </div>
        ))}
      </div>
    </section>
  );
}

export function ProductRail({ eyebrow, title, more, href, items, locale, saleLabel, tone }: {
  eyebrow: string; title: string; more: string; href: string; items: ProductCardData[]; locale: Locale; saleLabel: string; tone?: "mist";
}) {
  if (!items.length) return null;
  return (
    <section className={tone === "mist" ? "bg-mist/60 py-24" : "py-24"}>
      <div className={wrap}>
        <Heading eyebrow={eyebrow} title={title} href={href} more={more} />
        <div className="-mx-6 flex snap-x gap-5 overflow-x-auto px-6 pb-4 md:mx-0 md:grid md:grid-cols-4 md:overflow-visible md:px-0">
          {items.map((p, i) => (
            <div key={p.id} className="w-[70vw] shrink-0 snap-start sm:w-[42vw] md:w-auto">
              <ProductCard product={p} locale={locale} saleLabel={saleLabel} delay={(i % 4) * 120} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function AiStylist({ t, stylist, products, locale }: { t: Messages["home"]["ai"]; stylist: Messages["stylist"]; products: Product[]; locale: Locale }) {
  return (
    <section className={`${wrap} py-24`}>
      <div data-reveal="scale" className="group/ai relative overflow-hidden rounded-[2.5rem] bg-sage px-6 py-16 text-white shadow-raised md:px-16 md:py-20">
        <div className="pointer-events-none absolute -right-24 -top-24 size-96 animate-[float_9s_ease-in-out_infinite] rounded-full bg-moss/40 blur-3xl" aria-hidden />
        <div className="pointer-events-none absolute -bottom-32 left-1/3 size-80 animate-[float_12s_ease-in-out_infinite_reverse] rounded-full bg-mist/20 blur-3xl" aria-hidden />
        <div className="relative grid gap-10 md:grid-cols-[1fr_1.1fr] md:items-center">
          <div>
            <p className="eyebrow text-white/70">{t.eyebrow}</p>
            <p data-reveal="fade" style={{ "--d": 300 } as React.CSSProperties} className="mt-4 font-script text-5xl text-mist md:text-6xl">{t.accent}</p>
            <h2 data-reveal="words" className="font-display text-4xl leading-tight md:text-5xl"><Words text={t.title} d={350} /></h2>
            <p data-reveal style={{ "--d": 600 } as React.CSSProperties} className="mt-5 max-w-md text-white/80">{t.text}</p>
          </div>
          <div data-reveal style={{ "--d": 700 } as React.CSSProperties} className="text-ink"><Stylist products={products} t={stylist} locale={locale} /></div>
        </div>
      </div>
    </section>
  );
}

const benefitIcons = [
  "M3 7h11v9H3zM14 10h4l3 3v3h-7M7 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4Zm10 0a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z",
  "M4 12a8 8 0 1 0 2.3-5.7M4 4v4h4",
  "M12 3 5 6v6c0 4 3 7 7 9 4-2 7-5 7-9V6l-7-3Zm-3 9 2 2 4-4",
  "M12 3l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.4 6.8 19.1l1-5.8L3.5 9.2l5.9-.9L12 3Z",
];
export function Benefits({ t }: { t: Messages["home"]["benefits"] }) {
  return (
    <section className="border-y border-line bg-surface">
      <div className={`${wrap} grid grid-cols-2 gap-x-6 gap-y-10 py-14 md:grid-cols-4`}>
        {t.map((b, i) => (
          <div key={b.title} data-reveal className="group flex gap-4" style={{ "--d": i * 100 } as React.CSSProperties}>
            <span className="grid size-12 shrink-0 place-items-center rounded-full bg-mist text-sage transition duration-500 ease-spring group-hover:scale-110 group-hover:bg-sage group-hover:text-white">
              <svg className="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"><path className="draw" pathLength={1} d={benefitIcons[i]} /></svg>
            </span>
            <div>
              <h3 className="font-serif text-xl">{b.title}</h3>
              <p className="mt-1 text-sm text-ink-soft">{b.text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function TelegramCta({ t }: { t: Messages["home"]["telegram"] }) {
  const href = process.env.NEXT_PUBLIC_TELEGRAM_CHANNEL ?? "https://t.me";
  return (
    <section className={`${wrap} py-24 text-center`}>
      <p data-reveal className="font-script text-5xl text-sage md:text-6xl">{t.accent}</p>
      <h2 data-reveal="words" className="mx-auto mt-2 max-w-3xl font-display text-3xl leading-snug md:text-5xl"><Words text={t.title} d={150} /></h2>
      <div data-reveal style={{ "--d": 500 } as React.CSSProperties}>
      <span data-magnetic>
      <a href={href} target="_blank" rel="noopener noreferrer"
        className="group mt-10 inline-flex items-center gap-3 rounded-full bg-ink px-8 py-4 text-sm text-white shadow-soft transition duration-300 hover:-translate-y-0.5 hover:bg-sage hover:shadow-raised active:scale-95">
        <svg className="size-5 transition duration-500 ease-spring group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:-rotate-12" viewBox="0 0 24 24" fill="currentColor"><path d="M21.4 4.6 2.9 11.7c-1.3.5-1.2 1.2-.2 1.5l4.7 1.5 1.8 5.6c.2.7.4.9.9.9.4 0 .6-.2.9-.5l2.3-2.2 4.7 3.5c.9.5 1.5.2 1.7-.8L22.9 6c.3-1.3-.5-1.9-1.5-1.4ZM9.6 14.2l8.6-5.4c.4-.3.8-.1.5.2l-7.1 6.4-.3 3.2-1.7-4.4Z" /></svg>
        {t.cta}
      </a>
      </span>
      </div>
    </section>
  );
}

// Cheksiz yuguruvchi lenta (kursor ustida to'xtaydi)
export function Marquee({ items }: { items: string[] }) {
  const row = items.flatMap((t, i) => [
    <span key={`t${i}`} className="font-display text-3xl uppercase tracking-[0.08em] md:text-5xl">{t}</span>,
    <span key={`s${i}`} className="font-script text-4xl text-sage md:text-6xl">✦</span>,
  ]);
  return (
    <div className="marquee overflow-hidden border-b border-line bg-ivory py-7" aria-hidden>
      <div className="marquee-track flex w-max items-center gap-10 whitespace-nowrap pr-10">{row}{row.map((el, i) => <span key={`b${i}`} className="contents">{el}</span>)}</div>
    </div>
  );
}
