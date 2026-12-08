"use client";
import { useSyncExternalStore } from "react";

// Sevimlilar brauzerda saqlanadi
const KEY = "enzo:wish:v1";
const subs = new Set<() => void>();
let cache: string[] | null = null;
const EMPTY: string[] = [];
const read = () => { if (cache) return cache; try { cache = JSON.parse(localStorage.getItem(KEY) ?? "[]"); } catch { cache = []; } return cache!; };

export const wish = {
  toggle(slug: string) {
    const cur = read();
    cache = cur.includes(slug) ? cur.filter((s) => s !== slug) : [...cur, slug];
    localStorage.setItem(KEY, JSON.stringify(cache));
    subs.forEach((f) => f());
  },
};
export const useWish = () => useSyncExternalStore((cb) => { subs.add(cb); return () => subs.delete(cb); }, read, () => EMPTY);

// Surat savat (yoki boshqa) belgisiga "uchib" boradi
export const flyToCart = (from: Element | null) => flyTo(from, 'header a[href$="/cart"]');
export function flyTo(from: Element | null, target: string) {
  const to = document.querySelector(target);
  if (!from || !to || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const a = from.getBoundingClientRect(), b = to.getBoundingClientRect();
  const ghost = (from.cloneNode(true) as HTMLElement);
  Object.assign(ghost.style, { position: "fixed", left: `${a.left}px`, top: `${a.top}px`, width: `${a.width}px`, height: `${a.height}px`, margin: "0", zIndex: "999", pointerEvents: "none", objectFit: "contain" });
  document.body.appendChild(ghost);
  const dx = b.left + b.width / 2 - (a.left + a.width / 2), dy = b.top + b.height / 2 - (a.top + a.height / 2);
  ghost.animate([
    { transform: "translate(0,0) scale(1) rotate(0deg)", opacity: 1 },
    { transform: `translate(${dx * 0.45}px,${dy * 0.45 - 80}px) scale(.55) rotate(-8deg)`, opacity: 1, offset: 0.5 },
    { transform: `translate(${dx}px,${dy}px) scale(.08) rotate(10deg)`, opacity: 0.3 },
  ], { duration: 850, easing: "cubic-bezier(.5,0,.2,1)" }).onfinish = () => {
    ghost.remove();
    to.animate([{ scale: 1 }, { scale: 1.35 }, { scale: 1 }], { duration: 450, easing: "cubic-bezier(.34,1.56,.64,1)" });
  };
}
