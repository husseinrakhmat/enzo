import { z } from "zod";
import { locales } from "@enzo/core/i18n";
import { buildLook } from "@/features/looks/service";
import { getShop } from "@/features/shop/repository";

const body = z.object({
  query: z.string().trim().min(2).max(300),
  locale: z.enum(locales).default("uz"),
  gender: z.enum(["men", "women"]).nullable().default(null),
});

export async function POST(req: Request) {
  const parsed = body.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return Response.json({ error: "bad_request" }, { status: 400 });
  const { query, locale, gender } = parsed.data;
  try {
    return Response.json(await buildLook(query, await getShop(locale), locale, gender));
  } catch (e) {
    console.error(e);
    return Response.json({ error: "look_failed" }, { status: 502 });
  }
}
