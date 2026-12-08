import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

// OAuth (Google), emaildagi havola, tasdiqlash va parol tiklash qaytish nuqtasi: kodni sessiyaga almashtiradi.
export async function GET(request: Request) {
  const url = new URL(request.url);
  const code = url.searchParams.get("code");
  const raw = url.searchParams.get("next") ?? "/";
  const next = raw.startsWith("/") && !raw.startsWith("//") ? raw : "/";
  if (code) {
    const supabase = await createClient();
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error) return NextResponse.redirect(new URL(next, url.origin));
  }
  // Parol tiklash havolasi eskirgan bo'lsa — reset sahifasi o'zi "eskirgan" deb ko'rsatadi
  if (next.endsWith("/reset")) return NextResponse.redirect(new URL(next, url.origin));
  return NextResponse.redirect(new URL("/?auth_error=1", url.origin));
}
