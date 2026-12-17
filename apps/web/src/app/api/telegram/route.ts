import { timingSafeEqual } from "node:crypto";
import { after } from "next/server";
import type { ModelMessage } from "ai";
import { createSalesAgent, mentionedProducts, summarizeRun, trimHistory } from "@enzo/agent";
import {
  AGENT_MODEL, agentItems, catalogIndex, handoff, hasAi, loadConversation, ordersOf, overLimit, recordRun, saveMessages, siteUrl, storeInfo, userByTelegram,
} from "@/features/agent/server";
import { checkoutLabel, localeOf, sendProduct, sendText, START, typing, type TgUpdate } from "@/features/agent/telegram";

export const maxDuration = 60;

const ERROR = { uz: "Kechirasiz, hozir javob bera olmadim. Birozdan so'ng qayta yozing.", ru: "Извините, сейчас не получилось ответить. Напишите чуть позже.", en: "Sorry, I couldn't reply right now. Please try again shortly." };
const LIMIT = { uz: "Juda ko'p xabar yuborildi. Bir soatdan so'ng qayta yozing.", ru: "Слишком много сообщений. Напишите через час.", en: "Too many messages. Please try again in an hour." };

function authorized(req: Request) {
  const secret = process.env.TELEGRAM_WEBHOOK_SECRET ?? "";
  const given = req.headers.get("x-telegram-bot-api-secret-token") ?? "";
  return secret.length >= 16 && given.length === secret.length && timingSafeEqual(Buffer.from(given), Buffer.from(secret));
}

// Telegram webhook: tez 200 qaytaramiz (aks holda Telegram qayta yuboradi), javobni after() ichida tayyorlaymiz.
export async function POST(req: Request) {
  if (!authorized(req)) return new Response("forbidden", { status: 403 });
  const update = (await req.json().catch(() => null)) as TgUpdate | null;
  const msg = update?.message;
  if (!msg?.text || msg.chat.type !== "private" || !msg.from) return new Response("ok");
  after(() => reply(msg as Required<NonNullable<TgUpdate["message"]>>).catch((e) => console.error("telegram reply", e)));
  return new Response("ok");
}

async function reply(msg: Required<NonNullable<TgUpdate["message"]>>) {
  const chatId = msg.chat.id;
  const locale = localeOf(msg.from.language_code);
  const lang = locale === "uz" ? "uz" : locale === "ru" ? "ru" : "en";
  if (msg.text.startsWith("/start")) { await sendText(chatId, START[locale]); return; }
  if (!hasAi) { await sendText(chatId, ERROR[lang]); return; }

  const clientHash = `tg:${msg.from.id}`;
  if (await overLimit(clientHash, 60)) { await sendText(chatId, LIMIT[lang]); return; }
  await typing(chatId);

  const userId = await userByTelegram(msg.from.id);
  const customer = { name: [msg.from.first_name, msg.from.last_name].filter(Boolean).join(" "), username: msg.from.username ?? null };
  const convo = await loadConversation("telegram", String(chatId), { locale, userId, customer });
  const history = trimHistory((convo?.messages ?? []) as ModelMessage[], 24);
  const messages: ModelMessage[] = [...history, { role: "user", content: msg.text.slice(0, 1500) }];

  const started = Date.now();
  const agent = createSalesAgent({
    channel: "telegram", model: AGENT_MODEL, locale, siteUrl, conversationId: convo?.id,
    items: agentItems, index: catalogIndex, storeInfo,
    orders: userId ? () => ordersOf(userId) : undefined,
    handoff: (h) => handoff(convo?.id ?? null, { ...h, channel: "telegram", contact: customer.username ? `@${customer.username}` : customer.name }),
  });
  try {
    const result = await agent.generate({ messages });
    const run = summarizeRun(result.steps, result.totalUsage);
    const text = result.text.trim();
    const cards = mentionedProducts(text, run.products);
    if (text) await sendText(chatId, text, run.cartUrl ? [{ text: checkoutLabel(locale), url: run.cartUrl }] : undefined);
    for (const p of cards) await sendProduct(chatId, p, locale);
    if (convo) {
      // Telegram tarixi model xabarlari ko'rinishida saqlanadi (vosita natijalari bilan) — keyingi savolda kontekst to'liq bo'ladi.
      await saveMessages(convo.id, trimHistory([...messages, ...result.response.messages], 40));
      await recordRun(convo.id, { ...run, products: cards, latencyMs: Date.now() - started, clientHash });
    }
  } catch (e) {
    console.error("telegram agent", e);
    await sendText(chatId, ERROR[lang]);
    if (convo) await recordRun(convo.id, { latencyMs: Date.now() - started, clientHash, error: (e as Error).message.slice(0, 200) });
  }
}
