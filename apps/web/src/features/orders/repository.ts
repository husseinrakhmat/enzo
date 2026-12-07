import "server-only";
import { createClient } from "@/lib/supabase/server";

export type ShippingAddress = { region: string; city: string; line1: string; phone: string };

// Savatni atomik buyurtmaga aylantiradi (qoldiq tekshiruvi bazada, public.place_order).
export async function placeOrder(address: ShippingAddress): Promise<string> {
  const supabase = await createClient();
  const { data, error } = await supabase.rpc("place_order", { p_shipping_address: address });
  if (error) throw new Error(error.message); // not_authenticated | cart_empty | out_of_stock:<id>
  return data as string;
}
