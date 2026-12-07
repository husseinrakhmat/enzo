import Link from "next/link";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { formatMoney } from "@enzo/core/i18n";
import { LiveRefresh } from "@/features/delivery/LiveRefresh";
import { createClient } from "@/lib/supabase/server";
import { getDictionary, getLocale } from "@/i18n";

type Order = { id: string; status: string; total: number; created_at: string; payment_method: string; deliveries: { status: string } | null; order_items: { title: string; size: string | null; quantity: number }[] };

async function Orders({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const [sp, locale, t] = await Promise.all([searchParams, getLocale(), getDictionary()]);
  const supabase = await createClient();
  const { data: claims } = await supabase.auth.getClaims();
  if (!claims) redirect(`/${locale}/login`);
  const { data } = await supabase.from("orders")
    .select("id, status, total, created_at, payment_method, deliveries(status), order_items(title, size, quantity)")
    .order("created_at", { ascending: false }).limit(50);
  const orders = (data ?? []) as unknown as Order[];
  const o = t.orders;
  return (
    <>
      <LiveRefresh tables={["orders", "deliveries"]} />
      {sp.success && <p className="rounded-lg bg-green-50 p-4 text-green-700">{o.success}</p>}
      {!orders.length && <p className="text-zinc-500">{o.empty} · <Link href={`/${locale}/catalog`} className="underline">{t.nav.catalog}</Link></p>}
      {orders.map((x) => (
        <div key={x.id} className="rounded-2xl border p-5">
          <div className="flex justify-between text-sm">
            <span className="font-medium">{o.number} #{x.id.slice(0, 8)}</span>
            <span>{x.deliveries && x.status !== "delivered" ? t.courier.status[x.deliveries.status as keyof typeof t.courier.status] : o.status[x.status as keyof typeof o.status] ?? x.status}</span>
          </div>
          <p className="text-xs text-zinc-500">{new Date(x.created_at).toLocaleString(locale)}</p>
          <ul className="mt-2 text-sm text-zinc-600">
            {x.order_items.map((i, k) => <li key={k}>{i.title}{i.size ? ` · ${i.size}` : ""} × {i.quantity}</li>)}
          </ul>
          <p className="mt-2 font-semibold">{formatMoney(x.total, locale)}</p>
          {x.status === "pending" && x.payment_method === "uzum" && <p className="mt-1 text-xs text-zinc-500">{o.uzumHint} {x.id}</p>}
        </div>
      ))}
    </>
  );
}

export default async function OrdersPage({ searchParams }: PageProps<"/[lang]/orders">) {
  const t = await getDictionary();
  return (
    <main className="mx-auto flex w-full max-w-3xl flex-col gap-4 px-4 py-10">
      <h1 className="text-2xl font-semibold">{t.orders.title}</h1>
      <Suspense fallback={<p className="text-zinc-400">…</p>}><Orders searchParams={searchParams} /></Suspense>
    </main>
  );
}
