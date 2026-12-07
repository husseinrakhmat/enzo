"use client";
import { useEffect, useRef } from "react";
import { formatMoney, type Locale } from "@enzo/core/i18n";

// Summa o'zgarganda raqamlar silliq "sanab" boradi
export function Odometer({ value, locale, className = "" }: { value: number; locale: Locale; className?: string }) {
  const el = useRef<HTMLSpanElement>(null);
  const from = useRef(value);
  useEffect(() => {
    const a = from.current, b = value, t0 = performance.now();
    if (a === b || matchMedia("(prefers-reduced-motion: reduce)").matches) { from.current = b; if (el.current) el.current.textContent = formatMoney(b, locale); return; }
    let raf = 0;
    const tick = (now: number) => {
      const k = Math.min(1, (now - t0) / 700), e = 1 - Math.pow(1 - k, 4);
      const v = Math.round((a + (b - a) * e) / 1000) * 1000;
      if (el.current) el.current.textContent = formatMoney(k === 1 ? b : v, locale);
      from.current = a + (b - a) * e;
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value, locale]);
  return <span ref={el} className={`tabular-nums ${className}`}>{formatMoney(value, locale)}</span>;
}
