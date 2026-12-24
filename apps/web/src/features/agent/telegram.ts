import "server-only";
import { timingSafeEqual } from "node:crypto";
import { formatMoney, type Locale } from "@enzo/core/i18n";
import type { ProductCard } from "@enzo/agent";

// Telegram Bot API uchun yupqa qatlam (kutubxonasiz: faqat bizga kerakli 4 ta metod).
export const api = async (method: string, payload: Record<string, unknown>) => {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  if (!token) throw new Error("TELEGRAM_BOT_TOKEN yo'q");
  const res = await fetch(`https://api.telegram.org/bot${token}/${method}`, {
    method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(payload),
  });
  const data = (await res.json()) as { ok: boolean; description?: string; result?: unknown };
  if (!data.ok) console.error(`telegram ${method}:`, data.description);
  return data;
};

export type TgUpdate = {
  update_id: number;
  message?: {
    message_id: number;
    chat: { id: number; type: string };
    from?: { id: number; first_name?: string; last_name?: string; username?: string; language_code?: string };
    text?: string;
  };
};

/** Telegram tili → sayt tili (uz bo'lsa lotin; kirill yozuvi bo'yicha agent o'zi moslashadi). */
export const localeOf = (code?: string): Locale => (code === "ru" ? "ru" : code === "en" ? "en" : "uz");

export const typing = (chatId: number) => api("sendChatAction", { chat_id: chatId, action: "typing" });

export const sendText = (chatId: number, text: string, buttons?: { text: string; url: string }[]) =>
  api("sendMessage", {
    chat_id: chatId, text: text.slice(0, 4000), link_preview_options: { is_disabled: true },
    ...(buttons?.length ? { reply_markup: { inline_keyboard: buttons.map((b) => [b]) } } : {}),
  });

const LABEL: Record<Locale, { view: string; checkout: string }> = {
  uz: { view: "Saytda ko'rish", checkout: "🛍 Buyurtmani rasmiylashtirish" },
  "uz-Cyrl": { view: "Сайтда кўриш", checkout: "🛍 Буюртмани расмийлаштириш" },
  ru: { view: "Смотреть на сайте", checkout: "🛍 Оформить заказ" },
  en: { view: "View on site", checkout: "🛍 Check out" },
};
export const checkoutLabel = (l: Locale) => LABEL[l].checkout;

/** Mahsulot kartasi: rasm, nom, narx va saytga tugma. Telegram localhost rasmlarini ololmaydi — unda matn yuboriladi. */
export async function sendProduct(chatId: number, p: ProductCard, locale: Locale) {
  const price = p.oldPrice ? `${formatMoney(p.price, locale)}  (${formatMoney(p.oldPrice, locale)})` : formatMoney(p.price, locale);
  const sizes = p.sizesInStock.filter((s) => s !== "one-size").join(" · ");
  const caption = `${p.title[locale]}\n${price}${sizes ? `\n${sizes}` : ""}`;
  const reply_markup = { inline_keyboard: [[{ text: LABEL[locale].view, url: p.url }]] };
  if (/^https:\/\//.test(p.image) && !/localhost|127\.0\.0\.1/.test(p.image)) {
    const r = await api("sendPhoto", { chat_id: chatId, photo: p.image, caption, reply_markup });
    if (r.ok) return;
  }
  await api("sendMessage", { chat_id: chatId, text: caption, reply_markup });
}

export const START: Record<Locale, string> = {
  uz: "Assalomu alaykum! Men ENZO do'konining stilistiman 👋\nNima izlayotganingizni yozing — masalan, \"to'yga ayollar ko'ylagi, 600 minggacha\" yoki \"bo'yim 180, qaysi o'lcham?\". Mos kiyimlarni rasm bilan ko'rsataman va buyurtma berishga yordam beraman.",
  "uz-Cyrl": "Ассалому алайкум! Мен ENZO дўконининг стилистиман 👋\nНима излаётганингизни ёзинг — масалан, \"тўйга аёллар кўйлаги, 600 мингача\". Мос кийимларни расм билан кўрсатаман ва буюртма беришга ёрдам бераман.",
  ru: "Здравствуйте! Я стилист магазина ENZO 👋\nНапишите, что ищете — например, «платье на свадьбу до 600 тысяч» или «рост 180, какой размер?». Покажу подходящие вещи с фото и помогу оформить заказ.",
  en: "Hi! I'm the ENZO stylist 👋\nTell me what you're looking for — e.g. \"a wedding-guest dress under 600k\" or \"I'm 180 cm, which size?\". I'll show matching pieces with photos and help you order.",
};

/** Telegram webhook va sozlash marshruti uchun maxfiy kalitni tekshiradi (vaqtga chidamli taqqoslash). */
export function authorized(req: Request, header = "x-telegram-bot-api-secret-token") {
  const secret = process.env.TELEGRAM_WEBHOOK_SECRET ?? "";
  const given = req.headers.get(header) ?? "";
  return secret.length >= 16 && given.length === secret.length && timingSafeEqual(Buffer.from(given), Buffer.from(secret));
}
