import "server-only";
import { hasSupabase } from "@/lib/supabase/env";
import { createClient } from "@/lib/supabase/server";
import { seedProducts } from "./seed";
import type { Product } from "./types";

// Yagona kirish nuqtasi: manba (Supabase/demo) almashsa, UI o'zgarmaydi.
export async function listProducts(): Promise<Product[]> {
  if (!hasSupabase) return seedProducts;
  const supabase = await createClient();
  const { data, error } = await supabase.from("products").select("*").order("created_at", { ascending: false });
  if (error) throw error;
  return data as Product[];
}
