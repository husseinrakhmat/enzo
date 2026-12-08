import { AuthCard } from "@/features/auth/Auth";
import { AuthPage } from "@/features/auth/AuthPage";
import { getDictionary, getLocale } from "@/i18n";

export default async function SignupPage() {
  const [t, locale] = await Promise.all([getDictionary(), getLocale()]);
  return <AuthPage><AuthCard t={t.auth} locale={locale} mode="signup" telegram={process.env.NEXT_PUBLIC_TELEGRAM_BOT_USERNAME} /></AuthPage>;
}
