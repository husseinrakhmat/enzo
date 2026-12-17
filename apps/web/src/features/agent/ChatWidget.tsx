"use client";
import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport, type UIMessage } from "ai";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Fragment, useEffect, useMemo, useRef, useState } from "react";
import { formatMoney, type Locale, type Messages } from "@enzo/core/i18n";
import type { ProductCard } from "@enzo/agent";

type T = Messages["agent"];
const STORE = "enzo:agent:v1";

type Saved = { id: string; messages: UIMessage[] };
function load(): Saved {
  try {
    const s = JSON.parse(localStorage.getItem(STORE) ?? "null") as Saved | null;
    if (s?.id) return s;
  } catch {}
  return { id: crypto.randomUUID(), messages: [] };
}

/** Saytdagi suzuvchi chat: ENZO sotuvchi agenti (apps/web/src/app/api/agent). */
export function ChatWidget({ t, locale }: { t: T; locale: Locale }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [saved, setSaved] = useState<Saved | null>(null);
  // Saqlangan suhbat birinchi ochilganda o'qiladi (serverda localStorage yo'q)
  const show = () => { setSaved((s) => s ?? load()); setOpen(true); };
  useEffect(() => {
    const on = () => { setSaved((s) => s ?? load()); setOpen(true); };
    addEventListener("enzo:agent", on);
    return () => removeEventListener("enzo:agent", on);
  }, []);
  if (/\/(admin|courier)(\/|$)/.test(pathname)) return null;

  return (
    <>
      <button onClick={show} aria-label={t.open}
        className={`fixed right-4 bottom-4 z-50 flex items-center gap-2.5 rounded-full bg-ink py-3 pr-5 pl-4 text-sm text-ivory shadow-raised transition duration-300 hover:-translate-y-0.5 sm:right-6 sm:bottom-6 ${open ? "pointer-events-none translate-y-4 opacity-0" : ""}`}>
        <span className="relative flex size-2.5"><span className="absolute inline-flex size-full animate-ping rounded-full bg-moss opacity-60" /><span className="relative size-2.5 rounded-full bg-moss" /></span>
        {t.title}
      </button>
      {open && saved && <Panel key={saved.id} t={t} locale={locale} saved={saved} onClose={() => setOpen(false)}
        onReset={() => { localStorage.removeItem(STORE); setSaved({ id: crypto.randomUUID(), messages: [] }); }} />}
    </>
  );
}

