import { z } from "zod";
import { listProducts } from "@/features/catalog/repository";
import { recommend } from "@/features/recommendations/service";

const body = z.object({ query: z.string().min(2).max(500) });

export async function POST(req: Request) {
  const parsed = body.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return Response.json({ error: "Noto'g'ri so'rov" }, { status: 400 });
  try {
    const items = await recommend(parsed.data.query, await listProducts());
    return Response.json({ items });
  } catch (e) {
    console.error(e);
    return Response.json({ error: "Tavsiya olishda xato" }, { status: 502 });
  }
}
