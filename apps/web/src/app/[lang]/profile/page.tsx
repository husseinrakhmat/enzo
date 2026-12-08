import { redirect } from "next/navigation";
import { Suspense } from "react";
import { Profile, type ProfileData } from "@/features/profile/Profile";
import { getShop } from "@/features/shop/repository";
import { hasSupabase } from "@/lib/supabase/env";
import { createClient } from "@/lib/supabase/server";
import { getDictionary, getLocale } from "@/i18n";

type Row = { id: string; status: string; total: number; created_at: string; deliveries: { status: string } | null; order_items: { title: string; size: string | null; quantity: number }[] };

async function Load() {
  const [locale, t] = await Promise.all([getLocale(), getDictionary()]);
  let data: ProfileData = { id: null, name: null, phone: null, since: null, orders: [], count: 0, spent: 0 };
  if (hasSupabase) {
    const supabase = await createClient();
    const { data: claims } = await supabase.auth.getClaims();
    if (!claims) redirect(`/${locale}/login`);
    const [{ data: me }, { data: rows }] = await Promise.all([
      supabase.from("profiles").select("id, full_name, phone, created_at").eq("id", claims.claims.sub).single(),
      supabase.from("orders").select("id, status, total, created_at, deliveries(status), order_items(title, size, quantity)").order("created_at", { ascending: false }).limit(200),
    ]);
    const list = (rows ?? []) as unknown as Row[];
    const ok = list.filter((o) => o.status !== "cancelled" && o.status !== "refunded");
    data = {
      id: claims.claims.sub, name: me?.full_name ?? null, phone: me?.phone ?? null, since: me?.created_at ?? null,
      orders: list.slice(0, 3).map((o) => ({ id: o.id, status: o.status, delivery: o.deliveries?.status ?? null, total: o.total, at: o.created_at, items: o.order_items })),
      count: list.length, spent: ok.reduce((s, o) => s + o.total, 0),
    };
  }
  const shop = (await getShop(locale)).map((i) => ({ slug: i.slug, title: i.title, image: i.image, price: i.price }));
  return <Profile data={data} shop={shop} locale={locale} t={t.profile} to={t.orders} tc={t.courier.status} tm={t.mannequin} live={hasSupabase} />;
}

export default function ProfilePage() {
  return (
    <main className="pf mx-auto w-full max-w-[1360px] px-4 pt-8 pb-28 md:px-8">
      <Suspense fallback={<div className="min-h-[70vh]" />}><Load /></Suspense>
    </main>
  );
}