function Panel({ t, locale, saved, onClose, onReset }: { t: T; locale: Locale; saved: Saved; onClose: () => void; onReset: () => void }) {
  const transport = useMemo(() => new DefaultChatTransport({ api: "/api/agent", body: { locale } }), [locale]);
  const { messages, sendMessage, status, error, clearError } = useChat({ id: saved.id, messages: saved.messages, transport });
  const [input, setInput] = useState("");
  const list = useRef<HTMLDivElement>(null);
  const field = useRef<HTMLTextAreaElement>(null);
  const busy = status === "submitted" || status === "streaming";

  useEffect(() => {
    if (status === "ready") localStorage.setItem(STORE, JSON.stringify({ id: saved.id, messages: messages.slice(-30) }));
    list.current?.scrollTo({ top: list.current.scrollHeight, behavior: "smooth" });
  }, [messages, status, saved.id]);
  useEffect(() => {
    field.current?.focus();
    const esc = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    addEventListener("keydown", esc);
    return () => removeEventListener("keydown", esc);
  }, [onClose]);

  function send(text: string) {
    const q = text.trim();
    if (!q || busy) return;
    clearError();
    sendMessage({ text: q });
    setInput("");
  }

  const errorText = error && (/rate_limited/.test(error.message) ? t.limited : /ai_unavailable/.test(error.message) ? t.unavailable : t.error);
  return (
    <section role="dialog" aria-label={t.title}
      className="fixed inset-0 z-50 flex flex-col bg-surface shadow-raised sm:inset-auto sm:right-6 sm:bottom-6 sm:h-[min(640px,calc(100vh-3rem))] sm:w-[400px] sm:rounded-[28px] sm:ring-1 sm:ring-line">
      <header className="flex items-center gap-3 border-b border-line px-5 py-4">
        <span className="grid size-10 place-items-center rounded-full bg-ink font-serif text-lg text-ivory">E</span>
        <div className="min-w-0 flex-1">
          <h2 className="font-serif text-lg leading-tight">{t.title}</h2>
          <p className="truncate text-xs text-ink-soft">{t.status}</p>
        </div>
        <button onClick={onReset} title={t.reset} aria-label={t.reset} className="grid size-9 place-items-center rounded-full text-ink-soft transition hover:bg-mist/60 hover:text-ink">
          <svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"><path d="M3 12a9 9 0 1 0 3-6.7M3 4v5h5" /></svg>
        </button>
        <button onClick={onClose} title={t.close} aria-label={t.close} className="grid size-9 place-items-center rounded-full text-ink-soft transition hover:bg-mist/60 hover:text-ink">
          <svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"><path d="M6 6l12 12M18 6 6 18" /></svg>
        </button>
      </header>

      <div ref={list} className="flex-1 space-y-4 overflow-y-auto px-4 py-5" aria-live="polite">
        <Bubble role="assistant"><p>{t.hello}</p></Bubble>
        {messages.length === 0 && (
          <div className="flex flex-wrap gap-2 pl-1">
            {t.chips.split("|").map((c) => (
              <button key={c} onClick={() => send(c)} className="rounded-full bg-ivory px-3.5 py-1.5 text-xs ring-1 ring-line transition hover:bg-mist/60">{c}</button>
            ))}
          </div>
        )}
        {messages.map((m) => <Message key={m.id} m={m} t={t} locale={locale} />)}
        {status === "submitted" && <Bubble role="assistant"><Dots label={t.thinking} /></Bubble>}
        {errorText && <p role="alert" className="rounded-2xl bg-danger/10 px-4 py-3 text-sm text-danger">{errorText}</p>}
      </div>

      <form onSubmit={(e) => { e.preventDefault(); send(input); }} className="border-t border-line p-3">
        <div className="flex items-end gap-2 rounded-3xl bg-ivory p-1.5 ring-sage/30 transition focus-within:ring-4">
          <textarea ref={field} value={input} rows={1} maxLength={1500} placeholder={t.placeholder} aria-label={t.placeholder}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(input); } }}
            className="max-h-32 min-h-10 flex-1 resize-none bg-transparent px-3 py-2.5 text-sm outline-none placeholder:text-ink-soft" />
          <button disabled={busy || !input.trim()} aria-label={t.send}
            className="grid size-10 shrink-0 place-items-center rounded-full bg-sage text-white transition hover:bg-sage-dark active:scale-95 disabled:opacity-40">
            <svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
          </button>
        </div>
        <p className="mt-2 px-2 text-center text-[10px] leading-snug text-ink-soft">{t.disclaimer}</p>
      </form>
    </section>
  );
}

function Bubble({ role, children }: { role: "user" | "assistant"; children: React.ReactNode }) {
  return (
    <div className={`flex ${role === "user" ? "justify-end" : "justify-start"}`}>
      <div className={`max-w-[85%] rounded-3xl px-4 py-2.5 text-sm leading-relaxed ${role === "user" ? "rounded-br-lg bg-ink text-ivory" : "rounded-bl-lg bg-ivory ring-1 ring-line"}`}>{children}</div>
    </div>
  );
}

function Dots({ label }: { label: string }) {
  return (
    <span className="flex items-center gap-2 text-ink-soft" aria-label={label}>
      {[0, 1, 2].map((i) => <span key={i} className="size-1.5 animate-bounce rounded-full bg-ink-soft/60" style={{ animationDelay: `${i * 120}ms` }} />)}
      <span className="text-xs">{label}</span>
    </span>
  );
}

