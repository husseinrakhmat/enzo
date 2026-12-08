/** Qaytarish muddati: yetkazilgandan keyin 14 kun (bazadagi private.can_return bilan bir xil) */
export const RETURN_DAYS = 14;
type O = { status: string; updated_at: string; deliveries: { updated_at: string } | { updated_at: string }[] | null };
export function daysLeft(o: O): number {
  if (o.status !== "delivered") return 0;
  const d = Array.isArray(o.deliveries) ? o.deliveries[0] : o.deliveries;
  const at = new Date(d?.updated_at ?? o.updated_at).getTime();
  return Math.max(0, Math.ceil(RETURN_DAYS - (Date.now() - at) / 864e5));
}
