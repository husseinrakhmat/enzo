import type { Metadata } from "next";
import { Cormorant_Garamond, Great_Vibes, Inter, Ovo, Parisienne, Playfair_Display } from "next/font/google";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { getMessages, isLocale, locales } from "@enzo/core/i18n";
import { Intro } from "@/components/motion/Intro";
import { MotionRoot } from "@/components/motion/MotionRoot";
import { ChatWidget } from "@/features/agent/ChatWidget";
import { RememberGuard } from "@/features/auth/remember";
import { Footer } from "@/features/layout/Footer";
import { Header } from "@/features/layout/Header";
import "../globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin", "latin-ext", "cyrillic"] });
// Blarkhory/Joucal fayllari qo'shilguncha — kirillni ham qo'llaydigan zaxira shriftlar
const display = Playfair_Display({ variable: "--font-playfair", subsets: ["latin", "latin-ext", "cyrillic"] });
const serif = Cormorant_Garamond({ variable: "--font-cormorant", weight: ["300", "400", "500", "600"], style: ["normal", "italic"], subsets: ["latin", "latin-ext", "cyrillic"] });
// Foydalanuvchi tanlagan bepul "luxury" shriftlar: Parisienne (yozma urg'u), Ovo (header, logo)
const script = Parisienne({ variable: "--font-parisienne", weight: "400", subsets: ["latin", "latin-ext"] });
const vibes = Great_Vibes({ variable: "--font-vibes", weight: "400", subsets: ["latin", "latin-ext", "cyrillic"] }); // kirill uchun
const ovo = Ovo({ variable: "--font-ovo", weight: "400", subsets: ["latin"] });
const fonts = [inter, display, serif, script, vibes, ovo].map((f) => f.variable).join(" ");

// Harakat yoqiladi; pardali kirish sessiyada bir marta
const INIT = "var d=document.documentElement;d.dataset.motion='';try{if(!sessionStorage.enzoIntro){d.dataset.intro='';sessionStorage.enzoIntro=1}}catch(e){}";

export const generateStaticParams = () => locales.map((lang) => ({ lang }));

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  return { title: "ENZO", description: isLocale(lang) ? getMessages(lang).brand.tagline : undefined };
}

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return (
    <html lang={lang} className={`${fonts} h-full antialiased`} suppressHydrationWarning>
      <head>
        {/* Animatsiyalar faqat JS ishlaganda yoqiladi (JSsiz kontent ko'rinib turadi) */}
        <script dangerouslySetInnerHTML={{ __html: INIT }} />
      </head>
      <body className="flex min-h-full flex-col font-sans">
        <Intro />
        <Header />
        {children}
        <Footer />
        <Suspense><ChatWidget t={getMessages(lang).agent} locale={lang} /></Suspense>
        <MotionRoot />
        <RememberGuard />
      </body>
    </html>
  );
}
