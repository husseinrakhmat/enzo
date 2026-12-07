"use client";
import { useEffect, useRef } from "react";

// Video to'xtovsiz aylanadi: brauzer pauza qilsa (fon tab, quvvat tejash, iOS) — qayta ishga tushiriladi
export function HeroVideo({ className, style }: { className?: string; style?: React.CSSProperties }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current!;
    // Sekinroq, kinematografik temp
    const rate = () => { v.defaultPlaybackRate = 0.6; v.playbackRate = 0.6; };
    const play = () => { rate(); if (document.visibilityState === "visible" && v.paused) v.play().catch(() => {}); };
    play();
    v.addEventListener("loadedmetadata", rate);
    v.addEventListener("playing", rate);
    v.addEventListener("pause", play);
    document.addEventListener("visibilitychange", play);
    addEventListener("pointerdown", play, { once: true });
    addEventListener("touchstart", play, { once: true, passive: true });
    return () => { v.removeEventListener("pause", play); v.removeEventListener("loadedmetadata", rate); v.removeEventListener("playing", rate); document.removeEventListener("visibilitychange", play); };
  }, []);
  return (
    <video ref={ref} className={className} style={style} src="/hero/hero.mp4" poster="/hero/hero-poster.jpg"
      autoPlay muted loop playsInline preload="auto" disablePictureInPicture disableRemotePlayback aria-hidden />
  );
}
