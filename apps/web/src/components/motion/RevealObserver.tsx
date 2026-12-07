"use client";
import { useEffect } from "react";

// Sahifadagi barcha [data-reveal] elementlarni ekranga kirganda "is-in" bilan jonlantiradi.
// MutationObserver — keyin qo'shilgan (route almashuvi, AI natijalari) elementlarni ham ushlaydi.
export function RevealObserver() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && (e.target.classList.add("is-in"), io.unobserve(e.target))),
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    );
    const scan = () => document.querySelectorAll("[data-reveal]:not(.is-in)").forEach((el) => io.observe(el));
    scan();
    const mo = new MutationObserver(scan);
    mo.observe(document.body, { childList: true, subtree: true });
    return () => { io.disconnect(); mo.disconnect(); };
  }, []);
  return null;
}
