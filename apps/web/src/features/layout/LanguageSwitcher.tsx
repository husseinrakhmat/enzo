"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { localeNames, locales, type Locale } from "@enzo/core/i18n";

const short: Record<Locale, string> = { uz: "UZ", "uz-Cyrl": "ЎЗ", ru: "RU", en: "EN" };

// Joriy sahifada qolgan holda tilni almashtiradi (/uz/catalog → /ru/catalog)
export function LanguageSwitcher({ locale, label }: { locale: Locale; label: string }) {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const close = (e: MouseEvent) => !ref.current?.contains(e.target as Node) && setOpen(false);
    document.addEventListener("click", close);
    return () => document.removeEventListener("click", close);
  }, []);
  const to = (l: Locale) => path.replace(/^\/[^/]+/, `/${l}`) || `/${l}`;
  return (
    <div ref={ref} className="relative">
      <button type="button" aria-label={label} aria-expanded={open} onClick={() => setOpen(!open)}
        className="flex items-center gap-1.5 rounded-full px-2.5 py-1 transition hover:bg-white/15 active:scale-95">
        <svg className="size-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3Z" /></svg>
        {short[locale]}
        <svg className={`size-3 transition ${open ? "rotate-180" : ""}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m6 9 6 6 6-6" /></svg>
      </button>
      {open && (
        <ul className="animate-drop-in absolute right-0 top-full z-50 mt-2 min-w-40 overflow-hidden rounded-2xl bg-surface p-1.5 text-ink normal-case tracking-normal shadow-raised">
          {locales.map((l) => (
            <li key={l}>
              <Link href={to(l)} onClick={() => setOpen(false)} hrefLang={l}
                className={`flex items-center justify-between rounded-xl px-3 py-2 text-[13px] hover:bg-mist ${l === locale ? "font-medium text-sage" : ""}`}>
                {localeNames[l]} <span className="text-[10px] tracking-widest text-ink-soft">{short[l]}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
