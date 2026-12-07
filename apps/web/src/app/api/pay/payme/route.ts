// Payme Merchant API (JSON-RPC). Summalar tiyinda.
import { findByTxn, findOrder, listByPeriod, markCancelled, markPaid, safeEqual, updatePayment, type PaymentRow } from "@/features/payments/service";

const TIMEOUT = 12 * 60 * 60 * 1000;
class RpcError extends Error { constructor(public code: number, msg: string, public data?: string) { super(msg); } }
const err = (code: number, msg: string, data?: string) => new RpcError(code, msg, data);

function view(p: PaymentRow) {
  return {
    create_time: Number(p.raw.create_time ?? Date.parse(p.created_at)),
    perform_time: p.performed_at ? Date.parse(p.performed_at) : 0,
    cancel_time: p.cancelled_at ? Date.parse(p.cancelled_at) : 0,
    transaction: p.id, state: p.provider_state, reason: p.cancel_reason,
  };
}

async function check(amount: number, account: { order_id?: string }) {
  const found = await findOrder(account?.order_id ?? "", "payme");
  if (!found) throw err(-31050, "Order not found", "order_id");
  if (found.order.status !== "pending" || found.payment.status !== "pending") throw err(-31051, "Order not payable", "order_id");
  if (found.order.total * 100 !== amount) throw err(-31001, "Incorrect amount");
  return found;
}

type Params = { id: string; time: number; amount: number; reason: number; from: number; to: number; account: { order_id?: string } };
async function handle(method: string, p: Params) {
  switch (method) {
    case "CheckPerformTransaction":
      await check(p.amount, p.account);
      return { allow: true };
    case "CreateTransaction": {
      const existing = await findByTxn("payme", p.id);
      if (existing) {
        if (existing.provider_state !== 1) throw err(-31008, "Transaction not active");
        return { create_time: view(existing).create_time, transaction: existing.id, state: 1 };
      }
      const { payment } = await check(p.amount, p.account);
      if (payment.provider_txn_id && payment.provider_state === 1) throw err(-31050, "Order has pending transaction", "order_id");
      if (Date.now() - p.time > TIMEOUT) throw err(-31008, "Expired");
      const row = await updatePayment(payment.id, { provider_txn_id: p.id, provider_state: 1, raw: { create_time: p.time } });
      return { create_time: p.time, transaction: row.id, state: 1 };
    }
    case "PerformTransaction": {
      const t = await findByTxn("payme", p.id);
      if (!t) throw err(-31003, "Transaction not found");
      if (t.provider_state === 2) return { transaction: t.id, perform_time: view(t).perform_time, state: 2 };
      if (t.provider_state !== 1) throw err(-31008, "Transaction not active");
      if (Date.now() - view(t).create_time > TIMEOUT) {
        await markCancelled(t, { provider_state: -1, cancel_reason: 4 });
        throw err(-31008, "Expired");
      }
      const row = await markPaid(t, { provider_state: 2 });
      return { transaction: row.id, perform_time: view(row).perform_time, state: 2 };
    }
    case "CancelTransaction": {
      const t = await findByTxn("payme", p.id);
      if (!t) throw err(-31003, "Transaction not found");
      if (t.provider_state === 1 || t.provider_state === 2) {
        const row = await markCancelled(t, { provider_state: t.provider_state === 1 ? -1 : -2, cancel_reason: p.reason });
        return { transaction: row.id, cancel_time: view(row).cancel_time, state: row.provider_state };
      }
      return { transaction: t.id, cancel_time: view(t).cancel_time, state: t.provider_state };
    }
    case "CheckTransaction": {
      const t = await findByTxn("payme", p.id);
      if (!t) throw err(-31003, "Transaction not found");
      return view(t);
    }
    case "GetStatement": {
      const rows = await listByPeriod("payme", new Date(p.from), new Date(p.to));
      return {
        transactions: rows.map((r) => ({
          id: r.provider_txn_id, time: view(r).create_time, amount: r.amount * 100, account: { order_id: r.order_id },
          ...view(r), receivers: null,
        })),
      };
    }
    default:
      throw err(-32601, "Method not found");
  }
}

export async function POST(req: Request) {
  let id: unknown = null;
  try {
    const key = process.env.PAYME_KEY;
    const auth = req.headers.get("authorization") ?? "";
    if (!key || !safeEqual(auth, `Basic ${Buffer.from(`Paycom:${key}`).toString("base64")}`)) throw err(-32504, "Unauthorized");
    const body = await req.json().catch(() => { throw err(-32700, "Parse error"); });
    id = body.id;
    return Response.json({ id, result: await handle(body.method, body.params ?? {}) });
  } catch (e) {
    const r = e instanceof RpcError ? e : err(-32400, "Internal error");
    if (!(e instanceof RpcError)) console.error("payme", e);
    return Response.json({ id, error: { code: r.code, message: { uz: r.message, ru: r.message, en: r.message }, data: r.data } });
  }
}
