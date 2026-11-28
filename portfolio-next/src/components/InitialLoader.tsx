"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { usePortfolio } from "@/components/PortfolioProvider";
import { PROFILE } from "@/data/portfolio";

const SESSION_KEY = "arsyad_intro_seen_v1";

export function InitialLoader() {
  const { reducedMotion } = usePortfolio();
  const [visible, setVisible] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (reducedMotion) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    try {
      if (sessionStorage.getItem(SESSION_KEY) === "1") return;
      sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      // ignore storage errors in private browsing
    }

    setVisible(true);

    const start = performance.now();
    const duration = 950;
    let rafId = 0;
    let dismissTimer: ReturnType<typeof setTimeout> | null = null;

    const step = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      // Fast start, smooth ease-out settle toward 100
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(Math.round(eased * 100));

      if (t < 1) {
        rafId = requestAnimationFrame(step);
      } else {
        dismissTimer = setTimeout(() => setVisible(false), 180);
      }
    };

    rafId = requestAnimationFrame(step);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setVisible(false);
    };
    window.addEventListener("keydown", onKey);

    return () => {
      cancelAnimationFrame(rafId);
      if (dismissTimer) clearTimeout(dismissTimer);
      window.removeEventListener("keydown", onKey);
    };
  }, [reducedMotion]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="status"
          aria-live="polite"
          aria-label="Loading portfolio"
          onClick={() => setVisible(false)}
          initial={{ y: "0%" }}
          exit={{ y: "-100%" }}
          transition={{ duration: 0.52, ease: [0.77, 0, 0.175, 1] }}
          className="fixed inset-0 z-[900] flex flex-col justify-between p-6 sm:p-10 select-none cursor-pointer"
          style={{
            background: "#0c0c0e",
            color: "#f3f2ee",
          }}
        >
          {/* Top Bar */}
          <div className="flex items-center justify-between gap-4 font-mono-code text-xs text-[#a19e96]">
            <motion.span
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.28, ease: [0.23, 1, 0.32, 1] }}
              className="inline-flex items-center gap-2.5"
            >
              <span className="w-7 h-7 rounded-full border border-white/20 grid place-items-center font-display text-[11px] font-bold text-[#f3f2ee]">
                {PROFILE.initials}
              </span>
              <span className="tracking-wider uppercase text-[#d4d2cb]">
                {PROFILE.name}
              </span>
            </motion.span>

            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.28, delay: 0.08 }}
              className="hidden sm:inline tracking-wider uppercase"
            >
              Software &amp; Data · Semarang
            </motion.span>
          </div>

          {/* Center Editorial Title + Hairline Progress */}
          <div className="w-full max-w-4xl mx-auto space-y-5">
            <div className="overflow-hidden">
              <motion.p
                initial={{ y: "100%", opacity: 0 }}
                animate={{ y: "0%", opacity: 1 }}
                transition={{ duration: 0.42, ease: [0.23, 1, 0.32, 1] }}
                className="font-display font-semibold tracking-[-0.03em] leading-[1.06] text-[clamp(28px,5vw,58px)]"
              >
                Building{" "}
                <span style={{ color: "#d4af63" }}>web systems</span> &amp;{" "}
                <span style={{ color: "#d4af63" }}>data analytics</span>.
              </motion.p>
            </div>

            {/* Razor-thin GPU-only Progress Hairline */}
            <div className="w-full h-px bg-white/15 overflow-hidden">
              <motion.div
                style={{
                  transformOrigin: "0% 50%",
                  background: "#d4af63",
                }}
                initial={{ scaleX: 0 }}
                animate={{ scaleX: progress / 100 }}
                transition={{ duration: 0.12, ease: "linear" }}
                className="h-full w-full"
              />
            </div>
          </div>

          {/* Bottom Tabular Counter */}
          <div className="flex items-end justify-between gap-4">
            <span className="font-mono-code text-xs text-[#8b8880]">
              Portfolio · 2026
            </span>
            <span
              className="font-mono-code font-semibold tabular-nums leading-none text-[clamp(36px,6vw,72px)] tracking-[-0.04em]"
              style={{ color: "#d4af63" }}
            >
              {String(progress).padStart(2, "0")}
              <span className="text-lg sm:text-2xl text-[#8b8880] ml-1">%</span>
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
