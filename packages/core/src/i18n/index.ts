import { messages, type Messages } from "./messages";

export const locales = ["uz", "uz-Cyrl", "ru", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "uz";
export const localeNames: Record<Locale, string> = { uz: "O'zbekcha", "uz-Cyrl": "Ўзбекча", ru: "Русский", en: "English" };

export const isLocale = (v: string): v is Locale => (locales as readonly string[]).includes(v);
export const getMessages = (locale: Locale): Messages => messages[locale];
export type { Messages };

// Accept-Language bo'yicha eng mos til.
export function matchLocale(header: string | null): Locale {
  for (const part of (header ?? "").split(",")) {
    const tag = part.split(";")[0].trim().toLowerCase();
    if (tag.startsWith("uz-cyrl")) return "uz-Cyrl";
    const base = tag.split("-")[0];
    if (isLocale(base)) return base;
  }
  return defaultLocale;
}

const intlTag: Record<Locale, string> = { uz: "uz-Latn-UZ", "uz-Cyrl": "uz-Cyrl-UZ", ru: "ru-RU", en: "en-US" };
export const formatMoney = (amount: number, locale: Locale) =>
  `${new Intl.NumberFormat(intlTag[locale]).format(amount)} ${messages[locale].currency}`;
