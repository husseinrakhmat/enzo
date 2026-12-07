"use client";
import { useEffect } from "react";

// Sahifa skroll qilinganda <html data-scrolled> — header shaffof-xira fonga o'tadi
export function ScrollState() {
  useEffect(() => {
    const on = () => document.documentElement.toggleAttribute("data-scrolled", window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return null;
}
