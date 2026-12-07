import type { Locale, Messages } from "@enzo/core/i18n";
import { ButtonLink } from "@/components/ui";

/*
  Fon videodagi xona bilan bir xil: devor gradienti + pol chizig'i (video balandligining 81.25%).
  Video hero balandligiga teng, shuning uchun pol chizig'i butun ekran bo'ylab davom etadi.
*/
const ROOM = "linear-gradient(to bottom, #d3d8e0 0%, #cad3d6 14%, #c1cacd 37%, #bbc3c7 60%, #b4b9bc 80.6%, #a2a4a5 81.25%, #9d9e9f 100%)";
const MASK = { maskImage: "linear-gradient(to right, transparent, black 42%), linear-gradient(to bottom, transparent, black 10%)", maskComposite: "intersect", WebkitMaskComposite: "source-in" } as const;

export function Hero({ t, locale }: { t: Messages["home"]; locale: Locale }) {
  return (
    <section className="relative isolate flex h-[calc(100svh-6.5rem)] min-h-[560px] overflow-hidden" style={{ background: ROOM }}>
      {/* Video — o'ng tomonda, chap cheti fonga erib ketadi */}
      <video
        className="absolute inset-y-0 right-0 -z-10 h-full w-auto max-w-none object-cover max-md:opacity-60"
        style={{ ...MASK, WebkitMaskImage: MASK.maskImage }} src="/hero/hero.mp4" poster="/hero/hero-poster.jpg"
        autoPlay muted loop playsInline preload="auto" aria-hidden
      />

      <div className="relative flex w-full flex-col justify-center gap-8 px-6 md:w-1/2 md:px-12">
        <p className="eyebrow tracking-[0.3em] text-ink/70">
          {t.newCollection.join(" ")}
        </p>
        <h1 className="text-5xl font-light uppercase leading-[1.05] tracking-[0.04em] md:text-7xl">
          {t.tagline.map((l) => <span key={l} className="block">{l}</span>)}
        </h1>
        <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-8">
          <ButtonLink href={`/${locale}/catalog`}>{t.shopNow} →</ButtonLink>
          <a href={`/${locale}/catalog?sort=new`} className="eyebrow border-b border-ink pb-1 text-[11px] tracking-[0.2em]">{t.exploreNew}</a>
        </div>
      </div>
    </section>
  );
}
