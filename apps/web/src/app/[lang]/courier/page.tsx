import { redirect } from "next/navigation";
import { Suspense } from "react";
import { CourierBoard, type CourierJob } from "@/features/delivery/CourierBoard";
import { LiveRefresh } from "@/features/delivery/LiveRefresh";
import { createClient } from "@/lib/supabase/server";
import { getDictionary, getLocale } from "@/i18n";

async function Board() {
  const [locale, t] = await Promise.all([getLocale(), getDictionary()]);
  const supabase = await createClient();
  const { data: claims } = await supabase.auth.getClaims();
  if (!claims) redirect(`/${locale}/login`);
  const uid = claims.claims.sub;
  const { data: me } = await supabase.from("couriers").select("id").eq("id", uid).eq("active", true).maybeSingle();
  if (!me) return <p className="text-zinc-500">{t.courier.notCourier}</p>;
  const { data } = await supabase.from("deliveries")
    .select("id, status, order:orders(id, total, payment_method, shipping_address, order_items(title, size, quantity))")
    .eq("courier_id", uid).in("status", ["assigned", "picked_up", "on_the_way"]).order("updated_at");
  return (
    <>
      <LiveRefresh tables={["deliveries"]} filter={`courier_id=eq.${uid}`} />
      <CourierBoard jobs={(data ?? []) as unknown as CourierJob[]} t={t.courier} tPay={t.checkout} locale={locale} />
    </>
  );
}

export default async function CourierPage() {
  const t = await getDictionary();
  return (
    <main className="mx-auto flex w-full max-w-2xl flex-col gap-4 px-4 py-10">
      <h1 className="text-2xl font-semibold">{t.courier.title}</h1>
      <Suspense fallback={<p className="text-zinc-400">…</p>}><Board /></Suspense>
    </main>
  );
}
