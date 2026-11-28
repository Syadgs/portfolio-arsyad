"use client";

import React from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { usePortfolio } from "@/components/PortfolioProvider";

export function ScrollProgress() {
  const { reducedMotion } = usePortfolio();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  if (reducedMotion) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{
        scaleX,
        transformOrigin: "0% 50%",
        background: "var(--accent)",
      }}
      className="fixed top-0 left-0 right-0 h-[2px] z-[120] pointer-events-none"
    />
  );
}
