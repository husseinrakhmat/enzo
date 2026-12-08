import { Suspense } from "react";
import { ResetCard } from "@/features/auth/Auth";
import { AuthPage } from "@/features/auth/AuthPage";
import { hasSupabase } from "@/lib/supabase/env";
import { createClient } from "@/lib/supabase/server";
import { getDictionary, getLocale } from "@/i18n";

// Emaildagi havola /auth/callback orqali sessiya ochib shu yerga keladi; sessiya yo'q bo'lsa — havola eskirgan
async function Card() {
  const [t, locale] = await Promise.all([getDictionary(), getLocale()]);
  const ok = hasSupabase && Boolean((await (await createClient()).auth.getClaims()).data?.claims);
  return <ResetCard t={t.auth} locale={locale} ok={ok} />;
}

export default function ResetPage() {
  return <AuthPage><Suspense fallback={<div className="ac glass min-h-[360px]" />}><Card /></Suspense></AuthPage>;
}
