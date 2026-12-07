import "server-only";

const site = () => process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

/** Onlayn to'lov sahifasi manzili (Uzum — ilova orqali, URL yo'q) */
export function paymentUrl(method: string, orderId: string, amount: number, locale: string): string | null {
  const back = `${site()}/${locale}/orders?success=${orderId}`;
  if (method === "payme" && process.env.PAYME_MERCHANT_ID) {
    const host = process.env.PAYME_TEST === "true" ? "https://checkout.test.paycom.uz" : "https://checkout.paycom.uz";
    const lang = locale === "ru" ? "ru" : locale === "en" ? "en" : "uz";
    const params = `m=${process.env.PAYME_MERCHANT_ID};ac.order_id=${orderId};a=${amount * 100};l=${lang};c=${back}`;
    return `${host}/${Buffer.from(params).toString("base64")}`;
  }
  if (method === "click" && process.env.CLICK_SERVICE_ID) {
    const q = new URLSearchParams({
      service_id: process.env.CLICK_SERVICE_ID, merchant_id: process.env.CLICK_MERCHANT_ID ?? "",
      amount: String(amount), transaction_param: orderId, return_url: back,
    });
    return `https://my.click.uz/services/pay?${q}`;
  }
  return null;
}
