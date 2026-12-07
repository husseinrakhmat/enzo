import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { hasSupabase } from "@/lib/supabase/env";
import { createPublicClient } from "@/lib/supabase/public";
import type { Zone } from "./CheckoutForm";

export async function listZones(): Promise<Zone[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("delivery_zones");
  if (!hasSupabase) return [{ region: "*", fee: 0, free_from: null }];
  const { data } = await createPublicClient().from("delivery_zones").select("region, fee, free_from").eq("active", true);
  return data ?? [];
}
