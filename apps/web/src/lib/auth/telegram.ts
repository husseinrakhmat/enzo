import "server-only";
import { createHash, createHmac, timingSafeEqual } from "node:crypto";

export type TelegramUser = { id: number; first_name?: string; last_name?: string; username?: string; photo_url?: string };

// Telegram Login Widget ma'lumotini bot tokeni bilan tekshiradi (https://core.telegram.org/widgets/login).
export function verifyTelegramLogin(params: URLSearchParams, botToken: string, maxAgeSec = 86400): TelegramUser | null {
  const hash = params.get("hash");
  if (!hash) return null;
  const dataCheck = [...params.entries()].filter(([k]) => k !== "hash").sort(([a], [b]) => a.localeCompare(b)).map(([k, v]) => `${k}=${v}`).join("\n");
  const secret = createHash("sha256").update(botToken).digest();
  const expected = createHmac("sha256", secret).update(dataCheck).digest();
  const given = Buffer.from(hash, "hex");
  if (given.length !== expected.length || !timingSafeEqual(given, expected)) return null;
  if (Date.now() / 1000 - Number(params.get("auth_date")) > maxAgeSec) return null;
  return {
    id: Number(params.get("id")),
    first_name: params.get("first_name") ?? undefined,
    last_name: params.get("last_name") ?? undefined,
    username: params.get("username") ?? undefined,
    photo_url: params.get("photo_url") ?? undefined,
  };
}
