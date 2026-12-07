"use client";
import Link from "next/link";
import { useCart } from "./store";

export function CartBadge({ href, label }: { href: string; label: string }) {
  const count = useCart().reduce((n, l) => n + l.quantity, 0);
  return <Link href={href}>{label}{count > 0 && <span className="ml-1 rounded-full bg-black px-1.5 text-xs text-white">{count}</span>}</Link>;
}
