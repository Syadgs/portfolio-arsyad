"use client";

import React, { useEffect, useState, useCallback } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronLeft, ChevronRight, Download, X } from "lucide-react";
import { usePortfolio } from "@/components/PortfolioProvider";

const slideVariants = {
  enter: (d: number) => ({
    opacity: 0,
    x: d > 0 ? 18 : d < 0 ? -18 : 0,
    filter: "blur(2px)",
  }),
  center: {
    opacity: 1,
    x: 0,
    filter: "blur(0px)",
  },
  exit: (d: number) => ({
    opacity: 0,
    x: d > 0 ? -18 : d < 0 ? 18 : 0,
    filter: "blur(2px)",
  }),
};

export function GalleryLightbox() {
  const { lightbox, closeLightbox } = usePortfolio();
  const [idx, setIdx] = useState(0);
  const [dir, setDir] = useState(0);

  useEffect(() => {
    if (lightbox) {
      setIdx(lightbox.index);
      setDir(0);
    }
  }, [lightbox]);

  const count = lightbox?.items.length ?? 0;

  const step = useCallback(
    (delta: number) => {
      if (count <= 1) return;
      setDir(delta);
      setIdx((prev) => (prev + delta + count) % count);
    },
    [count]
  );

  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      else if (e.key === "ArrowRight") step(1);
      else if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightbox, closeLightbox, step]);

  const current = lightbox?.items[idx];

  return (
    <AnimatePresence>
      {lightbox && current && (
        <div
          className="fixed inset-0 z-[560] grid place-items-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={current.title}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={closeLightbox}
            className="absolute inset-0 bg-black/88"
          />
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.24, ease: [0.23, 1, 0.32, 1] }}
            className="relative w-full max-w-[980px] max-h-[92vh] flex flex-col rounded-xl border overflow-hidden"
            style={{ background: "var(--bg-surface)", borderColor: "var(--line-strong)" }}
          >
            <div
              className="flex items-center justify-between gap-3 px-4 py-3 border-b"
              style={{ background: "var(--bg-inset)", borderColor: "var(--line)" }}
            >
              <h3 className="font-display text-sm sm:text-base font-semibold truncate flex-1 min-w-0">
                {current.title}
              </h3>

              <div className="flex items-center gap-2 shrink-0">
                {count > 1 && (
                  <>
                    <span
                      className="font-mono-code text-xs font-semibold tabular-nums px-2.5 py-1 rounded-full border"
                      style={{
                        borderColor: "var(--line)",
                        background: "var(--bg-surface)",
                        color: "var(--muted)",
                      }}
                    >
                      {String(idx + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
                    </span>
                    <button
                      type="button"
                      onClick={() => step(-1)}
                      aria-label="Previous image"
                      className="w-9 h-9 rounded-full border grid place-items-center transition-transform active:scale-95 cursor-pointer"
                      style={{ borderColor: "var(--line-strong)", background: "var(--bg-surface)" }}
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => step(1)}
                      aria-label="Next image"
                      className="w-9 h-9 rounded-full border grid place-items-center transition-transform active:scale-95 cursor-pointer"
                      style={{ borderColor: "var(--line-strong)", background: "var(--bg-surface)" }}
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </>
                )}
                <a
                  href={current.src}
                  download
                  aria-label="Download image"
                  className="w-9 h-9 rounded-full border grid place-items-center transition-transform active:scale-95"
                  style={{ borderColor: "var(--line-strong)", background: "var(--bg-surface)" }}
                >
                  <Download className="w-4 h-4" />
                </a>
                <button
                  type="button"
                  onClick={closeLightbox}
                  aria-label="Close lightbox"
                  className="w-9 h-9 rounded-full border grid place-items-center transition-transform active:scale-95 cursor-pointer"
                  style={{ borderColor: "var(--line-strong)", color: "var(--muted)" }}
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div
              className="p-4 sm:p-5 grid place-items-center overflow-auto flex-1 min-h-[300px]"
              style={{ background: "var(--bg-inset)" }}
            >
              <AnimatePresence mode="wait" custom={dir} initial={false}>
                <motion.img
                  key={current.src}
                  src={current.src}
                  alt={current.title}
                  custom={dir}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
                  className="max-w-full max-h-[75vh] rounded-md border object-contain"
                  style={{ borderColor: "var(--line-strong)" }}
                />
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
