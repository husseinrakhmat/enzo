"use client";
import { useEffect, useRef, useState } from "react";

/** Mundarija: o'qilayotgan bo'lim belgisi silliq suriladi */
export function Toc({ items, label }: { items: string[]; label: string }) {
  const [on, setOn] = useState(0);
  const list = useRef<HTMLOListElement>(null);
  useEffect(() => {
    const li = list.current?.children[on] as HTMLElement | undefined;
    if (li) { list.current!.style.setProperty("--y", `${li.offsetTop}px`); list.current!.style.setProperty("--h", `${li.offsetHeight}px`); }
  }, [on]);
  useEffect(() => {
    const els = items.map((_, i) => document.getElementById(`s${i + 1}`)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver((es) => {
      const vis = es.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
      if (vis) setOn(els.indexOf(vis.target as HTMLElement));
    }, { rootMargin: "-25% 0px -60% 0px" });
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, [items]);
  return (
    <nav className="inf-toc" aria-label={label}>
      <p className="eyebrow text-ink-soft">{label}</p>
      <ol ref={list}>
        {items.map((h, i) => (
          <li key={h} className={on === i ? "is-on" : ""}>
            <a href={`#s${i + 1}`}><span className="tabular-nums">{String(i + 1).padStart(2, "0")}</span>{h}</a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function Copy({ text, label, done }: { text: string; label: string; done: string }) {
  const [ok, setOk] = useState(false);
  return (
    <button type="button" className={`inf-copy ${ok ? "is-ok" : ""}`} aria-label={label}
      onClick={() => { void navigator.clipboard?.writeText(text); setOk(true); setTimeout(() => setOk(false), 1600); }}>
      <span key={String(ok)}>{ok ? done : label}</span>
    </button>
  );
}
