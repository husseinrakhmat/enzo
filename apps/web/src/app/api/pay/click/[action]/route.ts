// Click SHOP API: prepare (action=0) va complete (action=1). Body: form-urlencoded.
import { createHash } from "node:crypto";
import { findByTxn, findOrder, markCancelled, markPaid, safeEqual, updatePayment } from "@/features/payments/service";

const md5 = (s: string) => createHash("md5").update(s).digest("hex");

export async function POST(req: Request, ctx: RouteContext<"/api/pay/click/[action]">) {
  const { action } = await ctx.params;
  const f = Object.fromEntries(new URLSearchParams(await req.text())) as Record<string, string>;
  const reply = (error: number, error_note: string, extra: Record<string, unknown> = {}) =>
    Response.json({ click_trans_id: f.click_trans_id, merchant_trans_id: f.merchant_trans_id, error, error_note, ...extra });

  const secret = process.env.CLICK_SECRET_KEY;
  const isComplete = action === "complete";
  if (!secret || (action !== "prepare" && !isComplete)) return reply(-3, "Action not found");
  const signSrc = f.click_trans_id + f.service_id + secret + f.merchant_trans_id + (isComplete ? f.merchant_prepare_id : "") + f.amount + f.action + f.sign_time;
  if (f.service_id !== process.env.CLICK_SERVICE_ID || !safeEqual(md5(signSrc), f.sign_string ?? "")) return reply(-1, "SIGN CHECK FAILED");
  if (f.action !== (isComplete ? "1" : "0")) return reply(-3, "Action not found");

  const found = await findOrder(f.merchant_trans_id, "click");
  if (!found) return reply(-5, "Order not found");
  const { order, payment } = found;
  if (Math.round(Number(f.amount)) !== order.total) return reply(-2, "Incorrect amount");
  if (payment.status === "paid") return reply(-4, "Already paid");
  if (order.status === "cancelled" || payment.status === "failed") return reply(-9, "Transaction cancelled");

  if (!isComplete) {
    await updatePayment(payment.id, { provider_txn_id: f.click_trans_id, provider_state: 0, raw: { paydoc: f.click_paydoc_id } });
    return reply(0, "Success", { merchant_prepare_id: Number(f.click_trans_id) });
  }
  const t = await findByTxn("click", f.click_trans_id);
  if (!t || String(f.merchant_prepare_id) !== f.click_trans_id) return reply(-6, "Transaction not found");
  if (Number(f.error) < 0) {
    await markCancelled(t, { provider_state: -1 });
    return reply(-9, "Transaction cancelled");
  }
  await markPaid(t, { provider_state: 1 });
  return reply(0, "Success", { merchant_confirm_id: Number(f.click_trans_id) });
}
