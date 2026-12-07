"use client";
import Link from "next/link";
import { useSignedIn } from "@/features/auth/useSignedIn";

// "Buyurtmani kuzatish" faqat kirganlarga; mehmonga — "Yetkazish va to'lov" ma'lumoti
export function TopLinks({ locale, track, delivery, help }: { locale: string; track: string; delivery: string; help: string }) {
  const signedIn = useSignedIn();
  const cls = "link-underline hidden pb-0.5 opacity-90 hover:opacity-100 sm:inline";
  return (
    <>
      {signedIn ? <Link href={`/${locale}/orders`} className={cls}>{track}</Link> : <Link href={`/${locale}/help/delivery`} className={cls}>{delivery}</Link>}
      <Link href={`/${locale}/help`} className={cls}>{help}</Link>
    </>
  );
}
