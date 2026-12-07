import type { Locale, Messages } from "@enzo/core/i18n";
import { ButtonLink } from "@/components/ui";

/*
  Fon videodagi xona bilan bir xil. Video seksiyaning 6%–96% oralig'ida, shuning uchun
  videodagi pol chizig'i (81.25%) seksiyada 79.1% ga tushadi — fon ham aynan shu yerda
  qorong'i soya bilan "polga" o'tadi va pastga qarab yorishadi (videodagidek).
*/
const ROOM = `linear-gradient(to bottom,
  #d3d9e1 0%, #d1d7df 6%, #cdd3db 17%, #c7d0d5 28.5%, #c1cacf 39.75%, #bbc4c9 51%, #b4bdc2 62%, #b1b7bd 73.5%, #afb5bb 79%,
  #949195 79.1%, #8b8a8d 82%, #959497 85%, #9c9b9e 89%, #a4a5aa 95%, #a6a7ac 100%)`;
// Videoning to'rt tomoni fonga erib ketadi
const MASK = {
  maskImage: "linear-gradient(to right, transparent, black 38%, black 86%, transparent), linear-gradient(to bottom, transparent, black 7%, black 93%, transparent)",
  maskComposite: "intersect",
  WebkitMaskComposite: "source-in",
} as const;
// Beton pol teksturasi (juda yengil shovqin)
const NOISE = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 .5 0 0 0 0 .5 0 0 0 0 .5 0 0 0 .5 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`;

export function Hero({ t, locale }: { t: Messages["home"]; locale: Locale }) {
  return (
    <section className="relative isolate flex h-[calc(100svh-6.5rem)] min-h-[560px] overflow-hidden" style={{ background: ROOM }}>
      {/* Video — o'ng tomonda, chap cheti fonga erib ketadi */}
      <div className="absolute inset-x-0 bottom-0 top-[79.1%] -z-20 opacity-[0.18] mix-blend-multiply" style={{ backgroundImage: NOISE }} aria-hidden />
      <video
        className="absolute right-[6vw] top-[6%] -z-10 h-[90%] w-auto max-w-none max-md:right-[-20vw] max-md:opacity-50"
        style={{ ...MASK, WebkitMaskImage: MASK.maskImage }} src="/hero/hero.mp4" poster="/hero/hero-poster.jpg"
        autoPlay muted loop playsInline preload="auto" aria-hidden
      />

      <div className="relative flex w-full flex-col justify-center gap-8 px-6 md:w-1/2 md:px-12">
        <p className="eyebrow tracking-[0.3em] text-ink/70">
          {t.newCollection.join(" ")}
        </p>
        <h1 className="font-display text-5xl leading-[1.05] md:text-7xl">
          {t.tagline.map((l, i) => <span key={l} className={i === 1 ? "block font-serif italic font-light text-sage-dark" : "block"}>{l}</span>)}
        </h1>
        <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-8">
          <ButtonLink href={`/${locale}/catalog`}>{t.shopNow} →</ButtonLink>
          <a href={`/${locale}/catalog?sort=new`} className="eyebrow border-b border-ink pb-1 text-[11px] tracking-[0.2em]">{t.exploreNew}</a>
        </div>
      </div>
    </section>
  );
}
