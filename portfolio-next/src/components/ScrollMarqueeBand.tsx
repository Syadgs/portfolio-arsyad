"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { usePortfolio } from "@/components/PortfolioProvider";

const ROW_TOP = [
  "FULL-STACK SYSTEMS",
  "DATA ANALYTICS",
  "IOT BIOMONITORING",
  "CIVIC SOFTWARE",
  "POSTGRESQL & SQL",
  "ICOMB 2026 MALAYSIA",
];

const ROW_BOTTOM = [
  "NEXT.JS & TYPESCRIPT",
  "LARAVEL & REACT",
  "WSM & SAW DSS",
  "ARCGIS SPATIAL",
  "CUM LAUDE · GPA 3.55",
  "SEMARANG · INDONESIA",
];

export function ScrollMarqueeBand() {
  const { reducedMotion } = usePortfolio();
  const ref = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const xLeft = useTransform(scrollYProgress, [0, 1], ["0%", "-14%"]);
  const xRight = useTransform(scrollYProgress, [0, 1], ["-12%", "2%"]);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="relative z-10 overflow-hidden border-y py-6 space-y-2.5 select-none"
      style={{ background: "var(--bg-surface)", borderColor: "var(--line)" }}
    >
      <motion.div
        style={{ x: reducedMotion ? "0%" : xLeft }}
        className="flex items-center gap-6 whitespace-nowrap will-change-transform"
      >
        {[...ROW_TOP, ...ROW_TOP].map((item, i) => (
          <React.Fragment key={`t-${i}`}>
            <span
              className="font-display font-semibold tracking-[-0.025em] text-[clamp(22px,3vw,40px)] leading-none"
              style={{ color: i % 2 === 0 ? "var(--fg)" : "var(--muted)" }}
            >
              {item}
            </span>
            <span className="text-sm" style={{ color: "var(--accent)" }}>
              ◆
            </span>
          </React.Fragment>
        ))}
      </motion.div>

      <motion.div
        style={{ x: reducedMotion ? "0%" : xRight }}
        className="flex items-center gap-6 whitespace-nowrap will-change-transform"
      >
        {[...ROW_BOTTOM, ...ROW_BOTTOM].map((item, i) => (
          <React.Fragment key={`b-${i}`}>
            <span
              className="font-mono-code font-medium tracking-wider text-xs sm:text-sm"
              style={{ color: "var(--fg-soft)" }}
            >
              {item}
            </span>
            <span className="text-[10px]" style={{ color: "var(--faint)" }}>
              /
            </span>
          </React.Fragment>
        ))}
      </motion.div>
    </div>
  );
}
