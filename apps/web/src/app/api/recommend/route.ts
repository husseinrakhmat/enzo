import { z } from "zod";
import { locales } from "@enzo/core/i18n";
import { listProducts } from "@/features/catalog/repository";
import { recommend } from "@/features/recommendations/service";

const body = z.object({ query: z.string().min(2).max(500), locale: z.enum(locales).default("uz") });

// Xatolar kod ko'rinishida — matnni mijoz o'z tilida ko'rsatadi
export async function POST(req: Request) {
  const parsed = body.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return Response.json({ error: "bad_request" }, { status: 400 });
  const { query, locale } = parsed.data;
  try {
    const items = await recommend(query, await listProducts(locale), locale);
    return Response.json({ items });
  } catch (e) {
    console.error(e);
    return Response.json({ error: "recommend_failed" }, { status: 502 });
  }
}
