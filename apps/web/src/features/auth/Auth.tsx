"use client";
import Link from "next/link";
import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import type { Locale, Messages } from "@enzo/core/i18n";
import { Seg, css } from "@/features/looks/fx";
import { createClient } from "@/lib/supabase/client";
import { hasSupabase } from "@/lib/supabase/env";
import { Rail } from "./Rail";
import type { Rail as RailData } from "./rail";
import { setRemember } from "./remember";

type T = Messages["auth"];
type Mode = "login" | "signup";
const auth = () => createClient().auth; // dangasa: prerenderda yaratilmaydi

// ——— Freym: chapda ilgich, o'ngda shisha karta. Ro'yxatdan o'tishda avval ilgich "tanishtiradi" ———
const Tour = createContext<() => void>(() => {});

export function AuthFrame({ rail, t, locale, children }: { rail: RailData; t: T; locale: Locale; children: ReactNode }) {
  const [intro, setIntro] = useState(false);
  const end = useCallback(() => setIntro(false), []);
  const play = useCallback(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || !rail.items.length) return;
    try { if (sessionStorage.enzoTour) return; sessionStorage.enzoTour = 1; } catch {}
    setIntro(true);
  }, [rail.items.length]);
  return (
    <Tour.Provider value={play}>
      <div className={`au ${intro ? "is-intro" : ""}`}>
        <span className="au-orb au-orb-a" aria-hidden /><span className="au-orb au-orb-b" aria-hidden />
        <div className="au-stage">
          <Rail rail={rail} t={t.rail} locale={locale} tour={intro} onTourEnd={end} />
          {intro && (
            <div className="au-tour">
              <p>{t.rail.tour}</p>
              <button type="button" onClick={end}>{t.rail.skip}<i aria-hidden>→</i></button>
            </div>
          )}
        </div>
        <div className="au-side">{children}</div>
      </div>
    </Tour.Provider>
  );
}

// ——— Mayda qismlar ———
function Field({ label, type = "text", value, set, auto, i, children, min }: {
  label: string; type?: string; value: string; set: (s: string) => void; auto?: string; i: number; children?: ReactNode; min?: number;
}) {
  return (
    <label className="af" style={css({ "--i": i })}>
      <input type={type} value={value} onChange={(e) => set(e.target.value)} placeholder=" " autoComplete={auto} required minLength={min} spellCheck={false} />
      <span className="af-l">{label}</span>
      <i className="af-line" aria-hidden />
      {children}
    </label>
  );
}

function Password({ t, value, set, auto, i, label, meter }: { t: T; value: string; set: (s: string) => void; auto: string; i: number; label?: string; meter?: boolean }) {
  const [show, setShow] = useState(false);
  const score = !value ? -1 : Math.min(3, Math.max(0, (value.length >= 8 ? 1 : 0) + (/[a-z]/.test(value) && /[A-Z]/.test(value) ? 1 : 0) + (/\d/.test(value) ? 1 : 0) + (/[^\w\s]/.test(value) ? 1 : 0) - (value.length < 8 ? 1 : 0)));
  return (
    <div className="grid gap-1.5">
      <Field label={label ?? t.password} type={show ? "text" : "password"} value={value} set={set} auto={auto} i={i} min={auto === "new-password" ? 8 : undefined}>
        <button type="button" className={`af-eye ${show ? "is-on" : ""}`} onClick={() => setShow(!show)} aria-label={show ? t.hide : t.show} aria-pressed={show}>
          <svg viewBox="0 0 24 24" aria-hidden><path d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12z" /><circle cx="12" cy="12" r="3" /><path className="af-slash" d="M4 4l16 16" /></svg>
        </button>
      </Field>
      {meter && (
        <div className="af-meter" data-s={score} aria-live="polite">
          <span /><span /><span /><span />
          <small key={score}>{score >= 0 ? t.strength.split("|")[score] : " "}</small>
        </div>
      )}
    </div>
  );
}

function Go({ busy, done, children, i }: { busy: boolean; done?: boolean; children: ReactNode; i: number }) {
  return (
    <button type="submit" disabled={busy} className={`ac-go ${busy ? "is-busy" : ""} ${done ? "is-done" : ""}`} style={css({ "--i": i })} aria-busy={busy}>
      <span className="ac-go-t" key={String(done)}>{done ? <svg viewBox="0 0 24 24" className="ac-tick" aria-hidden><path d="M5 12.5l4.5 4.5L19 7" /></svg> : children}</span>
      <span className="ac-go-ring" aria-hidden />
    </button>
  );
}

function Err({ msg }: { msg: string | null }) {
  return <p className="ac-err" role="alert" key={msg ?? ""}>{msg}</p>;
}

