"use client";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

// Har bir yangi manzilda: parda ko'tariladi, kontent "matodek" tushib keladi; tepadagi ip tikilib tugaydi
export function PageEnter({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  useEffect(() => {
    const d = document.documentElement;
    if (d.dataset.nav !== "go") return;
    d.dataset.nav = "done";
    const t = setTimeout(() => delete d.dataset.nav, 700);
    return () => clearTimeout(t);
  }, [path]);
  return <div key={path} className="page-in">{children}</div>;
}
