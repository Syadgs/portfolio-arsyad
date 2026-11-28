"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useSpring } from "motion/react";
import { usePortfolio } from "@/components/PortfolioProvider";
import { EXPERIENCE } from "@/data/portfolio";

export function ExperienceTimeline() {
  const { lang, openLightbox, reducedMotion } = usePortfolio();
  const listRef = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ["start 75%", "end 65%"],
  });

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <div ref={listRef} className="relative space-y-8 pl-6 lg:pl-0">
      {/* Vertical Architectural Progress Spine */}
      <div
        aria-hidden="true"
        className="absolute left-2 lg:left-[212px] top-2 bottom-2 w-px"
        style={{ background: "var(--line)" }}
      >
        {!reducedMotion && (
          <motion.div
            style={{
              scaleY,
              transformOrigin: "50% 0%",
              background: "var(--accent)",
            }}
            className="w-full h-full"
          />
        )}
      </div>

      {EXPERIENCE.map((exp, idx) => (
        <article
          key={exp.id}
          className="relative grid grid-cols-1 lg:grid-cols-[200px_minmax(0,1fr)] gap-4 lg:gap-10"
        >
          {/* Milestone Dot */}
          <span
            aria-hidden="true"
            className="absolute -left-[20px] lg:left-[208px] top-2 w-[9px] h-[9px] rounded-full border-2"
            style={{
              background: idx === 0 ? "var(--accent)" : "var(--bg)",
              borderColor: idx === 0 ? "var(--accent)" : "var(--line-strong)",
            }}
          />

          <div className="font-mono-code text-xs space-y-1 pt-1">
            <div className="font-semibold tabular-nums" style={{ color: "var(--fg)" }}>
              {exp.date[lang]}
            </div>
            <div style={{ color: "var(--muted)" }}>{exp.location[lang]}</div>
          </div>

          <div
            className="min-w-0 rounded-xl border overflow-hidden"
            style={{ background: "var(--bg-surface)", borderColor: "var(--line)" }}
          >
            <div className="p-5 sm:p-6 space-y-3.5">
              <div>
                <h3 className="font-display text-lg sm:text-xl font-semibold">
                  {exp.role[lang]}
                </h3>
                <p className="text-sm mt-0.5" style={{ color: "var(--fg-soft)" }}>
                  {exp.org[lang]} ·{" "}
                  <span className="font-mono-code text-xs" style={{ color: "var(--accent)" }}>
                    {exp.type[lang]}
                  </span>
                </p>
              </div>
              <ul className="space-y-1.5 text-sm" style={{ color: "var(--muted)" }}>
                {exp.points[lang].map((pt, i) => (
                  <li key={i} className="pl-3.5 relative">
                    <span className="absolute left-0" style={{ color: "var(--fg-soft)" }}>
                      •
                    </span>
                    {pt}
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {exp.chips.map((c) => (
                  <span
                    key={c}
                    className="px-2.5 py-0.5 rounded-full border font-mono-code text-xs whitespace-nowrap"
                    style={{ borderColor: "var(--line)", color: "var(--fg-soft)" }}
                  >
                    {c}
                  </span>
                ))}
              </div>
            </div>

            {/* Field Photography Strip */}
            <div
              className={`grid gap-1.5 p-2 border-t ${
                exp.gridLayout === "quad"
                  ? "grid-cols-2 sm:grid-cols-4"
                  : "grid-cols-1 sm:grid-cols-3"
              }`}
              style={{ borderColor: "var(--line)", background: "var(--bg-inset)" }}
            >
              {exp.photos.map((photo, pIdx) => (
                <button
                  key={photo.src}
                  type="button"
                  onClick={() =>
                    openLightbox(
                      exp.photos.map((ph) => ({ src: ph.src, title: ph.caption })),
                      pIdx
                    )
                  }
                  className="exp-photo-wrap relative h-44 rounded-md overflow-hidden cursor-pointer active:scale-[0.985] transition-transform"
                  aria-label={photo.caption}
                >
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(min-width: 1024px) 25vw, 50vw"
                    className="exp-photo object-cover"
                  />
                </button>
              ))}
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