function Sent({ title, text, email, onBack, back }: { title: string; text: string; email: string; onBack?: () => void; back: string }) {
  return (
    <div className="ac-sent">
      <svg viewBox="0 0 120 96" className="ac-env" aria-hidden>
        <rect className="ac-env-back" x="10" y="30" width="100" height="60" rx="8" />
        <g className="ac-env-letter"><rect x="22" y="22" width="76" height="52" rx="5" /><path d="M32 38h44M32 48h56M32 58h30" /></g>
        <path className="ac-env-front" d="M10 40l50 30 50-30v42a8 8 0 0 1-8 8H18a8 8 0 0 1-8-8z" />
        <path className="ac-env-flap" d="M10 38a8 8 0 0 1 3.5-6.6L60 4l46.5 27.4A8 8 0 0 1 110 38L60 66z" />
      </svg>
      <h2 className="font-display text-2xl">{title}</h2>
      <p className="mt-2 text-sm leading-relaxed text-ink-soft">{text.replace("{e}", email)}</p>
      {onBack && <button type="button" onClick={onBack} className="ac-link mt-5">← {back}</button>}
    </div>
  );
}

function errOf(e: { code?: string; message?: string; status?: number } | null, t: T): string {
  if (!e) return t.err.generic;
  const c = `${e.code ?? ""} ${e.message ?? ""}`.toLowerCase();
  if (c.includes("invalid_credentials") || c.includes("invalid login")) return t.err.invalid;
  if (c.includes("not_confirmed") || c.includes("not confirmed")) return t.err.unconfirmed;
  if (c.includes("already") || c.includes("exists")) return t.err.exists;
  if (c.includes("weak") || c.includes("password should")) return t.err.weak;
  if (c.includes("rate") || e.status === 429) return t.err.rate;
  return t.err.generic;
}

const nextUrl = (locale: Locale) => {
  const n = new URLSearchParams(location.search).get("next");
  return n?.startsWith("/") && !n.startsWith("//") ? n : `/${locale}/profile`;
};
const callback = (next: string) => `${location.origin}/auth/callback?next=${encodeURIComponent(next)}`;

const G = () => (
  <svg viewBox="0 0 24 24" aria-hidden className="ac-ico">
    <path fill="#4285F4" d="M22.5 12.3c0-.8-.1-1.5-.2-2.2H12v4.2h5.9a5 5 0 0 1-2.2 3.3v2.7h3.5c2.1-1.9 3.3-4.7 3.3-8z" />
    <path fill="#34A853" d="M12 23c3 0 5.4-1 7.2-2.7l-3.5-2.7c-1 .7-2.2 1-3.7 1-2.8 0-5.2-1.9-6.1-4.5H2.3v2.8A11 11 0 0 0 12 23z" />
    <path fill="#FBBC05" d="M5.9 14.1a6.6 6.6 0 0 1 0-4.2V7.1H2.3a11 11 0 0 0 0 9.8z" />
    <path fill="#EA4335" d="M12 5.4c1.6 0 3 .6 4.1 1.6l3.1-3.1A11 11 0 0 0 2.3 7.1l3.6 2.8C6.8 7.3 9.2 5.4 12 5.4z" />
  </svg>
);
const Mail = () => (
  <svg viewBox="0 0 24 24" aria-hidden className="ac-ico ac-ico-line"><rect x="3" y="5" width="18" height="14" rx="3" /><path d="M4 7l8 6 8-6" /></svg>
);

// Telegram rasmiy vidjeti (bot sozlangan bo'lsa): /api/auth/telegram tasdiqlaydi
function TgWidget({ bot }: { bot: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || el.childElementCount) return;
    const s = document.createElement("script");
    Object.assign(s, { async: true, src: "https://telegram.org/js/telegram-widget.js?22" });
    s.dataset.telegramLogin = bot; s.dataset.size = "large"; s.dataset.radius = "999"; s.dataset.authUrl = "/api/auth/telegram";
    el.appendChild(s);
  }, [bot]);
  return <div ref={ref} className="ac-tg" />;
}

