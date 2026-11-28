"use client";

import React, { useEffect, useRef, useState } from "react";
import { useTheme } from "next-themes";
import { usePortfolio } from "@/components/PortfolioProvider";

export function AmbientMatrix({ alwaysActive = false }: { alwaysActive?: boolean }) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const { reducedMotion } = usePortfolio();
  const { resolvedTheme } = useTheme();
  const [active, setActive] = useState(alwaysActive);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (alwaysActive) {
      setActive(true);
      return;
    }
    const onScroll = () => {
      const proj = document.getElementById("projects");
      if (!proj) return;
      const rect = proj.getBoundingClientRect();
      setActive(rect.top < window.innerHeight * 0.85);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [alwaysActive]);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    if (reducedMotion || !active) {
      v.pause();
      return;
    }
    if (!loaded) {
      v.src = "/videos/4990231-hd_1920_1080_30fps.mp4";
      setLoaded(true);
    }
    v.playbackRate = 0.65;
    v.play().catch(() => {});
  }, [active, reducedMotion, loaded]);

  if (reducedMotion) return null;

  const isLight = resolvedTheme === "light";

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden transition-opacity duration-500"
      style={{ opacity: active ? 1 : 0 }}
    >
      <video
        ref={videoRef}
        muted
        loop
        playsInline
        preload="none"
        className="w-full h-full object-cover"
        style={{
          opacity: isLight ? 0.12 : 0.22,
          filter: isLight
            ? "invert(1) contrast(1.15)"
            : "contrast(1.12) sepia(0.32) saturate(1.35) brightness(0.92)",
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background: isLight
            ? "linear-gradient(180deg, rgba(236,235,231,0.72), rgba(236,235,231,0.88))"
            : "linear-gradient(180deg, rgba(12,12,14,0.68), rgba(12,12,14,0.86))",
        }}
      />
    </div>
  );
}
