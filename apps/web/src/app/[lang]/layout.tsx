import type { Metadata } from "next";
import { Allura, Cormorant_Garamond, Great_Vibes, Inter, Playfair_Display } from "next/font/google";
import { notFound } from "next/navigation";
import { getMessages, isLocale, locales } from "@enzo/core/i18n";
import { Footer } from "@/features/layout/Footer";
import { Header } from "@/features/layout/Header";
import "../globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin", "latin-ext", "cyrillic"] });
// Blarkhory/Joucal fayllari qo'shilguncha — kirillni ham qo'llaydigan zaxira shriftlar
const display = Playfair_Display({ variable: "--font-playfair", subsets: ["latin", "latin-ext", "cyrillic"] });
const serif = Cormorant_Garamond({ variable: "--font-cormorant", weight: ["300", "400", "500", "600"], style: ["normal", "italic"], subsets: ["latin", "latin-ext", "cyrillic"] });
const allura = Allura({ variable: "--font-allura", weight: "400", subsets: ["latin", "latin-ext"] });
const vibes = Great_Vibes({ variable: "--font-vibes", weight: "400", subsets: ["latin", "latin-ext", "cyrillic"] });
const fonts = [inter, display, serif, allura, vibes].map((f) => f.variable).join(" ");

export const generateStaticParams = () => locales.map((lang) => ({ lang }));

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  return { title: "ENZO", description: isLocale(lang) ? getMessages(lang).brand.tagline : undefined };
}

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return (
    <html lang={lang} className={`${fonts} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans">
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
