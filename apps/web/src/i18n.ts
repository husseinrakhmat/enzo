import { lang } from "next/root-params";
import { notFound } from "next/navigation";
import { getMessages, isLocale, type Locale } from "@enzo/core/i18n";

// Server komponentlarda joriy til va lug'at (argumentsiz).
export async function getLocale(): Promise<Locale> {
  const l = await lang();
  if (!l || !isLocale(l)) notFound();
  return l;
}
export const getDictionary = async () => getMessages(await getLocale());
