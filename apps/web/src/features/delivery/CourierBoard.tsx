"use client";
import { useRouter } from "next/navigation";
import { useEffect, useState, useTransition } from "react";
import { formatMoney, type Locale, type Messages } from "@enzo/core/i18n";
import { createClient } from "@/lib/supabase/client";

export type CourierJob = {
  id: string; status: "assigned" | "picked_up" | "on_the_way" | "delivered" | "failed";
  order: { id: string; total: number; payment_method: string; shipping_address: { region?: string; city?: string; line1?: string; phone?: string };
    order_items: { title: string; size: string | null; quantity: number }[] };
};
const next: Partial<Record<CourierJob["status"], CourierJob["status"]>> = { assigned: "picked_up", picked_up: "on_the_way", on_the_way: "delivered" };

export function CourierBoard({ jobs, t, tPay, locale }: { jobs: CourierJob[]; t: Messages["courier"]; tPay: Messages["checkout"]; locale: Locale }) {
  const router = useRouter();
  const [pending, start] = useTransition();
  const [error, setError] = useState(false);
  const active = jobs.find((j) => j.status === "on_the_way");

  // Yo'lda bo'lganda joylashuvni yuborish (mijoz real vaqtda ko'radi)
  useEffect(() => {
    if (!active || !navigator.geolocation) return;
    const supabase = createClient();
    let last = 0;
    const id = navigator.geolocation.watchPosition((pos) => {
      if (Date.now() - last < 15000) return;
      last = Date.now();
      supabase.from("deliveries").update({ lat: pos.coords.latitude, lng: pos.coords.longitude }).eq("id", active.id).then();
    });
    return () => navigator.geolocation.clearWatch(id);
  }, [active]);

  function setStatus(id: string, status: CourierJob["status"]) {
    setError(false);
    start(async () => {
      const { error } = await createClient().from("deliveries").update({ status }).eq("id", id);
      if (error) setError(true); else router.refresh();
    });
  }

  if (!jobs.length) return <p className="text-zinc-500">{t.empty}</p>;
  return (
    <div className="flex flex-col gap-4">
      {error && <p className="text-sm text-red-600">{t.error}</p>}
      {jobs.map((j) => {
        const a = j.order.shipping_address;
        const to = next[j.status];
        return (
          <div key={j.id} className="rounded-2xl border p-5">
            <div className="flex justify-between text-sm"><span className="font-medium">#{j.order.id.slice(0, 8)}</span><span>{t.status[j.status]}</span></div>
            <p className="mt-1">{[a.region, a.city, a.line1].filter(Boolean).join(", ")}</p>
            <a href={`tel:${a.phone}`} className="text-sm underline">{a.phone}</a>
            <ul className="mt-2 text-sm text-zinc-600">{j.order.order_items.map((i, k) => <li key={k}>{i.title}{i.size ? ` · ${i.size}` : ""} × {i.quantity}</li>)}</ul>
            <p className="mt-2 text-sm">{tPay[j.order.payment_method as keyof typeof tPay] as string}: <b>{formatMoney(j.order.total, locale)}</b></p>
            <div className="mt-3 flex gap-2">
              {to && <button disabled={pending} onClick={() => setStatus(j.id, to)} className="rounded-lg bg-black px-4 py-2 text-sm text-white disabled:opacity-50">{t.action[to as keyof typeof t.action]}</button>}
              {j.status !== "delivered" && j.status !== "failed" && <button disabled={pending} onClick={() => setStatus(j.id, "failed")} className="rounded-lg border px-4 py-2 text-sm disabled:opacity-50">{t.action.failed}</button>}
            </div>
          </div>
        );
      })}
    </div>
  );
}
