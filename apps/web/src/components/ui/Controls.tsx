"use client";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "./cn";

export function Toggle({ checked, onChange, label }: { checked: boolean; onChange: (v: boolean) => void; label?: ReactNode }) {
  return (
    <label className="inline-flex cursor-pointer items-center gap-3 text-[15px]">
      <button type="button" role="switch" aria-checked={checked} onClick={() => onChange(!checked)}
        className={cn("relative h-8 w-14 rounded-full shadow-inset transition", checked ? "bg-sage" : "bg-line")}>
        <span className={cn("absolute top-1 size-6 rounded-full bg-surface shadow-soft transition-all", checked ? "left-7" : "left-1")} />
      </button>
      {label}
    </label>
  );
}

export function Checkbox({ label, className, ...p }: ComponentProps<"input"> & { label?: ReactNode }) {
  return (
    <label className={cn("inline-flex cursor-pointer items-center gap-3 text-[15px]", className)}>
      <span className="relative inline-flex size-6">
        <input type="checkbox" className="peer size-6 appearance-none rounded-md border border-ink/40 bg-surface transition checked:border-sage checked:bg-sage" {...p} />
        <svg viewBox="0 0 24 24" className="pointer-events-none absolute inset-0 m-auto size-4 text-white opacity-0 peer-checked:opacity-100" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="m5 12 5 5 9-10" /></svg>
      </span>
      {label}
    </label>
  );
}

export function Progress({ value, showLabel = true }: { value: number; showLabel?: boolean }) {
  const v = Math.max(0, Math.min(100, value));
  return (
    <div className="flex items-center gap-4">
      <div className="h-4 flex-1 overflow-hidden rounded-full bg-line shadow-inset">
        <div className="h-full rounded-full bg-sage transition-all" style={{ width: `${v}%` }} />
      </div>
      {showLabel && <span className="w-10 text-right text-sm">{Math.round(v)}%</span>}
    </div>
  );
}

/** Segmentli tablar (Home / Projects / Profile) */
export function Segmented<T extends string>({ items, value, onChange }: { items: { value: T; label: ReactNode; icon?: ReactNode }[]; value: T; onChange: (v: T) => void }) {
  return (
    <div className="flex overflow-hidden rounded-field border border-white/70 bg-surface shadow-soft">
      {items.map((it, i) => (
        <button key={it.value} type="button" onClick={() => onChange(it.value)}
          className={cn("flex flex-1 flex-col items-center gap-1 py-3 text-sm transition", i > 0 && "border-l border-line",
            value === it.value ? "bg-sage text-white" : "text-ink hover:bg-mist/50")}>
          {it.icon}{it.label}
        </button>
      ))}
    </div>
  );
}

/** "All set!" xabarnomasi */
export function Toast({ title, text, onClose, tone = "success" }: { title: ReactNode; text?: ReactNode; onClose?: () => void; tone?: "success" | "error" }) {
  return (
    <div role="status" className={cn("flex items-center gap-4 rounded-field border border-white/70 p-4 shadow-raised", tone === "success" ? "bg-mist" : "bg-[#efdcd6]")}>
      <span className={cn("grid size-10 shrink-0 place-items-center rounded-full text-white", tone === "success" ? "bg-sage" : "bg-danger")}>
        <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2.2">{tone === "success" ? <path d="m5 12 5 5 9-10" /> : <path d="M12 7v6m0 4h.01" />}</svg>
      </span>
      <div className="flex-1"><p className="font-semibold">{title}</p>{text && <p className="text-sm text-ink-soft">{text}</p>}</div>
      {onClose && <button type="button" onClick={onClose} aria-label="close" className="p-1 text-ink-soft hover:text-ink">✕</button>}
    </div>
  );
}
