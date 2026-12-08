// Checkout tugagach "muvaffaqiyat" sahnasi uchun buyurtma surati (rasm, manzil — DBda yo'q narsalar)
export type LastOrder = {
  id: string;
  items: { title: string; size: string | null; quantity: number; price: number; image: string | null }[];
  total: number;
  fee: number;
  payment: string;
  address: { region: string; city: string; line1: string; phone: string };
  at: number;
};

const KEY = "enzo:last-order";

export function saveLastOrder(o: LastOrder) {
  try { sessionStorage.setItem(KEY, JSON.stringify(o)); } catch {}
}

export function readLastOrder(id: string): LastOrder | null {
  try {
    const o = JSON.parse(sessionStorage.getItem(KEY) ?? "null") as LastOrder | null;
    return o && o.id === id ? o : null;
  } catch { return null; }
}
