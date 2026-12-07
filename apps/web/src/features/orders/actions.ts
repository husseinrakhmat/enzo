"use server";
import { z } from "zod";
import { isLocale } from "@enzo/core/i18n";
import { createClient } from "@/lib/supabase/server";
import { paymentUrl } from "@/features/payments/checkoutUrl";

const input = z.object({
  items: z.array(z.object({ variant_id: z.string().uuid(), quantity: z.number().int().min(1).max(99) })).min(1).max(50),
  address: z.object({ region: z.string().max(80), city: z.string().max(80), line1: z.string().min(3).max(200), phone: z.string().min(7).max(20) }),
  payment: z.enum(["cash", "card_terminal", "click", "payme", "uzum"]),
  promo: z.string().max(40).optional(),
  locale: z.string().refine(isLocale),
});
export type PlaceOrderInput = z.infer<typeof input>;
export type PlaceOrderResult = { ok: true; orderId: string; payUrl: string | null } | { ok: false; error: "login" | "invalid_promo" | "out_of_stock" | "address_required" | "generic" };

export async function placeOrderAction(raw: PlaceOrderInput): Promise<PlaceOrderResult> {
  const parsed = input.safeParse(raw);
  if (!parsed.success) return { ok: false, error: "address_required" };
  const { items, address, payment, promo, locale } = parsed.data;

  const supabase = await createClient();
  const { data: claims } = await supabase.auth.getClaims();
  if (!claims) return { ok: false, error: "login" };

  const { data, error } = await supabase.rpc("place_order", {
    p_items: items, p_shipping_address: address, p_payment_method: payment, p_promo_code: promo || null, p_locale: locale,
  });
  if (error) {
    const known = ["invalid_promo", "out_of_stock", "address_required"].find((k) => error.message.startsWith(k));
    return { ok: false, error: (known as PlaceOrderResult extends { error: infer E } ? E : never) ?? "generic" };
  }
  const orderId = data as string;
  const { data: order } = await supabase.from("orders").select("total").eq("id", orderId).single();
  return { ok: true, orderId, payUrl: order ? paymentUrl(payment, orderId, order.total, locale) : null };
}
