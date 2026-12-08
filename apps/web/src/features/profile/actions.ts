"use server";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";

const input = z.object({ full_name: z.string().trim().max(80), phone: z.string().trim().max(20) });

export async function updateProfileAction(raw: z.infer<typeof input>): Promise<boolean> {
  const parsed = input.safeParse(raw);
  if (!parsed.success) return false;
  const supabase = await createClient();
  const { data: claims } = await supabase.auth.getClaims();
  if (!claims) return false;
  const { error } = await supabase.from("profiles").update({ full_name: parsed.data.full_name || null, phone: parsed.data.phone || null }).eq("id", claims.claims.sub);
  return !error;
}
