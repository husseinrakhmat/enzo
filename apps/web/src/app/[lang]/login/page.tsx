import { LoginForm } from "@/features/auth/LoginForm";
import { getDictionary, getLocale } from "@/i18n";

export default async function LoginPage() {
  const [t, locale] = await Promise.all([getDictionary(), getLocale()]);
  return (
    <main className="mx-auto w-full max-w-sm px-4 py-16">
      <h1 className="mb-6 text-2xl font-bold">{t.auth.title}</h1>
      <LoginForm t={t.auth} locale={locale} telegramBot={process.env.NEXT_PUBLIC_TELEGRAM_BOT_USERNAME} />
    </main>
  );
}