// **qalin** belgisi va qator ko'chishlari (model ba'zan markdown ishlatadi)
function Rich({ text }: { text: string }) {
  return <p className="whitespace-pre-wrap">{text.split(/(\*\*[^*]+\*\*)/).map((s, i) => s.startsWith("**") ? <strong key={i} className="font-medium">{s.slice(2, -2)}</strong> : <Fragment key={i}>{s}</Fragment>)}</p>;
}

type ToolPart = { type: string; state: string; output?: unknown };

function Message({ m, t, locale }: { m: UIMessage; t: T; locale: Locale }) {
  if (m.role === "user") {
    return <Bubble role="user"><Rich text={m.parts.map((p) => (p.type === "text" ? p.text : "")).join("")} /></Bubble>;
  }
  const text = m.parts.filter((p) => p.type === "text").map((p) => (p as { text: string }).text).join("").trim();
  const tools = m.parts.filter((p) => p.type.startsWith("tool-")) as ToolPart[];
  const done = (name: string) => tools.filter((p) => p.type === `tool-${name}` && p.state === "output-available");
  const products = new Map<string, ProductCard>();
  for (const p of done("search_products")) for (const c of (p.output as { products: ProductCard[] }).products) products.set(c.slug, c);
  for (const p of done("get_product")) { const c = p.output as ProductCard & { error?: string }; if (!c.error) products.set(c.slug, c); }
  // Matnda tilga olinganlar ko'rsatiladi; hech biri tilga olinmagan bo'lsa — topilganlarning boshi
  const low = text.toLowerCase();
  const all = [...products.values()];
  const named = all.filter((c) => Object.values(c.title).some((x) => x && low.includes(x.toLowerCase())));
  const cards = (named.length ? named : all).slice(0, 4);
  const cart = done("create_cart_link").map((p) => p.output as { ok: boolean; url?: string; subtotal?: number }).find((o) => o.ok);
  const handed = done("handoff_to_human").length > 0;
  const working = tools.some((p) => p.state !== "output-available" && p.state !== "output-error");

  return (
    <div className="space-y-2.5">
      {text && <Bubble role="assistant"><Rich text={text} /></Bubble>}
      {!text && working && <Bubble role="assistant"><Dots label={t.thinking} /></Bubble>}
      {cards.length > 0 && (
        <div className="-mx-4 flex snap-x gap-3 overflow-x-auto px-4 pb-1">
          {cards.map((c) => (
            <Link key={c.slug} href={`/${locale}/p/${c.slug}`} className="group w-36 shrink-0 snap-start overflow-hidden rounded-2xl bg-ivory ring-1 ring-line">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={c.image} alt="" loading="lazy" className="aspect-[4/5] w-full bg-mist object-cover transition duration-500 group-hover:scale-105" />
              <div className="p-2.5">
                <p className="line-clamp-2 text-xs leading-snug">{c.title[locale]}</p>
                <p className={`mt-1 text-xs ${c.oldPrice ? "text-danger" : "text-ink-soft"}`}>{formatMoney(c.price, locale)}</p>
                {c.oldPrice && <p className="text-[10px] text-ink-soft line-through">{formatMoney(c.oldPrice, locale)}</p>}
              </div>
            </Link>
          ))}
        </div>
      )}
      {cart?.url && (
        <a href={relative(cart.url)} className="flex items-center justify-between rounded-2xl bg-sage px-4 py-3 text-sm text-white transition hover:bg-sage-dark">
          <span>{t.checkout}</span>
          {cart.subtotal ? <span className="text-white/80">{formatMoney(cart.subtotal, locale)}</span> : null}
        </a>
      )}
      {handed && <p className="pl-1 text-xs text-sage">✓ {t.handoff}</p>}
    </div>
  );
}

const relative = (url: string) => { try { const u = new URL(url); return u.pathname + u.search; } catch { return url; } };
