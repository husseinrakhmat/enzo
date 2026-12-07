import { createBrowserClient } from "@supabase/ssr";
import { supabaseKey, supabaseUrl } from "./env";

// Brauzer uchun (Realtime obunalar shu orqali).
export const createClient = () => createBrowserClient(supabaseUrl, supabaseKey);
