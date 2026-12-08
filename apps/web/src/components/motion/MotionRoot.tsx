"use client";
import Lenis from "lenis";
import { useEffect } from "react";

/*
  Butun sayt harakati bitta joyda (server komponentlar faqat data-atribut qo'yadi):
  - Lenis — inertsiyali silliq skroll; --scroll (px) CSS o'zgaruvchisi parallaks uchun
  - [data-reveal] — ekranga kirganda .is-in (keyin qo'shilganlar ham — MutationObserver)
  - [data-magnetic] — kursorga tortiluvchi tugmalar
  - [data-tilt] — kursor bo'yicha 3D egilish + yorug'lik dog'i (--mx/--my)
  - tugmalar bosilganda "prujinali" bosilish; kartalarda kursor ortidan yuruvchi yorug'lik (--gx/--gy)
  - ichki havola bosilganda tepada "ip" tikilib boradi (html[data-nav])
*/
const PRESS = "button, a.shop-btn, a.pdp-add, .co-pay, .shop-chip, [role=button]";
const GLOW = ".pdp-add, .co-pay, .ord-card, .os-card, .os-journey, .bag-sum, .co-sec, .co-receipt, .bag-line-in";
export function MotionRoot() {
  useEffect(() => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const root = document.documentElement;

    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && (e.target.classList.add("is-in"), io.unobserve(e.target))),
      { rootMargin: "0px 0px -10% 0px", threshold: 0.1 },
    );
    const scan = () => document.querySelectorAll("[data-reveal]:not(.is-in)").forEach((el) => io.observe(el));
    scan();
    const mo = new MutationObserver(scan);
    mo.observe(document.body, { childList: true, subtree: true });

    let lenis: Lenis | undefined;
    const setScroll = (y: number) => root.style.setProperty("--scroll", String(Math.round(y)));
    if (!reduce) {
      lenis = new Lenis({ autoRaf: true, lerp: 0.09, wheelMultiplier: 0.9 });
      (window as unknown as { __lenis?: Lenis }).__lenis = lenis;
      lenis.on("scroll", (l: Lenis) => setScroll(l.scroll));
    } else addEventListener("scroll", () => setScroll(scrollY), { passive: true });

    const fine = matchMedia("(pointer: fine)").matches;
    const move = (e: PointerEvent) => {
      if (!fine || reduce) return;
      const t = e.target as Element;
      const glow = t.closest<HTMLElement>(GLOW);
      if (glow) {
        const r = glow.getBoundingClientRect();
        glow.style.setProperty("--gx", `${e.clientX - r.left}px`);
        glow.style.setProperty("--gy", `${e.clientY - r.top}px`);
      }
      const mag = t.closest<HTMLElement>("[data-magnetic]");
      if (mag) {
        const r = mag.getBoundingClientRect();
        mag.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.3}px, ${(e.clientY - r.top - r.height / 2) * 0.4}px)`;
      }
      const tilt = t.closest<HTMLElement>("[data-tilt]");
      if (tilt) {
        const r = tilt.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        tilt.style.transform = `perspective(900px) rotateX(${(0.5 - y) * 10}deg) rotateY(${(x - 0.5) * 12}deg) translateY(-6px)`;
        tilt.style.setProperty("--mx", `${x * 100}%`);
        tilt.style.setProperty("--my", `${y * 100}%`);
      }
    };
    const leave = (e: PointerEvent) => {
      const el = e.target as HTMLElement;
      if (el.matches?.("[data-magnetic], [data-tilt]") && !el.contains(e.relatedTarget as Node)) el.style.transform = "";
    };
    document.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerout", leave, true);

    // bosilish: joriy scale ustidan qisqa prujina (transform'ga tegmaydi)
    const press = (e: PointerEvent) => {
      if (reduce) return;
      const el = (e.target as Element).closest<HTMLElement>(PRESS);
      if (!el || (el as HTMLButtonElement).disabled) return;
      const cs = getComputedStyle(el).scale;
      const b = cs === "none" ? 1 : parseFloat(cs) || 1;
      el.animate({ scale: [`${b}`, `${b * 0.94}`, `${b * 1.015}`, `${b}`] }, { duration: 520, easing: "cubic-bezier(0.3, 0.7, 0.3, 1)" });
    };
    document.addEventListener("pointerdown", press, { passive: true });

    // sahifa o'tishi boshlanganda tepada ip tikiladi; PageEnter tugatadi
    let navT: ReturnType<typeof setTimeout> | undefined;
    const click = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element).closest<HTMLAnchorElement>("a[href]");
      if (!a || a.target === "_blank" || a.hasAttribute("download")) return;
      const u = new URL(a.href, location.href);
      if (u.origin !== location.origin || u.pathname === location.pathname) return;
      root.dataset.nav = "go";
      clearTimeout(navT); navT = setTimeout(() => delete root.dataset.nav, 12000);
    };
    document.addEventListener("click", click);

    return () => {
      io.disconnect(); mo.disconnect(); lenis?.destroy();
      document.removeEventListener("pointermove", move);
      document.removeEventListener("pointerout", leave, true);
      document.removeEventListener("pointerdown", press);
      document.removeEventListener("click", click);
      clearTimeout(navT);
    };
  }, []);
  return <div className="nav-thread" aria-hidden><span /><i /></div>;
}
