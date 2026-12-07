import Link from "next/link";
import type { ComponentProps } from "react";
import { cn } from "./cn";

type Variant = "primary" | "secondary" | "ghost";
const base = "inline-flex items-center justify-center gap-2 rounded-full px-7 py-3 text-[15px] font-medium transition duration-300 ease-out-soft hover:-translate-y-0.5 hover:shadow-raised active:translate-y-0 active:scale-[0.97] disabled:pointer-events-none disabled:opacity-50";
const variants: Record<Variant, string> = {
  primary: "bg-sage text-white shadow-soft hover:bg-sage-dark",
  secondary: "border border-sand bg-surface text-ink shadow-soft hover:bg-white",
  ghost: "text-ink hover:bg-mist/60",
};
export const buttonClass = (v: Variant = "primary", className?: string) => cn(base, variants[v], className);

export function Button({ variant = "primary", className, ...p }: ComponentProps<"button"> & { variant?: Variant }) {
  return <button className={buttonClass(variant, className)} {...p} />;
}
export function ButtonLink({ variant = "primary", className, ...p }: ComponentProps<typeof Link> & { variant?: Variant }) {
  return <Link className={buttonClass(variant, className)} {...p} />;
}
