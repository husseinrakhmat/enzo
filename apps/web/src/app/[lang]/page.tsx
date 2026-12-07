import { Hero } from "@/features/home/Hero";
import { getDictionary, getLocale } from "@/i18n";

export default async function Home() {
  const [t, locale] = await Promise.all([getDictionary(), getLocale()]);
  return (
    <main className="flex flex-1 flex-col">
      <Hero t={t.home} locale={locale} />
    </main>
  );
}
