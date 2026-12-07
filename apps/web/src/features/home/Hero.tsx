import Image from "next/image";
import type { Locale, Messages } from "@enzo/core/i18n";
import { ButtonLink } from "@/components/ui";

// Brend fotosi: shaffof fonli PNG qo'yilsa shu yerda yo'lni almashtiring
const MODEL = { src: "/hero/model.svg", width: 400, height: 900 };

export function Hero({ t, locale }: { t: Messages["home"]; locale: Locale }) {
  return (
    <section className="relative isolate flex min-h-[calc(100svh-7rem)] flex-col overflow-hidden px-6 pb-10 pt-10 md:px-12">
      {/* Shior */}
      <div className="eyebrow z-20 leading-6 tracking-[0.3em]">
        {t.tagline.map((l) => <p key={l}>{l}</p>)}
        <span className="mt-3 block h-px w-8 bg-ink" />
      </div>

      {/* Katta brend yozuvi */}
      <h1 aria-label="ENZO" className="pointer-events-none absolute inset-x-0 top-1/2 -z-10 -translate-y-[42%] select-none text-center text-[34vw] font-semibold leading-none tracking-[-0.02em] text-ink md:text-[27vw]">
        ENZO
      </h1>

      {/* Model — harflar orasida */}
      <div className="absolute bottom-0 left-1/2 z-10 h-[78%] w-auto -translate-x-[58%] md:h-[88%]">
        <Image src={MODEL.src} alt="" width={MODEL.width} height={MODEL.height} priority className="h-full w-auto object-contain drop-shadow-[0_30px_30px_rgb(60_50_40/0.18)]" />
      </div>

      {/* Pastki qism */}
      <div className="z-20 mt-auto flex items-end justify-between gap-6">
        <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-8">
          <ButtonLink href={`/${locale}/catalog`}>{t.shopNow}</ButtonLink>
          <a href={`/${locale}/catalog?sort=new`} className="eyebrow border-b border-ink pb-1 text-[11px] tracking-[0.2em]">{t.exploreNew}</a>
        </div>
        <div className="eyebrow hidden text-right leading-6 tracking-[0.3em] sm:block">
          {t.newCollection.map((l) => <p key={l}>{l}</p>)}
          <span className="ml-auto mt-3 block h-px w-8 bg-ink" />
        </div>
      </div>
    </section>
  );
}
