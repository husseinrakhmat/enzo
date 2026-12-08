import { Suspense } from "react";
import { InfoPage } from "@/features/info/InfoPage";

export default function Page() {
  return <Suspense fallback={<div className="min-h-svh" />}><InfoPage slug="privacy" /></Suspense>;
}
