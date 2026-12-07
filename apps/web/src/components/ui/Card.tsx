import type { ComponentProps } from "react";
import { cn } from "./cn";

export function Card({ className, raised, ...p }: ComponentProps<"div"> & { raised?: boolean }) {
  return <div className={cn("rounded-card border border-white/70 bg-surface p-6", raised ? "shadow-raised" : "shadow-soft", className)} {...p} />;
}
/** "01.  COLOR PALETTE" uslubidagi sarlavha */
export function Eyebrow({ index, children, className }: { index?: string; children: React.ReactNode; className?: string }) {
  return <p className={cn("eyebrow", className)}>{index && <span className="mr-3">{index}.</span>}{children}</p>;
}
