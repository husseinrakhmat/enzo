import "server-only";
import { notFound, redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { getLocale } from "@/i18n";

/** Faqat admin: kirmagan → login, admin emas → 404. RLS ham himoya qiladi. */
export async function requireAdmin() {
  const supabase = await createClient();
  const { data: claims } = await supabase.auth.getClaims();
  if (!claims) redirect(`/${await getLocale()}/login`);
  const { data: me } = await supabase.from("profiles").select("role").eq("id", claims.claims.sub).maybeSingle();
  if (me?.role !== "admin") notFound();
  return supabase;
}

export const sum = (n: number | null | undefined) => (n ?? 0).toLocaleString("ru-RU").replace(/ /g, " ");
