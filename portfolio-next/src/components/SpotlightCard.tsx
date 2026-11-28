"use client";

import React, { useRef } from "react";
import { motion, useMotionValue, useMotionTemplate } from "motion/react";
import { useTheme } from "next-themes";
import { usePortfolio } from "@/components/PortfolioProvider";

interface SpotlightCardProps {
  children: React.ReactNode;
  className?: string;
  accentColor?: string;
}

export function SpotlightCard({
  children,
  className = "",
  accentColor,
}: SpotlightCardProps) {
  const { reducedMotion } = usePortfolio();
  const { resolvedTheme } = useTheme();
  const ref = useRef<HTMLDivElement | null>(null);
  const mx = useMotionValue(-300);
  const my = useMotionValue(-300);

  const isLight = resolvedTheme === "light";
  const glow =
    accentColor ?? (isLight ? "rgba(122, 92, 28, 0.14)" : "rgba(212, 175, 99, 0.16)");

  const bg = useMotionTemplate`radial-gradient(320px circle at ${mx}px ${my}px, ${glow}, transparent 75%)`;

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || !ref.current) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const r = ref.current.getBoundingClientRect();
    mx.set(e.clientX - r.left);
    my.set(e.clientY - r.top);
  };

  const onLeave = () => {
    mx.set(-300);
    my.set(-300);
  };

  return (
    <div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className={`group relative overflow-hidden ${className}`}
    >
      {!reducedMotion && (
        <motion.div
          aria-hidden="true"
          style={{ background: bg }}
          className="pointer-events-none absolute inset-0 z-[1] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />
      )}
      <div className="relative z-[2] h-full">{children}</div>
    </div>
  );
}
