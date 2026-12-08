import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/components/ui";

export const field = "rounded-full border border-line bg-surface px-4 py-2 text-sm text-ink focus:border-moss focus:outline-none";
export const btn = "rounded-full bg-sage px-4 py-2 text-sm font-medium text-white transition hover:bg-sage-dark active:scale-[0.97]";
export const btnGhost = "rounded-full border border-sand bg-surface px-4 py-2 text-sm text-ink transition hover:bg-white active:scale-[0.97]";

export function F({ className, ...p }: ComponentProps<"input">) {
  return <input className={cn(field, className)} {...p} />;
}
export function S({ className, ...p }: ComponentProps<"select">) {
  return <select className={cn(field, "pr-8", className)} {...p} />;
}
export function Panel({ title, index, children, className }: { title?: string; index?: string; children: ReactNode; className?: string }) {
  return (
    <section className={cn("rounded-card border border-white/70 bg-surface p-5 shadow-soft", className)}>
      {title && <p className="eyebrow mb-4">{index && <span className="mr-3">{index}.</span>}{title}</p>}
      {children}
    </section>
  );
}
export function Stat({ label, value }: { label: string; value: ReactNode }) {
  return (
    <Panel>
      <p className="text-xs uppercase tracking-wider text-ink-soft">{label}</p>
      <p className="mt-2 text-2xl font-semibold tabular-nums">{value}</p>
    </Panel>
  );
}
export function Tab({ href, on, children }: { href: string; on?: boolean; children: ReactNode }) {
  return <Link href={href} className={cn("rounded-full px-4 py-1.5 text-sm transition", on ? "bg-sage text-white" : "text-ink-soft hover:bg-mist/60")}>{children}</Link>;
}
export const Loading = () => <p className="text-ink-soft">…</p>;
