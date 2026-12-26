import { tool } from "ai";
import { z } from "zod";
import type { Locale } from "@enzo/core/i18n";
import { warmthOf, type CatalogIndex } from "./search";
import { adviseSize, nearestAvailable, SIZES } from "./size";
import type { AgentItem, OrderSummary, StoreInfo } from "./types";

export type AgentDeps = {
  /** Joriy katalog (narx va qoldiq har safar yangi). */
  items: () => Promise<AgentItem[]>;
  index: CatalogIndex;
  /** Havolalar uchun: https://enzo.uz */
  siteUrl: string;
  /** Sayt havolalari qaysi tilda ochilsin. Javob tili mijozning xabariga qarab tanlanadi. */
  locale: Locale;
  storeInfo: () => Promise<StoreInfo>;
  /** Mijoz tanilgan bo'lsa (saytga kirgan yoki Telegram profili bog'langan) — uning buyurtmalari. */
  orders?: () => Promise<OrderSummary[]>;
  handoff: (input: { reason: string; summary: string }) => Promise<void>;
  /** Savat havolasiga qo'shiladi: mijoz havolani ochganini suhbatga bog'lash uchun (konversiya o'lchovi). */
  conversationId?: string;
};

const absolute = (siteUrl: string, path: string) => (/^https?:\/\//.test(path) ? path : `${siteUrl}${path}`);

/** Modelga ko'rsatiladigan ixcham mahsulot kartasi. Variant id'lari bu yerda yo'q — ular faqat savat havolasida kerak. */
export function card(item: AgentItem, deps: Pick<AgentDeps, "siteUrl" | "locale">) {
  return {
    slug: item.slug,
    title: item.title,
    price: item.price,
    oldPrice: item.compare,
    color: item.color,
    material: item.material.en || item.material.uz,
    category: item.category,
    gender: item.gender ?? "unisex",
    warmth: warmthOf(item) ?? "unknown", // warm = qishga mos; light = bahor/yoz
    sizesInStock: item.variants.filter((v) => v.stock > 0).map((v) => v.size ?? "one-size"),
    url: `${deps.siteUrl}/${deps.locale}/p/${item.slug}`,
    image: absolute(deps.siteUrl, item.image),
  };
}
export type ProductCard = ReturnType<typeof card>;

export function createTools(deps: AgentDeps) {
  const bySlug = async (slug: string) => (await deps.items()).find((i) => i.slug === slug) ?? null;

  const tools = {
    search_products: tool({
      description:
        "Search the ENZO catalog. Works in any language or script (Uzbek Latin/Cyrillic, Russian, English). " +
        "Only returns items that are in stock (in the given size, if one is set). Use it before naming any product.",
      inputSchema: z.object({
        query: z.string().describe("What the customer wants, in their own words, e.g. 'issiq qishki palto' or 'платье на свадьбу'"),
        category: z.enum(["shirts", "knit", "outer", "bottoms", "acc"]).optional(),
        gender: z.enum(["men", "women", "kids"]).optional().describe("Only if the customer said who it is for. Never guess from the product type or wording."),
        minPrice: z.number().int().nonnegative().optional().describe("In UZS (so'm)"),
        maxPrice: z.number().int().positive().optional().describe("In UZS (so'm). 1 mln = 1000000"),
        size: z.enum(SIZES).optional(),
        sort: z.enum(["relevance", "price_asc"]).default("relevance")
          .describe("price_asc when the customer asks for cheap or cheaper options (arzon, arzonrog'i, дешевле, cheapest)"),
        limit: z.number().int().min(1).max(8).default(4),
      }),
      execute: async ({ query, limit, sort, ...filters }) => {
        const items = await deps.items();
        const found = await deps.index.search(items, query, filters, limit, sort);
        if (!found.length && filters.maxPrice) {
          // Byudjetga hech narsa sig'masa: shu so'rovga mos eng arzon haqiqiy variantlarni narxi bilan qaytaramiz.
          const above = await deps.index.search(items, query, { ...filters, maxPrice: undefined }, 8);
          const cheapest = above.sort((a, b) => a.price - b.price).slice(0, 2);
          return {
            count: 0, products: cheapest.map((i) => card(i, deps)),
            note: "Nothing matches within maxPrice. These are the cheapest matching items above the budget: say so honestly and show at least one with its real price.",
          };
        }
        if (!filters.gender) return { count: found.length, products: found.map((i) => card(i, deps)) };
        // Model jinsni noto'g'ri taxmin qilsa, aniq mos mahsulot yo'qolmasin: boshqa jinsdagi eng yaxshi mosliklarni alohida qaytaramiz.
        const seen = new Set(found.map((i) => i.slug));
        const broad = await deps.index.search(items, query, { ...filters, gender: undefined }, limit, sort);
        const otherGender = broad.filter((i) => !seen.has(i.slug)).slice(0, 2);
        return {
          count: found.length,
          products: [...found, ...otherGender].map((i) => card(i, deps)),
          ...(otherGender.length && { note: `Products with gender other than "${filters.gender}" are included because they match the query; mention them if the customer did not say who it is for.` }),
        };
      },
    }),

    get_product: tool({
      description: "Full details of one product by slug: description, material, every size with stock.",
      inputSchema: z.object({ slug: z.string() }),
      execute: async ({ slug }) => {
        const item = await bySlug(slug);
        if (!item) return { error: "not_found" as const };
        return {
          ...card(item, deps),
          description: item.description,
          sizes: item.variants.map((v) => ({ size: v.size ?? "one-size", inStock: v.stock > 0, lastFew: v.stock > 0 && v.stock <= 2 })),
        };
      },
    }),

    recommend_size: tool({
      description:
        "Recommend a clothing size (XS–XL) from body measurements or height and weight. " +
        "Pass slug to get the nearest size that is actually in stock for that product.",
      inputSchema: z.object({
        heightCm: z.number().min(80).max(230).optional(),
        weightKg: z.number().min(20).max(250).optional(),
        chestCm: z.number().min(50).max(180).optional(),
        waistCm: z.number().min(40).max(180).optional(),
        hipsCm: z.number().min(50).max(180).optional(),
        gender: z.enum(["men", "women"]).optional(),
        fit: z.enum(["regular", "loose"]).optional(),
        slug: z.string().optional(),
      }),
      execute: async ({ slug, ...body }) => {
        const advice = adviseSize(body);
        if (!slug) return advice;
        const item = await bySlug(slug);
        const available = item?.variants.filter((v) => v.stock > 0 && v.size).map((v) => v.size!) ?? [];
        return { ...advice, availableForProduct: available, bestAvailable: nearestAvailable(advice.size, available) };
      },
    }),

    create_cart_link: tool({
      description:
        "When the customer has chosen items and sizes, create a link that puts them into the ENZO cart. " +
        "The customer opens it, enters the address and pays on the site. Ask for the size first if the product has sizes.",
      inputSchema: z.object({
        items: z.array(z.object({
          slug: z.string(),
          size: z.string().optional().describe("Omit for one-size items such as jewelry"),
          quantity: z.number().int().min(1).max(10).default(1),
        })).min(1).max(10),
      }),
      execute: async ({ items }) => {
        const catalog = await deps.items();
        const lines: { variantId: string; title: string; size: string | null; quantity: number; price: number }[] = [];
        const problems: { slug: string; problem: "unknown_product" | "size_required" | "size_unavailable" | "not_enough_stock"; available?: string[] }[] = [];
        for (const want of items) {
          const item = catalog.find((i) => i.slug === want.slug);
          if (!item) { problems.push({ slug: want.slug, problem: "unknown_product" }); continue; }
          const sized = item.variants.some((v) => v.size);
          const available = item.variants.filter((v) => v.stock > 0).map((v) => v.size ?? "one-size");
          if (sized && !want.size) { problems.push({ slug: want.slug, problem: "size_required", available }); continue; }
          const variant = sized ? item.variants.find((v) => v.size?.toUpperCase() === want.size!.toUpperCase()) : item.variants[0];
          if (!variant || variant.stock <= 0) { problems.push({ slug: want.slug, problem: "size_unavailable", available }); continue; }
          if (variant.stock < want.quantity) { problems.push({ slug: want.slug, problem: "not_enough_stock", available }); continue; }
          lines.push({ variantId: variant.id, title: item.title[deps.locale], size: variant.size, quantity: want.quantity, price: item.price });
        }
        if (!lines.length) return { ok: false as const, problems };
        const query = lines.map((l) => `${l.variantId}:${l.quantity}`).join(",");
        return {
          ok: true as const,
          url: `${deps.siteUrl}/${deps.locale}/cart/add?i=${encodeURIComponent(query)}${deps.conversationId ? `&c=${deps.conversationId}` : ""}`,
          lines: lines.map(({ variantId: _, ...l }) => l),
          subtotal: lines.reduce((s, l) => s + l.price * l.quantity, 0),
          problems,
        };
      },
    }),

    store_info: tool({
      description: "Payment methods, delivery prices by region (UZS) and the return policy.",
      inputSchema: z.object({}),
      execute: () => deps.storeInfo(),
    }),

    handoff_to_human: tool({
      description:
        "Pass the conversation to a human manager: complaints, damaged or wrong items, refunds, wholesale, " +
        "the customer asks for a person, or you cannot help. Tell the customer a manager will reply soon.",
      inputSchema: z.object({
        reason: z.enum(["complaint", "refund", "order_problem", "wholesale", "asked_for_human", "other"]),
        summary: z.string().max(500).describe("One or two sentences for the manager, in Uzbek"),
      }),
      execute: async (input) => {
        await deps.handoff(input);
        return { ok: true };
      },
    }),
  };

  if (!deps.orders) return tools;
  const orders = deps.orders;
  return {
    ...tools,
    my_orders: tool({
      description: "The signed-in customer's last orders with their status (pending, paid, shipped, delivered, cancelled).",
      inputSchema: z.object({}),
      execute: async () => ({ orders: await orders() }),
    }),
  };
}

export type SalesTools = ReturnType<typeof createTools>;
