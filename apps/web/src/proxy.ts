import { NextResponse, type NextRequest } from "next/server";
import { isLocale, matchLocale } from "@enzo/core/i18n";
import { refreshSession } from "@/lib/supabase/proxy";

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const first = pathname.split("/")[1] ?? "";
  const skipLocale = pathname.startsWith("/api") || pathname.startsWith("/auth");

  if (!skipLocale && !isLocale(first)) {
    const locale = request.cookies.get("locale")?.value ?? matchLocale(request.headers.get("accept-language"));
    request.nextUrl.pathname = `/${isLocale(locale) ? locale : "uz"}${pathname === "/" ? "" : pathname}`;
    return NextResponse.redirect(request.nextUrl);
  }
  return refreshSession(request); // Supabase sessiyasini yangilab turadi
}

export const config = {
  // Kengaytmali har qanday fayl (mp4, jpg, woff2...) til yo'naltirishidan chetda
  matcher: ["/((?!_next|.*\\.[a-zA-Z0-9]+$).*)"],
};
