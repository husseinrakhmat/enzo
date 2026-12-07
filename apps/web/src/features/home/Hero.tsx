import type { Locale, Messages } from "@enzo/core/i18n";
import { ButtonLink } from "@/components/ui";

/*
  Sahna videoning o'z piksellaridan qurilgan:
  - wall.png — video o'ng chetidagi devor ustuni (barcha kadrlar medianasi — o'tib ketgan kiyimlar chiqarib tashlangan), gorizontal cho'zilgan;
  - floor.jpg — videodagi haqiqiy beton pol bo'lagi (yorug'lik trendi tekislangan, ko'zgu-takrorlanuvchi).
  Video seksiyadan 25% baland (tepasi — bo'sh devor — kesiladi), pastki cheti bilan polga tayanadi.
  Video kadri 720×1280; pol chizig'i 1034px → seksiyada 100% − (246/1280)·125% = 75.98%.
  O'lchamlar cqh'da — sahna, video va pol teksturasi doim bir xil masshtabda.
*/
const VIDEO_H = "125cqh";
const VIDEO_W = "70.31cqh"; // 720/1280 × 125
const FLOOR_H = "24.02cqh"; // 246/1280 × 125
const TILE_W = "48.83cqh"; // 500/1280 × 125 (ko'zgu juftligi)
const RIGHT = "clamp(1.5rem, 6vw, 7rem)";

// Faqat ingichka chegaralar: chapda javon (videoda kesilgan) yumshoq yo'qoladi, tepada devor tekis qo'shiladi
const MASK = {
  maskImage: "linear-gradient(to right, transparent, black 16%, black 91%, transparent), linear-gradient(to bottom, transparent 18%, black 24%)",
  maskComposite: "intersect",
  WebkitMaskComposite: "source-in",
} as const;

export function Hero({ t, locale }: { t: Messages["home"]; locale: Locale }) {
  return (
    <section
      className="relative isolate flex h-[calc(100svh-6.5rem)] min-h-[560px] overflow-hidden [container-type:size]"
      style={{ background: "#c6cfd4" }}
    >
      {/* Devor (cqh faqat ichki elementlarda ishlaydi — shuning uchun alohida qatlam) */}
      <div className="absolute inset-0 -z-30" style={{ background: `url(/hero/wall.png) center bottom / 100% ${VIDEO_H} no-repeat` }} aria-hidden />
      {/* Pol — videodagi beton tekstura, tayl chegarasi video o'ng chetiga to'g'rilangan */}
      <div
        className="absolute inset-x-0 bottom-0 -z-20"
        style={{ height: FLOOR_H, background: `url(/hero/floor.jpg) right calc(${RIGHT} - ${TILE_W} / 2) bottom / auto 100% repeat-x` }}
        aria-hidden
      />
      <video
        className="hero-video absolute bottom-0 -z-10 max-w-none max-md:opacity-40"
        style={{ ...MASK, WebkitMaskImage: MASK.maskImage, height: VIDEO_H, width: VIDEO_W, right: RIGHT }}
        src="/hero/hero.mp4" poster="/hero/hero-poster.jpg" autoPlay muted loop playsInline preload="auto" aria-hidden
      />

      <div className="relative flex w-full flex-col justify-center gap-8 px-6 pb-[18cqh] md:w-1/2 md:px-12">
        <p className="eyebrow animate-rise tracking-[0.3em] text-ink/70">{t.newCollection.join(" ")}</p>
        <h1 className="font-display text-5xl leading-[1.05] md:text-7xl">
          {t.tagline.map((l, i) => (
            <span key={l} className={`animate-rise block ${i === 1 ? "font-serif font-light italic text-sage-dark" : ""}`} style={{ "--d": 120 + i * 120 } as React.CSSProperties}>{l}</span>
          ))}
        </h1>
        <div className="animate-rise flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-8" style={{ "--d": 520 } as React.CSSProperties}>
          <ButtonLink href={`/${locale}/catalog`} className="group">
            {t.shopNow}<span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
          </ButtonLink>
          <a href={`/${locale}/catalog?sort=new`} className="link-underline eyebrow pb-1 text-[11px] tracking-[0.2em]">{t.exploreNew}</a>
        </div>
      </div>
    </section>
  );
}
