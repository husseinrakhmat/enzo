import "server-only";
import { timingSafeEqual } from "node:crypto";
import { createAdminClient } from "@/lib/supabase/admin";

export type PaymentRow = {
  id: string; order_id: string; method: string; status: "pending" | "paid" | "failed" | "refunded";
  amount: number; provider_txn_id: string | null; provider_state: number | null;
  performed_at: string | null; cancelled_at: string | null; cancel_reason: number | null; raw: Record<string, unknown>; created_at: string;
};
export type OrderRow = { id: string; status: string; total: number; payment_method: string };

const db = () => createAdminClient();

export function safeEqual(a: string, b: string) {
  const x = Buffer.from(a), y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x, y);
}

/** Buyurtma va uning shu usuldagi to'lovi */
export async function findOrder(orderId: string, method: string) {
  if (!/^[0-9a-f-]{36}$/i.test(orderId)) return null;
  const { data: order } = await db().from("orders").select("id, status, total, payment_method").eq("id", orderId).maybeSingle<OrderRow>();
  if (!order || order.payment_method !== method) return null;
  const { data: payment } = await db().from("payments").select("*").eq("order_id", orderId).order("created_at", { ascending: false }).limit(1).maybeSingle<PaymentRow>();
  return payment ? { order, payment } : null;
}

export async function findByTxn(method: string, txnId: string) {
  const { data } = await db().from("payments").select("*").eq("method", method).eq("provider_txn_id", txnId).maybeSingle<PaymentRow>();
  return data;
}

export async function updatePayment(id: string, patch: Partial<PaymentRow>) {
  const { data, error } = await db().from("payments").update(patch).eq("id", id).select("*").single<PaymentRow>();
  if (error) throw error;
  return data;
}

/** To'landi: to'lov + buyurtma holati (trigger yetkazishni yaratadi) */
export async function markPaid(p: PaymentRow, patch: Partial<PaymentRow> = {}) {
  const row = await updatePayment(p.id, { status: "paid", performed_at: new Date().toISOString(), ...patch });
  await db().from("orders").update({ status: "paid" }).eq("id", p.order_id).eq("status", "pending");
  return row;
}

/** Bekor: to'lanmagan bo'lsa buyurtma bekor (qoldiq qaytadi), to'langan bo'lsa qaytarildi */
export async function markCancelled(p: PaymentRow, patch: Partial<PaymentRow> = {}) {
  const wasPaid = p.status === "paid";
  const row = await updatePayment(p.id, { status: wasPaid ? "refunded" : "failed", cancelled_at: new Date().toISOString(), ...patch });
  await db().from("orders").update({ status: wasPaid ? "refunded" : "cancelled" }).eq("id", p.order_id);
  return row;
}

export async function listByPeriod(method: string, from: Date, to: Date) {
  const { data } = await db().from("payments").select("*").eq("method", method).not("provider_txn_id", "is", null)
    .gte("created_at", from.toISOString()).lte("created_at", to.toISOString()).order("created_at");
  return (data ?? []) as PaymentRow[];
}
