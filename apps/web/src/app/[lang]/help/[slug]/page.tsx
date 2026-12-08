import { notFound } from "next/navigation";
import { Suspense } from "react";
import { InfoPage } from "@/features/info/InfoPage";

async function Help({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (slug !== "delivery" && slug !== "returns") notFound();
  return <InfoPage slug={slug} />;
}

export default function Page({ params }: PageProps<"/[lang]/help/[slug]">) {
  return <Suspense fallback={<div className="min-h-svh" />}><Help params={params} /></Suspense>;
}
