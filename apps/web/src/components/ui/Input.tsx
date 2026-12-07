import type { ComponentProps, ReactNode } from "react";
import { cn } from "./cn";

const field = "w-full rounded-field border border-line bg-surface px-5 py-3 text-[15px] text-ink shadow-inset placeholder:text-ink-soft/70 focus:border-moss focus:outline-none";
export function Input({ className, ...p }: ComponentProps<"input">) {
  return <input className={cn(field, className)} {...p} />;
}
export function Select({ className, ...p }: ComponentProps<"select">) {
  return <select className={cn(field, "appearance-none pr-10", className)} {...p} />;
}

/** Qidiruv: lupa ikonka + o'ngda ixtiyoriy amal (filtr) */
export function SearchInput({ className, action, ...p }: ComponentProps<"input"> & { action?: ReactNode }) {
  return (
    <div className={cn("flex items-center gap-3 rounded-full border border-white/70 bg-surface px-5 py-3 shadow-soft focus-within:border-moss", className)}>
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="shrink-0 text-ink-soft"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
      <input type="search" className="w-full bg-transparent text-[15px] placeholder:text-ink-soft/70 focus:outline-none" {...p} />
      {action && <><span className="h-6 w-px bg-line" />{action}</>}
    </div>
  );
}
