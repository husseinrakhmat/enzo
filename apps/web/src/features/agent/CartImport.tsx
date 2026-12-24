"use client";
import { useRouter } from "next/navigation";
import { useEffect, useRef } from "react";
import { cart, type CartLine } from "@/features/cart/store";

/** Agent tanlagan mahsulotlarni brauzer savatiga qo'shadi va savatga o'tkazadi (bir marta). */
export function CartImport({ lines, to }: { lines: CartLine[]; to: string }) {
  const router = useRouter();
  const done = useRef(false);
  useEffect(() => {
    if (done.current) return;
    done.current = true;
    for (const { quantity, ...line } of lines) cart.add(line, quantity);
    router.replace(to);
  }, [lines, to, router]);
  return <main className="grid min-h-[50vh] place-items-center"><span className="size-6 animate-spin rounded-full border-2 border-ink/20 border-t-ink" /></main>;
}
