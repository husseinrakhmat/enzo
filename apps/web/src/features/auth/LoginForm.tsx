"use client";
import { useState } from "react";
import type { Locale, Messages } from "@enzo/core/i18n";
import { createClient } from "@/lib/supabase/client";

export function LoginForm({ t, locale, telegramBot }: { t: Messages["auth"]; locale: Locale; telegramBot?: string }) {
  const supabase = { get auth() { return createClient().auth; } }; // dangasa: prerenderda yaratilmaydi
  const [phone, setPhone] = useState("+998");
  const [code, setCode] = useState("");
  const [step, setStep] = useState<"phone" | "code">("phone");
  const [error, setError] = useState(false);

  async function sendCode(e: React.FormEvent) {
    e.preventDefault();
    const { error } = await supabase.auth.signInWithOtp({ phone });
    setError(Boolean(error));
    if (!error) setStep("code");
  }
  async function verify(e: React.FormEvent) {
    e.preventDefault();
    const { error } = await supabase.auth.verifyOtp({ phone, token: code, type: "sms" });
    if (error) return setError(true);
    window.location.href = `/${locale}`;
  }
  const google = () =>
    supabase.auth.signInWithOAuth({ provider: "google", options: { redirectTo: `${location.origin}/auth/callback?next=/${locale}` } });

  const input = "w-full rounded-lg border px-3 py-2";
  const btn = "w-full rounded-lg bg-black py-2 text-white";
  return (
    <div className="flex flex-col gap-4">
      {step === "phone" ? (
        <form onSubmit={sendCode} className="flex flex-col gap-2">
          <label className="text-sm">{t.phone}</label>
          <input className={input} value={phone} onChange={(e) => setPhone(e.target.value)} inputMode="tel" />
          <button className={btn}>{t.sendCode}</button>
        </form>
      ) : (
        <form onSubmit={verify} className="flex flex-col gap-2">
          <p className="text-sm text-emerald-700">{t.codeSent}</p>
          <label className="text-sm">{t.code}</label>
          <input className={input} value={code} onChange={(e) => setCode(e.target.value)} inputMode="numeric" maxLength={6} />
          <button className={btn}>{t.verify}</button>
        </form>
      )}
      {error && <p className="text-sm text-red-600">{t.error}</p>}
      <p className="text-center text-xs text-zinc-500">{t.or}</p>
      <button onClick={google} className="w-full rounded-lg border py-2">{t.google}</button>
      {telegramBot && (
        <script async src="https://telegram.org/js/telegram-widget.js?22" data-telegram-login={telegramBot} data-size="large" data-auth-url="/api/auth/telegram" />
      )}
    </div>
  );
}
