"use client";
import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { hasSupabase } from "@/lib/supabase/env";

// Kirganlik holati (brauzerda, real vaqtda): null — hali aniqlanmagan
export function useSignedIn(): boolean | null {
  const [signedIn, setSignedIn] = useState<boolean | null>(hasSupabase ? null : false);
  useEffect(() => {
    if (!hasSupabase) return;
    const { auth } = createClient();
    auth.getSession().then(({ data }) => setSignedIn(Boolean(data.session)));
    const { data } = auth.onAuthStateChange((_e, session) => setSignedIn(Boolean(session)));
    return () => data.subscription.unsubscribe();
  }, []);
  return signedIn;
}
