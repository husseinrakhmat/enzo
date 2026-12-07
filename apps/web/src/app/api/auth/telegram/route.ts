import { NextResponse } from "next/server";
import { verifyTelegramLogin } from "@/lib/auth/telegram";
import { createAdminClient } from "@/lib/supabase/admin";
import { createClient } from "@/lib/supabase/server";

// Telegram Login Widget shu manzilga yo'naltiradi. Foydalanuvchi bo'lmasa yaratiladi, keyin sessiya ochiladi.
export async function GET(request: Request) {
  const url = new URL(request.url);
  const fail = NextResponse.redirect(new URL("/?auth_error=telegram", url.origin));
  const token = process.env.TELEGRAM_BOT_TOKEN;
  if (!token) return fail;
  const tg = verifyTelegramLogin(url.searchParams, token);
  if (!tg) return fail;

  const admin = createAdminClient();
  const email = `tg${tg.id}@telegram.enzo.uz`; // ichki identifikator, xat yuborilmaydi
  const fullName = [tg.first_name, tg.last_name].filter(Boolean).join(" ");
  const created = await admin.auth.admin.createUser({ email, email_confirm: true, user_metadata: { full_name: fullName, telegram: tg } });
  if (created.error && created.error.code !== "email_exists") return fail;

  const link = await admin.auth.admin.generateLink({ type: "magiclink", email });
  if (link.error) return fail;
  const supabase = await createClient();
  const { data, error } = await supabase.auth.verifyOtp({ type: "magiclink", token_hash: link.data.properties.hashed_token });
  if (error || !data.user) return fail;

  await admin.from("profiles").update({ telegram_id: tg.id }).eq("id", data.user.id);
  return NextResponse.redirect(new URL("/", url.origin));
}