// ——— Kirish / Ro'yxatdan o'tish / Emailga havola ———
export function AuthCard({ t, locale, mode: initial, telegram }: { t: T; locale: Locale; mode: Mode; telegram?: string }) {
  const tour = useContext(Tour);
  const [mode, setMode] = useState<Mode>(initial);
  const [view, setView] = useState<"form" | "magic" | "sent" | "confirm">("form");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [remember, setRem] = useState(true);
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const [shake, setShake] = useState(0);
  const sign = mode === "signup";

  useEffect(() => { if (initial === "signup") tour(); }, [initial, tour]);

  const fail = (m: string) => { setErr(m); setShake((n) => n + 1); setBusy(false); };
  const switchMode = (m: Mode) => {
    setMode(m); setErr(null);
    history.replaceState(null, "", `/${locale}/${m === "signup" ? "signup" : "login"}${location.search}`);
    if (m === "signup") tour();
  };

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (busy) return;
    if (!hasSupabase) return fail(t.err.offline);
    setBusy(true); setErr(null);
    const next = nextUrl(locale);
    setRemember(remember);
    if (sign) {
      const { data, error } = await auth().signUp({ email, password: pass, options: { data: { full_name: name.trim() }, emailRedirectTo: callback(next) } });
      if (error) return fail(errOf(error, t));
      if (data.user && !data.user.identities?.length) return fail(t.err.exists);
      if (!data.session) { setBusy(false); return setView("confirm"); }
    } else {
      const { error } = await auth().signInWithPassword({ email, password: pass });
      if (error) return fail(errOf(error, t));
    }
    setDone(true);
    setTimeout(() => { location.href = next; }, 650);
  }

  async function magic(e: React.FormEvent) {
    e.preventDefault();
    if (busy) return;
    if (!hasSupabase) return fail(t.err.offline);
    setBusy(true); setErr(null); setRemember(remember);
    const { error } = await auth().signInWithOtp({ email, options: { emailRedirectTo: callback(nextUrl(locale)) } });
    if (error) return fail(errOf(error, t));
    setBusy(false); setView("sent");
  }

  async function google() {
    if (!hasSupabase) return fail(t.err.offline);
    setRemember(remember);
    const { error } = await auth().signInWithOAuth({ provider: "google", options: { redirectTo: callback(nextUrl(locale)) } });
    if (error) fail(errOf(error, t));
  }

  return (
    <div className={`ac glass ${shake ? (shake % 2 ? "is-shake" : "is-shake2") : ""}`}>
      <span className="ac-sheen" aria-hidden />
      {view === "sent" || view === "confirm" ? (
        <Sent title={view === "sent" ? t.sentTitle : t.confirmTitle} text={view === "sent" ? t.sentText : t.confirmText} email={email} back={t.back} onBack={() => setView("form")} />
      ) : view === "magic" ? (
        <form onSubmit={magic} className="ac-body" key="magic">
          <button type="button" onClick={() => { setView("form"); setErr(null); }} className="ac-link ac-in" style={css({ "--i": 0 })}>← {t.back}</button>
          <div className="ac-in" style={css({ "--i": 1 })}><span className="ac-badge"><Mail /></span></div>
          <h1 className="font-display text-3xl ac-in" style={css({ "--i": 2 })}>{t.magic}</h1>
          <p className="text-sm text-ink-soft ac-in" style={css({ "--i": 3 })}>{t.magicLead}</p>
          <Field label={t.email} type="email" value={email} set={setEmail} auto="email" i={4} />
          <Err msg={err} />
          <Go busy={busy} i={5}>{t.magicSend}</Go>
        </form>
      ) : (
        <form onSubmit={submit} className="ac-body" key="form">
          <Seg className="ac-in ac-modes" label={t.title} value={mode} onChange={switchMode} options={[{ k: "login", label: t.modes.split("|")[0] }, { k: "signup", label: t.modes.split("|")[1] }]} />
          <div className="ac-head ac-in" style={css({ "--i": 1 })} key={mode}>
            <h1 className="font-display text-3xl leading-tight md:text-[2.1rem]">{sign ? t.helloSign : t.hello}</h1>
            <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{sign ? t.leadSign : t.lead}</p>
          </div>
          <div className={`ac-collapse ${sign ? "is-open" : ""}`} aria-hidden={!sign}>
            <div>{sign && <Field label={t.name} value={name} set={setName} auto="name" i={2} />}</div>
          </div>
          <Field label={t.email} type="email" value={email} set={setEmail} auto="email" i={3} />
          <Password t={t} value={pass} set={setPass} auto={sign ? "new-password" : "current-password"} i={4} meter={sign} />
          <div className="ac-row ac-in" style={css({ "--i": 5 })}>
            <label className="ac-check">
              <input type="checkbox" checked={remember} onChange={(e) => setRem(e.target.checked)} />
              <span className="ac-box" aria-hidden><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7" /></svg></span>
              {t.remember}
            </label>
            {!sign && <Link href={`/${locale}/forgot`} className="ac-link">{t.forgot}</Link>}
          </div>
          <Err msg={err} />
          <Go busy={busy} done={done} i={6}>{sign ? t.submitSign : t.submit}</Go>
          <p className="ac-or ac-in" style={css({ "--i": 7 })}><span>{t.or}</span></p>
          <div className="ac-alt ac-in" style={css({ "--i": 8 })}>
            <button type="button" onClick={() => void google()} className="ac-soc"><G /><span>{t.google}</span></button>
            <button type="button" onClick={() => { setView("magic"); setErr(null); }} className="ac-soc"><Mail /><span>{t.magic}</span></button>
            {telegram && <TgWidget bot={telegram} />}
          </div>
          <p className="ac-foot ac-in" style={css({ "--i": 9 })}>
            {sign ? t.haveAcc : t.noAcc}{" "}
            <button type="button" className="ac-link" onClick={() => switchMode(sign ? "login" : "signup")}>{sign ? t.submit : t.submitSign}</button>
          </p>
          {sign && <p className="text-center text-[11px] text-ink-soft">{t.terms}</p>}
        </form>
      )}
    </div>
  );
}

