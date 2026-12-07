import { createClient as create } from "@supabase/supabase-js";
import { supabaseKey, supabaseUrl } from "./env";

// Cookie'siz client: ommaviy ma'lumot (katalog) uchun, keshlanadi.
export const createPublicClient = () => create(supabaseUrl, supabaseKey, { auth: { persistSession: false } });
