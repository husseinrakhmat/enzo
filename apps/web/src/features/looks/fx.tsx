"use client";
import { Fragment, useEffect, useRef, useState, type CSSProperties } from "react";

export const css = (o: Record<string, string | number>) => o as CSSProperties;

/** Son silliq o'sib boradi (narx, jami) */
export function useCount(to: number, ms = 900) {
  const [n, setN] = useState(0);
  const cur = useRef(0);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { const id = requestAnimationFrame(() => setN(to)); return () => cancelAnimationFrame(id); }
    let raf = 0;
    const t0 = performance.now();
    const from = cur.current;
    const tick = (t: number) => {
      const k = Math.min(1, (t - t0) / ms), e = 1 - Math.pow(1 - k, 4);
      cur.current = Math.round(from + (to - from) * e);
      setN(cur.current);
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [to, ms]);
  return n;
}

/** Matn harfma-harf "ochiladi" (ekran o'quvchiga butun matn) */
export function Letters({ text, className = "", delay = 0 }: { text: string; className?: string; delay?: number }) {
  return (
    <span className={`fx-letters ${className}`} aria-label={text}>
      {text.split(" ").map((w, i, all) => {
        const before = all.slice(0, i).join(" ").length;
        return (
          <Fragment key={i}>
            <span className="fx-w" aria-hidden>
              {[...w].map((c, j) => <span key={j} style={css({ "--i": before + j, "--d": delay })}>{c}</span>)}
            </span>
            {i < all.length - 1 ? " " : ""}
          </Fragment>
        );
      })}
    </span>
  );
}

/** Sirpanuvchi shisha ko'rsatkichli segment tugmalar */
export function Seg<K extends string>({ value, options, onChange, label, className = "" }: { value: K; options: { k: K; label: string }[]; onChange: (k: K) => void; label: string; className?: string }) {
  const i = Math.max(0, options.findIndex((o) => o.k === value));
  return (
    <div role="radiogroup" aria-label={label} className={`fx-seg ${className}`} style={css({ "--i": i, "--n": options.length })}>
      <span className="fx-seg-pill" aria-hidden />
      {options.map((o) => (
        <button key={o.k} type="button" role="radio" aria-checked={o.k === value} onClick={() => onChange(o.k)}>{o.label}</button>
      ))}
    </div>
  );
}

/** Yopilish animatsiyasidan keyin chaqiradi */
export function useExit(onDone: () => void, ms = 380) {
  const [out, setOut] = useState(false);
  const close = () => {
    if (out) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return onDone();
    setOut(true);
    setTimeout(onDone, ms);
  };
  return [out, close] as const;
}

/** To'rt qirrali "uchqun" — sun'iy intellekt belgisi */
export const Spark = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={`fx-spark ${className}`} aria-hidden>
    <path d="M12 2c.6 4.6 2.9 7.4 8 8-5.1.6-7.4 3.4-8 8-.6-4.6-2.9-7.4-8-8 5.1-.6 7.4-3.4 8-8z" />
    <path d="M19 15c.25 1.6 1 2.4 2.6 2.6-1.6.25-2.35 1-2.6 2.6-.25-1.6-1-2.35-2.6-2.6 1.6-.2 2.35-1 2.6-2.6z" />
  </svg>
);
