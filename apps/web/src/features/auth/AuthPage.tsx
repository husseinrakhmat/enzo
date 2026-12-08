import { Suspense, type ReactNode } from "react";
import { getDictionary, getLocale } from "@/i18n";
import { AuthFrame } from "./Auth";
import { getRail } from "./rail";

async function Frame({ children }: { children: ReactNode }) {
  const [t, locale] = await Promise.all([getDictionary(), getLocale()]);
  const rail = await getRail(locale);
  return <AuthFrame rail={rail} t={t.auth} locale={locale}>{children}</AuthFrame>;
}

/** Barcha auth sahifalari uchun umumiy qobiq: ilgich (do'kondagi jonli kolleksiya) + shisha karta */
export function AuthPage({ children }: { children: ReactNode }) {
  return (
    <main className="au-main">
      <Suspense fallback={<div className="au-skel" />}><Frame>{children}</Frame></Suspense>
    </main>
  );
}
