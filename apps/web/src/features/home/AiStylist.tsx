"use client";
import { useEffect, useRef, useState } from "react";
import type { Locale, Messages } from "@enzo/core/i18n";
import type { Product } from "@/features/catalog/types";
import { Stylist } from "@/features/recommendations/Stylist";

type T = Messages["home"]["ai"];

// Stilist salomi: ko'ringanda yozuv mashinkasidek teriladi
function Typed({ text }: { text: string }) {
  const el = useRef<HTMLParagraphElement>(null);
  const [n, setN] = useState(0);
  useEffect(() => {
    let id = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      let k = 0;
      id = window.setInterval(() => { k += 1; setN(k); if (k >= text.length) clearInterval(id); }, 22);
    }, { threshold: 0.6 });
    if (el.current) io.observe(el.current);
    return () => { io.disconnect(); clearInterval(id); };
  }, [text]);
  return (
    <p ref={el} className="relative text-[15px] leading-relaxed text-ink" aria-label={text}>
      <span aria-hidden className="invisible">{text}</span>
      <span aria-hidden className="absolute inset-0">{text.slice(0, n)}{n < text.length && <span className="ai-caret" />}</span>
    </p>
  );
}

export function AiStylist({ t, stylist, products, locale }: { t: T; stylist: Messages["stylist"]; products: Product[]; locale: Locale }) {
  return (
    <section id="stylist" className="ai relative isolate scroll-mt-20 overflow-hidden py-24 text-ivory md:py-32">
      {/* Aurora fon + don (grain) */}
      <div className="absolute inset-0 -z-10" aria-hidden>
        <span className="ai-aurora ai-a1" /><span className="ai-aurora ai-a2" /><span className="ai-aurora ai-a3" />
        <span className="ai-grain" />
      </div>

      <div className="mx-auto grid max-w-[1400px] grid-cols-[minmax(0,1fr)] items-center gap-16 px-6 md:px-12 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
        <div>
          <p data-reveal className="flex items-center gap-3 text-[11px] tracking-[0.35em] text-ivory/70 uppercase">
            <span className="ai-live" />{t.eyebrow} · {t.live}
          </p>
          <p data-reveal className="ai-script mt-6 font-script text-6xl md:text-7xl">{t.accent}</p>
          <h2 data-reveal className="mt-2 font-display text-5xl leading-[1.02] font-light md:text-7xl">{t.title}</h2>
          <p data-reveal className="mt-6 max-w-md leading-relaxed text-ivory/70">{t.text}</p>
          <ul data-reveal className="mt-12 grid max-w-lg grid-cols-3 border-t border-ivory/15">
            {[t.f1, t.f2, t.f3].map((f, k) => (
              <li key={f} className="border-ivory/15 pt-5 pr-4 text-[11px] leading-snug tracking-[0.12em] text-ivory/80 uppercase [&:not(:first-child)]:border-l [&:not(:first-child)]:pl-4">
                <span className="mb-2 block font-display text-2xl tracking-normal text-[#e3c79b] normal-case">0{k + 1}</span>{f}
              </li>
            ))}
          </ul>
        </div>

        <div data-reveal="scale" className="relative">
          {/* Orqadagi tahririy suratlar — sekin suzadi */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/showcase/body-06.webp" alt="" aria-hidden loading="lazy" className="ai-photo ai-p1" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/showcase/body-07.webp" alt="" aria-hidden loading="lazy" className="ai-photo ai-p2" />

          {/* Konsol: aylanuvchi oltin-yashil hoshiya */}
          <div className="ai-console relative rounded-[2rem] p-px">
            <div className="relative rounded-[calc(2rem-1px)] bg-[#f6f1ea]/95 p-6 text-ink backdrop-blur-xl md:p-8">
              <div className="flex items-center gap-3">
                <span className="ai-orb" aria-hidden />
                <div className="leading-tight">
                  <p className="font-display text-lg">ENZO Stylist</p>
                  <p className="flex items-center gap-1.5 text-[10px] tracking-[0.2em] text-ink-soft uppercase"><span className="size-1.5 rounded-full bg-[#4f9a62]" />{t.live}</p>
                </div>
              </div>
              <div className="ai-bubble mt-6 rounded-2xl rounded-tl-sm bg-white p-4 shadow-[0_10px_30px_-18px_rgb(0_0_0/0.4)]">
                <Typed text={t.hello} />
              </div>
              <div className="mt-6">
                <Stylist products={products} t={stylist} locale={locale} suggestions={t.chips.split("|")} compact />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
