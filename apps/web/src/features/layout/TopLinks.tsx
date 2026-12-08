"use client";
import Link from "next/link";
import { useSignedIn } from "@/features/auth/useSignedIn";

// "Buyurtmani kuzatish" faqat kirganlarga; mehmonga — "Yetkazish va to'lov" ma'lumoti
export function TopLinks({ locale, track, delivery, help }: { locale: string; track: string; delivery: string; help: string }) {
  const signedIn = useSignedIn();
  // Yashil fon ustida: hover — oq (sage emas), bosilganda — iliq och rang
  const cls = "link-underline hidden pb-0.5 opacity-90 transition hover:text-white! hover:opacity-100 active:text-[#f3e3c3]! sm:inline";
  return (
    <>
      {signedIn ? <Link href={`/${locale}/orders`} className={cls}>{track}</Link> : <Link href={`/${locale}/help/delivery`} className={cls}>{delivery}</Link>}
      <Link href={`/${locale}/contacts`} className={cls}>{help}</Link>
    </>
  );
}
