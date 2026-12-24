import { api, authorized } from "@/features/agent/telegram";
import { siteUrl } from "@/features/agent/server";

// Webhook'ni server tomonida ro'yxatdan o'tkazadi: bot tokeni hech qachon brauzer yoki terminalga chiqmaydi.
// Chaqirish: curl -X POST -H "x-setup-secret: $TELEGRAM_WEBHOOK_SECRET" https://<sayt>/api/telegram/setup
export async function POST(req: Request) {
  if (!authorized(req, "x-setup-secret")) return new Response("forbidden", { status: 403 });
  const url = `${siteUrl}/api/telegram`;
  const webhook = await api("setWebhook", {
    url, secret_token: process.env.TELEGRAM_WEBHOOK_SECRET, allowed_updates: ["message"], drop_pending_updates: true,
  });
  const commands = await api("setMyCommands", { commands: [{ command: "start", description: "ENZO stilist bilan suhbat" }] });
  const info = await api("getWebhookInfo", {});
  return Response.json({ url, webhook: webhook.ok, commands: commands.ok, info: info.result });
}
