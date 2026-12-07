// Uzum Bank Merchant API: check, create, confirm, reverse, status. Summalar tiyinda, Basic auth.
import { findByTxn, findOrder, markCancelled, markPaid, safeEqual, updatePayment } from "@/features/payments/service";

const ms = (d: string | null) => (d ? Date.parse(d) : null);

export async function POST(req: Request, ctx: RouteContext<"/api/pay/uzum/[action]">) {
  const { action } = await ctx.params;
  const body = (await req.json().catch(() => ({}))) as { serviceId?: number; transId?: string; amount?: number; params?: { order_id?: string } };
  const base = { serviceId: body.serviceId, timestamp: Date.now() };
  const fail = (errorCode: string) => Response.json({ ...base, transId: body.transId, status: "FAILED", errorCode }, { status: 400 });

  const { UZUM_LOGIN: login, UZUM_PASSWORD: pass, UZUM_SERVICE_ID: service } = process.env;
  const auth = req.headers.get("authorization") ?? "";
  if (!login || !pass || !safeEqual(auth, `Basic ${Buffer.from(`${login}:${pass}`).toString("base64")}`)) return fail("10001");
  if (String(body.serviceId) !== service) return fail("10006");

  if (action === "check" || action === "create") {
    const found = await findOrder(body.params?.order_id ?? "", "uzum");
    if (!found) return fail("10007");
    const { order, payment } = found;
    if (payment.status === "paid") return fail("10008");
    if (order.status !== "pending") return fail("10009");
    if (action === "check") return Response.json({ ...base, status: "OK", data: { order_id: { value: order.id }, amount: { value: order.total * 100 } } });
    if (body.amount !== order.total * 100) return fail("10011");
    const dup = body.transId ? await findByTxn("uzum", body.transId) : null;
    if (dup) return fail("10010");
    if (!body.transId) return fail("10005");
    await updatePayment(payment.id, { provider_txn_id: body.transId, provider_state: 1 });
    return Response.json({ ...base, transId: body.transId, status: "CREATED", transTime: Date.now(), data: body.params, amount: body.amount });
  }

  const t = body.transId ? await findByTxn("uzum", body.transId) : null;
  if (!t) return fail("10014");
  if (action === "confirm") {
    if (t.status === "paid") return fail("10016");
    if (t.provider_state !== 1) return fail("10015");
    const row = await markPaid(t, { provider_state: 2 });
    return Response.json({ ...base, transId: t.provider_txn_id, status: "CONFIRMED", confirmTime: ms(row.performed_at), data: { order_id: { value: t.order_id } }, amount: t.amount * 100 });
  }
  if (action === "reverse") {
    const row = t.provider_state === -1 ? t : await markCancelled(t, { provider_state: -1 });
    return Response.json({ ...base, transId: t.provider_txn_id, status: "REVERSED", reverseTime: ms(row.cancelled_at), data: { order_id: { value: t.order_id } }, amount: t.amount * 100 });
  }
  if (action === "status") {
    const status = t.provider_state === 2 ? "CONFIRMED" : t.provider_state === -1 ? "REVERSED" : "CREATED";
    return Response.json({ ...base, transId: t.provider_txn_id, status, transTime: ms(t.created_at), confirmTime: ms(t.performed_at), reverseTime: ms(t.cancelled_at), data: { order_id: { value: t.order_id } }, amount: t.amount * 100 });
  }
  return fail("10003");
}
