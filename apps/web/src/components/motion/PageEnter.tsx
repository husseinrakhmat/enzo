"use client";
import { usePathname } from "next/navigation";
import { Suspense, useEffect, useRef } from "react";

// Manzil o'zgarganda: tepadagi ip tikilib tugaydi, sahifa kirish animatsiyasi qayta o'ynaydi
function Watch() {
  const path = usePathname();
  const first = useRef(true);
  useEffect(() => {
    const d = document.documentElement;
    if (!first.current) {
      // bir xil segment ichida o'tish (p/a → p/b): template qayta yaratilmaydi — animatsiyani qo'lda qaytaramiz
      const el = document.querySelector<HTMLElement>(".page-in");
      if (el) { el.classList.remove("page-in"); void el.offsetWidth; el.classList.add("page-in"); }
    }
    first.current = false;
    if (d.dataset.nav !== "go") return;
    d.dataset.nav = "done";
    const t = setTimeout(() => delete d.dataset.nav, 700);
    return () => clearTimeout(t);
  }, [path]);
  return null;
}

export function PageEnter({ children }: { children: React.ReactNode }) {
  return (
    <div className="page-in">
      <Suspense fallback={null}><Watch /></Suspense>
      {children}
    </div>
  );
}
