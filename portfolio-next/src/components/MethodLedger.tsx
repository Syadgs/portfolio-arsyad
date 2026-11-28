"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useTheme } from "next-themes";
import { usePortfolio } from "@/components/PortfolioProvider";
import { METHOD_STEPS, UI_COPY } from "@/data/portfolio";

export function MethodLedger() {
  const { lang } = usePortfolio();
  const { resolvedTheme } = useTheme();
  const [activeIdx, setActiveIdx] = useState(0);
  const t = UI_COPY[lang];
  const step = METHOD_STEPS[activeIdx];
  const isLight = resolvedTheme === "light";

  const lineCol = isLight ? "rgba(255,255,255,0.14)" : "rgba(12,12,14,0.16)";
  const mutedCol = isLight ? "#a19e96" : "#52514d";
  const accentCol = isLight ? "#d4af63" : "#6d5218";
  const surfaceCol = isLight ? "rgba(255,255,255,0.05)" : "rgba(12,12,14,0.045)";
  const fgCol = isLight ? "#f3f2ee" : "#0c0c0e";
  const descCol = isLight ? "#d4d2cb" : "#2a2a2d";

  return (
    <div className="min-w-0 border-t pt-1" style={{ borderColor: lineCol }}>
      <div role="tablist" aria-label="Engineering method" className="flex flex-col">
        {METHOD_STEPS.map((item, idx) => {
          const isActive = idx === activeIdx;
          return (
            <button
              key={item.num}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveIdx(idx)}
              className="relative grid grid-cols-[34px_minmax(0,1fr)_auto] items-center gap-3 w-full py-3.5 pr-3 pl-4 text-left border-b transition-colors duration-150 active:scale-[0.985] cursor-pointer"
              style={{
                borderColor: lineCol,
                color: isActive ? fgCol : mutedCol,
                background: isActive ? surfaceCol : "transparent",
              }}
            >
              {isActive && (
                <motion.span
                  layoutId="method-active-rail"
                  transition={{ type: "spring", duration: 0.34, bounce: 0.12 }}
                  className="absolute left-0 top-0 bottom-0 w-[2px]"
                  style={{ background: accentCol }}
                />
              )}
              <span
                className="font-mono-code text-xs font-semibold tabular-nums"
                style={{ color: isActive ? accentCol : mutedCol }}
              >
                {item.num}
              </span>
              <span className="font-display text-[17px] md:text-[19px] font-semibold tracking-[-0.015em] leading-snug">
                {item.title[lang]}
              </span>
              <span
                aria-hidden="true"
                className="font-mono-code text-[13px] transition-all duration-200"
                style={{
                  opacity: isActive ? 1 : 0,
                  transform: isActive ? "translateX(0)" : "translateX(-6px)",
                  color: accentCol,
                }}
              >
                →
              </span>
            </button>
          );
        })}
      </div>

      {/* Interruptible Blur-Masked Crossfade Readout */}
      <div className="pt-4 pr-3 pl-4 pb-1 min-h-[124px]">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={`${activeIdx}-${lang}`}
            initial={{ opacity: 0, y: 4, filter: "blur(2px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -4, filter: "blur(2px)" }}
            transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
          >
            <p className="text-[14.5px] leading-relaxed mb-3.5" style={{ color: descCol }}>
              {step.desc[lang]}
            </p>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono-code text-xs font-medium" style={{ color: mutedCol }}>
                {step.tag[lang]}
              </span>
              <a
                href={step.href}
                className="font-mono-code text-xs font-semibold border-b pb-0.5 transition-opacity hover:opacity-75"
                style={{ color: accentCol, borderColor: accentCol }}
              >
                {t.methodProofLink}
              </a>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
