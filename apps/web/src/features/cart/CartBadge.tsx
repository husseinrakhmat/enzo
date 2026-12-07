"use client";
import Link from "next/link";
import { useCart } from "./store";

export function CartBadge({ href, label }: { href: string; label: string }) {
  const count = useCart().reduce((n, l) => n + l.quantity, 0);
  return (
    <Link href={href} className="group flex items-center gap-2 font-luxe text-[11px] uppercase tracking-[0.2em] transition-colors hover:text-sage">
      <svg className="size-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M6 8h12l-1 12H7L6 8Z" /><path d="M9 8V6a3 3 0 0 1 6 0v2" /></svg>
      <span className="hidden lg:inline">{label} (<span key={count} className="inline-block animate-pop">{count}</span>)</span>
      {count > 0 && <span key={count} className="animate-pop grid size-5 place-items-center rounded-full bg-sage text-[10px] text-white lg:hidden">{count}</span>}
    </Link>
  );
}
