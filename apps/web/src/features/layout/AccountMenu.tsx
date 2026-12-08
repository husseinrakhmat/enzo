"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { createClient } from "@/lib/supabase/client";

export type MenuGroup = { h: string; links: [string, string][] };
type Staff = { admin: [string, string][]; courier: [string, string][] };

/** Profil belgisi bosilganda: saytning barcha sahifalari guruhlab ko'rsatiladi */
export function AccountMenu({ groups, staff, label, logout, icon }: { groups: MenuGroup[]; staff: Staff & { h: string }; label: string; logout: string; icon: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const [role, setRole] = useState<{ admin: boolean; courier: boolean } | null>(null);
  const box = useRef<HTMLDivElement>(null);
  const path = usePathname();
  const [seen, setSeen] = useState(path);
  if (seen !== path) { setSeen(path); setOpen(false); }

  useEffect(() => {
    if (!open) return;
    const off = (e: PointerEvent) => { if (!box.current?.contains(e.target as Node)) setOpen(false); };
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("pointerdown", off); document.addEventListener("keydown", esc);
    return () => { document.removeEventListener("pointerdown", off); document.removeEventListener("keydown", esc); };
  }, [open]);

  const toggle = () => {
    setOpen((o) => !o);
    if (role) return;
    const db = createClient();
    void db.auth.getClaims().then(async ({ data }) => {
      const uid = data?.claims.sub;
      if (!uid) return setRole({ admin: false, courier: false });
      const [p, c] = await Promise.all([
        db.from("profiles").select("role").eq("id", uid).maybeSingle(),
        db.from("couriers").select("id").eq("id", uid).eq("active", true).maybeSingle(),
      ]);
      setRole({ admin: p.data?.role === "admin", courier: !!c.data });
    });
  };

  const extra = [...(role?.admin ? staff.admin : []), ...(role?.courier ? staff.courier : [])];
  const all = extra.length ? [...groups, { h: staff.h, links: extra }] : groups;
  return (
    <div ref={box} className="relative">
      <button type="button" onClick={toggle} aria-expanded={open} aria-haspopup="menu" aria-label={label}
        className="group flex items-center gap-2 font-luxe text-[11px] uppercase tracking-[0.2em] transition-colors hover:text-sage">{icon}</button>
      {open && (
        <div className="am glass" role="menu">
          {all.map((g, i) => (
            <div key={g.h} className="am-col" style={{ ["--i" as string]: i }}>
              <p className="eyebrow text-ink-soft">{g.h}</p>
              <ul>
                {g.links.map(([l, href]) => (
                  <li key={href}><Link href={href} role="menuitem" className={path === href.split("?")[0] ? "is-on" : ""}>{l}</Link></li>
                ))}
              </ul>
            </div>
          ))}
          <form action="/auth/signout" method="post" className="am-out"><button type="submit">{logout}<i aria-hidden>→</i></button></form>
        </div>
      )}
    </div>
  );
}
