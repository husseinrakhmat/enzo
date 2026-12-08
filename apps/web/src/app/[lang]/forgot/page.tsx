import { ForgotCard } from "@/features/auth/Auth";
import { AuthPage } from "@/features/auth/AuthPage";
import { getDictionary, getLocale } from "@/i18n";

export default async function ForgotPage() {
  const [t, locale] = await Promise.all([getDictionary(), getLocale()]);
  return <AuthPage><ForgotCard t={t.auth} locale={locale} /></AuthPage>;
}
