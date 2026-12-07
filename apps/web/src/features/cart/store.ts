"use client";
import { useSyncExternalStore } from "react";

// Mehmon savati brauzerda saqlanadi: ko'rish paytida bazaga yuk tushmaydi.
// Narx/qoldiq buyurtma vaqtida serverda qayta tekshiriladi (public.place_order).
export type CartLine = { variantId: string; slug: string; title: string; size: string | null; price: number; image: string | null; quantity: number };

const KEY = "enzo:cart:v1";
const listeners = new Set<() => void>();
let cache: CartLine[] | null = null;
const EMPTY: CartLine[] = [];

function read(): CartLine[] {
  if (cache) return cache;
  try { cache = JSON.parse(localStorage.getItem(KEY) ?? "[]"); } catch { cache = []; }
  return cache!;
}
function write(lines: CartLine[]) {
  cache = lines;
  localStorage.setItem(KEY, JSON.stringify(lines));
  listeners.forEach((l) => l());
}
if (typeof window !== "undefined") {
  window.addEventListener("storage", (e) => { if (e.key === KEY) { cache = null; listeners.forEach((l) => l()); } });
}

export const cart = {
  add(line: Omit<CartLine, "quantity">, quantity = 1) {
    const lines = read();
    const found = lines.find((l) => l.variantId === line.variantId);
    write(found
      ? lines.map((l) => (l === found ? { ...l, quantity: Math.min(99, l.quantity + quantity) } : l))
      : [...lines, { ...line, quantity }]);
  },
  setQuantity(variantId: string, quantity: number) {
    write(quantity <= 0 ? read().filter((l) => l.variantId !== variantId) : read().map((l) => (l.variantId === variantId ? { ...l, quantity: Math.min(99, quantity) } : l)));
  },
  // O'lchamni almashtirish: qator joyida qoladi, bir xil variant bo'lsa qo'shiladi
  replace(oldId: string, line: CartLine) {
    const lines = read().filter((l) => l.variantId !== line.variantId || l.variantId === oldId);
    const dup = read().find((l) => l.variantId === line.variantId && l.variantId !== oldId);
    write(lines.map((l) => (l.variantId === oldId ? { ...line, quantity: Math.min(99, line.quantity + (dup?.quantity ?? 0)) } : l)));
  },
  clear: () => write([]),
};

export function useCart(): CartLine[] {
  return useSyncExternalStore(
    (cb) => { listeners.add(cb); return () => listeners.delete(cb); },
    read,
    () => EMPTY,
  );
}
