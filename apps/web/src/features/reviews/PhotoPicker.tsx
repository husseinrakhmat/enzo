"use client";
import { useRef, useState } from "react";
import { pickPhotos, type Pick } from "./photos";

/** Rasm tanlash: sudrab tashlash yoki bosib tanlash, mini-ko'rinishlar va o'chirish */
export function PhotoPicker({ value, onChange, max, t, onError }: {
  value: Pick[]; onChange: (v: Pick[]) => void; max: number; t: { add: string; max: string; remove: string }; onError: (e: string) => void;
}) {
  const inp = useRef<HTMLInputElement>(null);
  const [over, setOver] = useState(false);
  const [busy, setBusy] = useState(false);
  const add = async (fl: FileList | null) => {
    setBusy(true);
    try { onChange([...value, ...(await pickPhotos(fl, max - value.length))]); } catch (e) { onError(e instanceof Error ? e.message : "failed"); }
    setBusy(false);
  };
  return (
    <div className="pp">
      <ul className="pp-list">
        {value.map((p, i) => (
          <li key={p.url} className="pp-item" style={{ ["--i" as string]: i }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={p.url} alt="" />
            <button type="button" aria-label={t.remove} onClick={() => { URL.revokeObjectURL(p.url); onChange(value.filter((x) => x !== p)); }}>×</button>
          </li>
        ))}
        {value.length < max && (
          <li>
            <button type="button" className={`pp-add ${over ? "is-over" : ""} ${busy ? "is-busy" : ""}`} onClick={() => inp.current?.click()}
              onDragOver={(e) => { e.preventDefault(); setOver(true); }} onDragLeave={() => setOver(false)}
              onDrop={(e) => { e.preventDefault(); setOver(false); void add(e.dataTransfer.files); }}>
              <svg viewBox="0 0 24 24" aria-hidden><path d="M4 7h3l2-2h6l2 2h3v12H4z M12 10.5a3.2 3.2 0 1 0 0 6.4 3.2 3.2 0 0 0 0-6.4" /></svg>
              <span>{t.add}</span>
            </button>
          </li>
        )}
      </ul>
      <p className="mt-2 text-[11px] text-ink-soft">{t.max}</p>
      <input ref={inp} type="file" accept="image/*" multiple hidden onChange={(e) => { void add(e.target.files); e.target.value = ""; }} />
    </div>
  );
}
