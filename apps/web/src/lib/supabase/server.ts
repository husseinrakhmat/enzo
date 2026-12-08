import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { connection } from "next/server";
import { supabaseKey, supabaseUrl } from "./env";

export async function createClient() {
  // So'rov vaqtida ishlaydi: supabase ichida Date.now() (token muddati) prerenderda chaqirilmasin
  await connection();
  const store = await cookies();
  return createServerClient(supabaseUrl, supabaseKey, {
    cookies: {
      getAll: () => store.getAll(),
      setAll: (list) => {
        try {
          list.forEach(({ name, value, options }) => store.set(name, value, options));
        } catch {
          // Server Component ichida cookie yozib bo'lmaydi — e'tiborsiz.
        }
      },
    },
  });
}
