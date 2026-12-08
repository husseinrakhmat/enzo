"use client";
import { useEffect } from "react";
import { createClient } from "@/lib/supabase/client";
import { hasSupabase } from "@/lib/supabase/env";

// "Meni eslab qol" o'chiq bo'lsa: brauzer yopilganda o'chadigan cookie qo'yamiz.
// Keyingi ochilishda u yo'q bo'lsa — sessiya yopiladi (cookie barcha tablarga umumiy, shuning uchun yangi tab chiqarib yubormaydi).
const KEY = "enzo-norem";
const ALIVE = "enzo_alive=1";

export function setRemember(on: boolean) {
  try {
    if (on) localStorage.removeItem(KEY);
    else { localStorage.setItem(KEY, "1"); document.cookie = `${ALIVE}; path=/; SameSite=Lax`; }
  } catch {}
}

export function RememberGuard() {
  useEffect(() => {
    if (!hasSupabase) return;
    try {
      if (localStorage.getItem(KEY) !== "1" || document.cookie.includes(ALIVE)) return;
      localStorage.removeItem(KEY);
      const { auth } = createClient();
      void auth.getSession().then(({ data }) => data.session && auth.signOut().then(() => location.reload()));
    } catch {}
  }, []);
  return null;
}
