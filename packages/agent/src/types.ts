import type { Locale } from "@enzo/core/i18n";

export type L4 = Record<Locale, string>;
export type Category = "shirts" | "knit" | "outer" | "bottoms" | "acc";

/** Agent ko'radigan mahsulot: 4 tildagi matn bir joyda, shunda mijoz qaysi tilda yozsa ham topiladi. */
export type AgentItem = {
  slug: string;
  title: L4;
  description: L4;
  material: L4;
  color: L4;
  category: Category;
  gender: "men" | "women" | "kids" | null; // null = uniseks
  price: number;
  compare: number | null; // chegirmadan oldingi narx
  image: string; // to'liq URL yoki sayt ichidagi yo'l (/showcase/..)
  variants: { id: string; size: string | null; stock: number }[];
};

export type OrderSummary = { id: string; status: string; total: number; createdAt: string; items: string[] };

export type StoreInfo = {
  payment: string[];
  delivery: { region: string; fee: number; freeFrom: number | null }[];
  returnDays: number;
};

export type Channel = "web" | "telegram";
