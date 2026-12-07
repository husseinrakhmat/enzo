import Link from "next/link";
import type { Locale, Messages } from "@enzo/core/i18n";

// "Cheklangan vaqt" taklifi: matn + harakatlanuvchi butik rasmi va aylanuvchi muhr
export function Offers({ t, locale }: { t: Messages["offers"]; locale: Locale }) {
  return (
    <section className="offers py-20 md:py-28">
      <div className="mx-auto grid max-w-[1400px] items-center gap-14 px-6 md:grid-cols-[1fr_1.25fr] md:gap-20 md:px-12">
        <div>
          <p data-reveal className="flex items-center gap-3 text-[11px] tracking-[0.35em] text-ink-soft uppercase">
            <span className="offers-dot" />{t.eyebrow}
          </p>
          <h2 data-reveal="words" className="mt-6 font-display text-4xl leading-[1.05] font-light md:text-6xl">
            {t.title.split(" ").map((w, i) => (
              <span key={i}>{i > 0 && " "}<span className="w"><span style={{ ["--i" as string]: i }}>{w}</span></span></span>
            ))}
          </h2>
          <p data-reveal className="mt-6 max-w-md leading-relaxed text-ink-soft">{t.text}</p>
          <div data-reveal className="mt-10 flex flex-wrap gap-4">
            <Link href={`/${locale}/catalog`} className="offers-btn offers-btn-fill">{t.shop}<span aria-hidden>→</span></Link>
            <Link href={`/${locale}/catalog?sort=new`} className="offers-btn">{t.explore}</Link>
          </div>
        </div>

        <div data-reveal="scale" className="relative">
          <div className="offers-frame relative aspect-[3/2] overflow-hidden rounded-[2rem]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/offers/boutique.webp" alt="" loading="lazy" className="offers-img absolute inset-0 size-full object-cover" />
            <span className="offers-light" aria-hidden />
          </div>
          {/* Aylanuvchi muhr */}
          <div className="offers-seal absolute -top-10 -left-8 grid size-32 place-items-center rounded-full bg-ink text-ivory md:-left-12 md:size-40" aria-hidden>
            <svg viewBox="0 0 100 100" className="offers-ring absolute inset-0 size-full">
              <defs><path id="offers-c" d="M50 50 m-38 0 a38 38 0 1 1 76 0 a38 38 0 1 1 -76 0" /></defs>
              <text className="fill-current text-[8px] uppercase"><textPath href="#offers-c" textLength="236" lengthAdjust="spacing">{t.ring}</textPath></text>
            </svg>
            <span className="font-display text-3xl md:text-4xl">−30%</span>
          </div>
        </div>
      </div>
    </section>
  );
}
