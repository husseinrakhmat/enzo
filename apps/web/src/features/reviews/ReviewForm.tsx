"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import type { Locale, Messages } from "@enzo/core/i18n";
import { Seg } from "@/features/looks/fx";
import { createClient } from "@/lib/supabase/client";
import { hasSupabase } from "@/lib/supabase/env";
import { saveReview } from "./actions";
import { PhotoPicker } from "./PhotoPicker";
import { uploadPhotos, type Pick } from "./photos";

type T = Messages["rv"];
const FITS = ["s", "t", "l"] as const;

/** Yulduzlar: kursor ustida oldindan ko'rsatadi, tanlanganda "pulse" */
function StarPick({ value, onChange, labels }: { value: number; onChange: (n: number) => void; labels: string[] }) {
  const [hov, setHov] = useState(0);
  const v = hov || value;
  return (
    <div className="rf-stars" onPointerLeave={() => setHov(0)}>
      <div role="radiogroup">
        {[1, 2, 3, 4, 5].map((n) => (
          <button key={n} type="button" role="radio" aria-checked={value === n} aria-label={labels[n - 1]}
            className={`${n <= v ? "is-on" : ""} ${value === n ? "is-pick" : ""}`} style={{ ["--n" as string]: n }}
            onPointerEnter={() => setHov(n)} onClick={() => onChange(n)}>
            <svg viewBox="0 0 24 24" aria-hidden><path d="m12 2.6 2.9 6 6.5.8-4.8 4.5 1.2 6.5L12 17.2l-5.8 3.2 1.2-6.5L2.6 9.4l6.5-.8z" /></svg>
          </button>
        ))}
      </div>
      <span key={v} className="rf-word">{v ? labels[v - 1] : ""}</span>
    </div>
  );
}

export function ReviewForm({ slug, sizes, t, locale }: { slug: string; sizes: string[]; t: T; locale: Locale }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [user, setUser] = useState<boolean | null>(hasSupabase ? null : false);
  const [rating, setRating] = useState(0);
  const [fit, setFit] = useState<(typeof FITS)[number]>("t");
  const [size, setSize] = useState<string | null>(null);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [photos, setPhotos] = useState<Pick[]>([]);
  const [state, setState] = useState<"idle" | "busy" | "done">("idle");
  const [err, setErr] = useState("");

  useEffect(() => {
    if (!open || user !== null) return;
    void createClient().auth.getSession().then(({ data }) => setUser(!!data.session));
  }, [open, user]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!rating || body.trim().length < 10) { setErr(t.err.invalid); return; }
    setErr(""); setState("busy");
    try {
      const urls = await uploadPhotos("reviews", photos.map((p) => p.blob));
      const r = await saveReview({ slug, rating, title, body, size, fit: FITS.indexOf(fit) - 1, photos: urls });
      if (!r.ok) throw new Error(r.error);
      setState("done");
      router.refresh();
      setTimeout(() => { setOpen(false); setState("idle"); setRating(0); setTitle(""); setBody(""); setPhotos([]); }, 2200);
    } catch (x) {
      const m = x instanceof Error ? x.message : "failed";
      setErr(m === "auth" ? t.err.auth : m === "big" ? t.err.big : m === "invalid" ? t.err.invalid : t.err.failed);
      setState("idle");
    }
  };

  if (!open) return <button type="button" className="shop-btn rf-open" onClick={() => setOpen(true)}><span aria-hidden>✎</span>{t.write}</button>;

  return (
    <div className="rf glass">
      {user === false ? (
        <div className="flex flex-wrap items-center justify-between gap-4">
          <p className="text-sm">{t.login}</p>
          <Link href={`/${locale}/login?next=${encodeURIComponent(`/${locale}/p/${slug}`)}`} className="inf-cta">{t.write}<i aria-hidden>→</i></Link>
        </div>
      ) : state === "done" ? (
        <div className="rf-done" role="status">
          <svg viewBox="0 0 52 52" aria-hidden><circle cx="26" cy="26" r="24" /><path d="m15 27 7 7 15-16" /></svg>
          <p className="font-display text-2xl">{t.thanks}</p>
        </div>
      ) : (
        <form onSubmit={submit} className="grid gap-6">
          <div>
            <p className="rf-l">{t.rate}</p>
            <StarPick value={rating} onChange={setRating} labels={t.rates.split("|")} />
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            <div>
              <p className="rf-l">{t.fit}</p>
              <Seg label={t.fit} value={fit} onChange={setFit} options={FITS.map((k, i) => ({ k, label: t.fits.split("|")[i] }))} />
            </div>
            {sizes.length > 0 && (
              <div>
                <p className="rf-l">{t.size}</p>
                <div className="flex flex-wrap gap-2">
                  {sizes.map((s) => <button key={s} type="button" onClick={() => setSize(size === s ? null : s)} className={`shop-chip ${size === s ? "is-on" : ""}`}>{s}</button>)}
                </div>
              </div>
            )}
          </div>
          <label className="rf-field"><span className="rf-l">{t.head}</span><input value={title} onChange={(e) => setTitle(e.target.value)} maxLength={120} /></label>
          <label className="rf-field">
            <span className="rf-l">{t.body}</span>
            <textarea value={body} onChange={(e) => setBody(e.target.value)} maxLength={2000} rows={4} placeholder={t.bodyHint} />
            <span className="rf-count tabular-nums">{body.length}/2000</span>
          </label>
          <div><p className="rf-l">{t.photos}</p><PhotoPicker value={photos} onChange={setPhotos} max={4} t={t} onError={(m) => setErr(m === "big" ? t.err.big : t.err.failed)} /></div>
          {err && <p key={err} className="rf-err" role="alert">{err}</p>}
          <div className="flex flex-wrap items-center gap-3">
            <button type="submit" className={`inf-cta ${state === "busy" ? "is-busy" : ""}`} disabled={state === "busy"}>
              {state === "busy" ? <><span className="rf-spin" aria-hidden />{t.sending}</> : t.send}
            </button>
            <button type="button" className="text-sm text-ink-soft link-underline-hover" onClick={() => setOpen(false)}>{t.cancel}</button>
          </div>
        </form>
      )}
    </div>
  );
}
