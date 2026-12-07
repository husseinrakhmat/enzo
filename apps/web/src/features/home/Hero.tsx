import type { Locale, Messages } from "@enzo/core/i18n";
import { ButtonLink } from "@/components/ui";
import { HeroVideo } from "./HeroVideo";

/*
  Sahna videoning o'z piksellaridan qurilgan:
  - wall.png — video o'ng chetidagi devor ustuni (barcha kadrlar medianasi — o'tib ketgan kiyimlar chiqarib tashlangan), gorizontal cho'zilgan;
  - floor.jpg — videodagi haqiqiy beton pol bo'lagi (yorug'lik trendi tekislangan, ko'zgu-takrorlanuvchi).
  Video seksiyadan 25% baland (tepasi — bo'sh devor — kesiladi), pastki cheti bilan polga tayanadi.
  Ilgich videoda chapdan kesilgan edi — chap 300px ko'zgu usulida davom ettirilgan (ikkinchi ustun bilan
  tugaydi, pastki qism statik kadrdan), boshi-oxiri 0.6s crossfade bilan choksiz loop. Kadr 1020×1280; pol chizig'i 1034px → seksiyada 100% − (246/1280)·125% = 75.98%.
  O'lchamlar cqh'da — sahna, video va pol teksturasi doim bir xil masshtabda.
*/
const VIDEO_H = "125cqh";
const VIDEO_W = "99.61cqh"; // 1020/1280 × 125
const FLOOR_H = "24.02cqh"; // 246/1280 × 125
const TILE_W = "48.83cqh"; // 500/1280 × 125 (ko'zgu juftligi)
const RIGHT = "clamp(1.5rem, 6vw, 7rem)";

// Blur yo'q — faqat bir necha piksellik chegaralar, tepada esa bo'sh devor tekis qo'shiladi
const MASK = {
  maskImage: "linear-gradient(to right, transparent, black 14%, black 94%, transparent), linear-gradient(to bottom, transparent 18%, black 24%)",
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
      <HeroVideo className="hero-video absolute bottom-0 -z-10 max-w-none max-md:opacity-40"
        style={{ ...MASK, WebkitMaskImage: MASK.maskImage, height: VIDEO_H, width: VIDEO_W, right: RIGHT }} />

      <div className="hero-copy relative flex w-full flex-col justify-center gap-8 px-6 pb-[18cqh] md:w-[44%] md:px-12">
        <p className="eyebrow animate-spread tracking-[0.3em] text-ink/70">{t.newCollection.join(" ")}</p>
        <h1 className="font-display text-5xl leading-[1.05] md:text-7xl">
          {t.tagline.map((l, i) => (
            <span key={l} className="line-mask">
              <span className={`animate-line ${i === 1 ? "font-serif font-light italic text-sage-dark" : ""}`} style={{ "--d": 150 + i * 140 } as React.CSSProperties}>{l}</span>
            </span>
          ))}
        </h1>
        <div className="animate-rise flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-8" style={{ "--d": 650 } as React.CSSProperties}>
          <span data-magnetic>
            <ButtonLink href={`/${locale}/catalog`} className="group">
              {t.shopNow}<span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
            </ButtonLink>
          </span>
          <a href={`/${locale}/catalog?sort=new`} className="link-underline eyebrow pb-1 text-[11px] tracking-[0.2em]">{t.exploreNew}</a>
        </div>
      </div>
    </section>
  );
}