// ——— Parolni unutdim ———
export function ForgotCard({ t, locale }: { t: T; locale: Locale }) {
  const [email, setEmail] = useState("");
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  async function send(e: React.FormEvent) {
    e.preventDefault();
    if (busy) return;
    if (!hasSupabase) return setErr(t.err.offline);
    setBusy(true); setErr(null);
    const { error } = await auth().resetPasswordForEmail(email, { redirectTo: callback(`/${locale}/reset`) });
    setBusy(false);
    if (error) return setErr(errOf(error, t));
    setSent(true);
  }
  return (
    <div className="ac glass">
      <span className="ac-sheen" aria-hidden />
      {sent ? (
        <Sent title={t.sentTitle} text={t.sentText} email={email} back={t.back} onBack={() => setSent(false)} />
      ) : (
        <form onSubmit={send} className="ac-body">
          <div className="ac-in" style={css({ "--i": 0 })}><span className="ac-badge"><svg viewBox="0 0 24 24" className="ac-ico ac-ico-line" aria-hidden><rect x="5" y="11" width="14" height="9" rx="2.5" /><path d="M8 11V8a4 4 0 0 1 7.5-2" /></svg></span></div>
          <h1 className="font-display text-3xl ac-in" style={css({ "--i": 1 })}>{t.forgotTitle}</h1>
          <p className="text-sm text-ink-soft ac-in" style={css({ "--i": 2 })}>{t.forgotLead}</p>
          <Field label={t.email} type="email" value={email} set={setEmail} auto="email" i={3} />
          <Err msg={err} />
          <Go busy={busy} i={4}>{t.forgotSend}</Go>
          <Link href={`/${locale}/login`} className="ac-link ac-in justify-self-center" style={css({ "--i": 5 })}>← {t.toLogin}</Link>
        </form>
      )}
    </div>
  );
}

// ——— Yangi parol (emaildagi havoladan keyin) ———
export function ResetCard({ t, locale, ok }: { t: T; locale: Locale; ok: boolean }) {
  const [pass, setPass] = useState("");
  const [again, setAgain] = useState("");
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  async function save(e: React.FormEvent) {
    e.preventDefault();
    if (busy) return;
    if (pass !== again) return setErr(t.mismatch);
    if (pass.length < 8) return setErr(t.err.weak);
    setBusy(true); setErr(null);
    const { error } = await auth().updateUser({ password: pass });
    setBusy(false);
    if (error) return setErr(errOf(error, t));
    setDone(true);
    setTimeout(() => { location.href = `/${locale}/profile`; }, 900);
  }
  return (
    <div className="ac glass">
      <span className="ac-sheen" aria-hidden />
      {!ok ? (
        <div className="ac-body">
          <h1 className="font-display text-3xl ac-in" style={css({ "--i": 0 })}>{t.resetTitle}</h1>
          <p className="ac-err ac-in" style={css({ "--i": 1 })}>{t.expired}</p>
          <Link href={`/${locale}/forgot`} className="ac-go ac-in" style={css({ "--i": 2 })}><span className="ac-go-t">{t.forgotSend}</span></Link>
        </div>
      ) : (
        <form onSubmit={save} className="ac-body">
          <h1 className="font-display text-3xl ac-in" style={css({ "--i": 0 })}>{done ? t.resetDone : t.resetTitle}</h1>
          <p className="text-sm text-ink-soft ac-in" style={css({ "--i": 1 })}>{t.resetLead}</p>
          <Password t={t} value={pass} set={setPass} auto="new-password" i={2} label={t.newPass} meter />
          <Password t={t} value={again} set={setAgain} auto="new-password" i={3} label={t.confirm} />
          <Err msg={err} />
          <Go busy={busy} done={done} i={4}>{t.resetSave}</Go>
        </form>
      )}
    </div>
  );
}
