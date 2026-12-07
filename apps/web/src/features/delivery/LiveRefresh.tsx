"use client";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { createClient } from "@/lib/supabase/client";

/** Jadval o'zgarsa (RLS bo'yicha faqat o'ziga tegishli) sahifani yangilaydi */
export function LiveRefresh({ tables, filter }: { tables: string[]; filter?: string }) {
  const router = useRouter();
  useEffect(() => {
    const supabase = createClient();
    const ch = supabase.channel(`live:${tables.join(",")}:${filter ?? ""}`);
    for (const table of tables) {
      ch.on("postgres_changes", { event: "*", schema: "public", table, ...(filter ? { filter } : {}) }, () => router.refresh());
    }
    ch.subscribe();
    return () => { supabase.removeChannel(ch); };
  }, [router, tables, filter]);
  return null;
}
