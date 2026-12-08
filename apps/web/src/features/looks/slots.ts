import type { Cat } from "@/features/shop/data";

// Obraz qatlamlari: bitta asosiy, ixtiyoriy ustki, bitta pastki, 2 tagacha aksessuar
export type Slot = "top" | "outer" | "bottom" | "acc";
export const slotOf = (c: Cat): Slot => (c === "outer" ? "outer" : c === "bottoms" ? "bottom" : c === "acc" ? "acc" : "top");
export const LIMIT: Record<Slot, number> = { top: 1, outer: 1, bottom: 1, acc: 2 };
