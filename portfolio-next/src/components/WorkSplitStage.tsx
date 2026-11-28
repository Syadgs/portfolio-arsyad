"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { usePortfolio } from "@/components/PortfolioProvider";
import { PROJECTS, UI_COPY } from "@/data/portfolio";

export function WorkSplitStage() {
  const { lang, openLightbox } = usePortfolio();
  const t = UI_COPY[lang];
  const featured = PROJECTS.filter((p) => p.featured);

  const [activeIdx, setActiveIdx] = useState(0);
  const [shotIdx, setShotIdx] = useState(0);
  const chapterRefs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    setShotIdx(0);
  }, [activeIdx]);

  useEffect(() => {
    const els = chapterRefs.current.filter(Boolean) as HTMLElement[];
    if (!els.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        const best = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (best) {
          const idx = Number(best.target.getAttribute("data-chapter-idx"));
          if (!Number.isNaN(idx)) setActiveIdx(idx);
        }
      },
      { rootMargin: "-30% 0px -45% 0px", threshold: [0.15, 0.45, 0.7] }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const activeProj = featured[activeIdx] ?? featured[0];
  const activeShot = activeProj.screenshots[shotIdx] ?? activeProj.screenshots[0];

  const openProjectGallery = (projIdx: number, startShot = 0) => {
    const p = featured[projIdx];
    if (!p?.screenshots.length) return;
    openLightbox(
      p.screenshots.map((s) => ({ src: s.src, title: s.title[lang] })),
      startShot
    );
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.02fr)_minmax(0,0.98fr)] gap-7 lg:gap-10 items-start">
      {/* Sticky Desktop Stage */}
      <div
        className="hidden lg:flex flex-col gap-3.5 sticky top-24 p-5 rounded-xl border"
        style={{ background: "var(--bg-surface)", borderColor: "var(--line)" }}
      >
        <div
          className="flex items-center justify-between gap-3 pb-3 border-b"
          style={{ borderColor: "var(--line)" }}
        >
          <div className="min-w-0 overflow-hidden">
            <div className="flex items-center gap-1 font-mono-code text-xs font-semibold tabular-nums" style={{ color: "var(--accent)" }}>
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={activeIdx}
                  initial={{ opacity: 0, y: 8, filter: "blur(2px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0, y: -8, filter: "blur(2px)" }}
                  transition={{ duration: 0.18, ease: [0.23, 1, 0.32, 1] }}
                  className="inline-block"
                >
                  {String(activeIdx + 1).padStart(2, "0")}
                </motion.span>
              </AnimatePresence>
              <span>/ {String(featured.length).padStart(2, "0")}</span>
            </div>
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={`${activeProj.slug}-${lang}`}
                initial={{ opacity: 0, y: 6, filter: "blur(2px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -6, filter: "blur(2px)" }}
                transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
                className="font-display text-lg font-semibold block truncate"
              >
                {activeProj.title[lang]}
              </motion.span>
            </AnimatePresence>
          </div>
          <div className="flex items-center gap-2" role="tablist" aria-label="Featured projects">
            {featured.map((p, i) => {
              const on = i === activeIdx;
              return (
                <button
                  key={p.slug}
                  type="button"
                  role="tab"
                  aria-selected={on}
                  aria-label={p.title[lang]}
                  onClick={() => {
                    setActiveIdx(i);
                    chapterRefs.current[i]?.scrollIntoView({ behavior: "smooth", block: "center" });
                  }}
                  className="h-2.5 rounded-full transition-all duration-200 cursor-pointer"
                  style={{
                    width: on ? "24px" : "10px",
                    background: on ? "var(--accent)" : "var(--line-strong)",
                  }}
                />
              );
            })}
          </div>
        </div>

        {/* Preview Image */}
        {activeShot && (
          <button
            type="button"
            onClick={() => openProjectGallery(activeIdx, shotIdx)}
            className="group relative block w-full p-2.5 rounded-lg border overflow-hidden text-left cursor-pointer"
            style={{ background: "var(--bg-inset)", borderColor: "var(--line)" }}
            aria-label={activeShot.title[lang]}
          >
            <div className="relative aspect-video w-full rounded overflow-hidden">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={activeShot.src}
                  initial={{ opacity: 0, filter: "blur(2px)" }}
                  animate={{ opacity: 1, filter: "blur(0px)" }}
                  exit={{ opacity: 0, filter: "blur(2px)" }}
                  transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
                  className="relative w-full h-full"
                >
                  <Image
                    src={activeShot.src}
                    alt={activeShot.title[lang]}
                    fill
                    sizes="(min-width: 1024px) 45vw, 100vw"
                    className={
                      activeShot.fit === "contain"
                        ? "object-contain bg-white transition-transform duration-500 group-hover:scale-[1.02]"
                        : "object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                    }
                  />
                </motion.div>
              </AnimatePresence>
            </div>
            <span
              className="absolute right-4 bottom-4 px-2.5 py-1 rounded-full border font-mono-code text-xs font-semibold opacity-0 translate-y-1 transition-all duration-200 group-hover:opacity-100 group-hover:translate-y-0"
              style={{
                background: "var(--bg-surface)",
                borderColor: "var(--line-strong)",
                color: "var(--fg)",
              }}
            >
              {t.previewZoomHint}
            </span>
          </button>
        )}

        {/* Shot Tabs with Motion layoutId */}
        <div className="flex flex-wrap gap-1.5">
          {activeProj.screenshots.map((s, sIdx) => {
            const on = sIdx === shotIdx;
            return (
              <button
                key={s.src}
                type="button"
                onClick={() => setShotIdx(sIdx)}
                className="relative px-3 py-1.5 rounded-full border font-mono-code text-xs font-semibold transition-colors cursor-pointer"
                style={{
                  borderColor: on ? "var(--fg)" : "var(--line-strong)",
                  color: on ? "var(--bg)" : "var(--fg-soft)",
                  background: "var(--bg-inset)",
                }}
              >
                {on && (
                  <motion.span
                    layoutId="stage-shot-pill"
                    transition={{ type: "spring", duration: 0.3, bounce: 0.1 }}
                    className="absolute inset-0 rounded-full"
                    style={{ background: "var(--fg)" }}
                  />
                )}
                <span className="relative z-10">{s.tab[lang]}</span>
              </button>
            );
          })}
        </div>

        {/* Highlights */}
        <ul className="space-y-1.5 text-[13px]" style={{ color: "var(--muted)" }}>
          {activeProj.features.map((f, i) => (
            <li key={i} className="pl-3.5 relative">
              <span className="absolute left-0" style={{ color: "var(--accent)" }}>•</span>
              {f[lang]}
            </li>
          ))}
        </ul>
      </div>

      {/* Scrollable Right Project Chapters */}
      <div className="flex flex-col gap-6">
        {featured.map((proj, idx) => {
          const isCurrent = idx === activeIdx;
          return (
            <article
              key={proj.slug}
              ref={(el) => {
                chapterRefs.current[idx] = el;
              }}
              data-chapter-idx={idx}
              onMouseEnter={() => setActiveIdx(idx)}
              className="rounded-xl border overflow-hidden transition-colors duration-200"
              style={{
                background: "var(--bg-surface)",
                borderColor: isCurrent ? "var(--accent)" : "var(--line)",
              }}
            >
              <div
                className="flex flex-wrap items-center justify-between gap-2 px-5 py-3 border-b"
                style={{ background: "var(--bg-inset)", borderColor: "var(--line)" }}
              >
                <span
                  className="font-mono-code text-xs font-semibold tabular-nums"
                  style={{ color: "var(--muted)" }}
                >
                  {proj.index} / 03
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {proj.badges.map((b, bi) => (
                    <span
                      key={bi}
                      className="px-2.5 py-0.5 rounded-full border font-mono-code text-[11.5px] font-semibold"
                      style={{
                        background: "var(--bg-surface)",
                        borderColor: "var(--line-strong)",
                        color: "var(--fg-soft)",
                      }}
                    >
                      {b[lang]}
                    </span>
                  ))}
                </div>
              </div>

              <div className="p-5 sm:p-6 space-y-4">
                <div>
                  <h3 className="font-display text-2xl font-semibold tracking-tight">
                    {proj.title[lang]}
                  </h3>
                  <p className="text-sm font-medium mt-1" style={{ color: "var(--fg-soft)" }}>
                    {proj.sub[lang]}
                  </p>
                </div>

                <p className="text-[14.5px] leading-relaxed" style={{ color: "var(--muted)" }}>
                  {proj.summary[lang]}
                </p>

                <dl className="grid gap-2.5 text-[13.5px]">
                  <div className="grid grid-cols-1 sm:grid-cols-[100px_1fr] gap-1 sm:gap-3">
                    <dt className="font-mono-code text-xs" style={{ color: "var(--muted)" }}>
                      {proj.contextLabel[lang]}
                    </dt>
                    <dd style={{ color: "var(--fg-soft)" }}>{proj.contextDesc[lang]}</dd>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-[100px_1fr] gap-1 sm:gap-3">
                    <dt className="font-mono-code text-xs" style={{ color: "var(--muted)" }}>
                      {proj.secondLabel[lang]}
                    </dt>
                    <dd style={{ color: "var(--fg-soft)" }}>{proj.secondDesc[lang]}</dd>
                  </div>
                </dl>

                {/* Mobile Inline Preview */}
                {proj.screenshots[0] && (
                  <button
                    type="button"
                    onClick={() => openProjectGallery(idx, 0)}
                    className="lg:hidden relative block w-full aspect-video rounded-lg border overflow-hidden cursor-pointer"
                    style={{ borderColor: "var(--line)", background: "var(--bg-inset)" }}
                  >
                    <Image
                      src={proj.screenshots[0].src}
                      alt={proj.screenshots[0].title[lang]}
                      fill
                      sizes="100vw"
                      className="object-cover object-top"
                    />
                  </button>
                )}

                <div className="flex flex-wrap gap-1.5">
                  {proj.stack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-0.5 rounded-full border font-mono-code text-xs"
                      style={{
                        borderColor: "var(--line)",
                        background: "var(--bg-inset)",
                        color: "var(--fg-soft)",
                      }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div
                  className="pt-3.5 border-t flex flex-wrap items-center justify-between gap-3"
                  style={{ borderColor: "var(--line)" }}
                >
                  <Link
                    href={`/work/${proj.slug}`}
                    className="font-mono-code text-xs font-semibold transition-colors hover:opacity-80"
                    style={{ color: "var(--accent)" }}
                  >
                    {t.readCaseStudy}
                  </Link>
                  {proj.externalLink && (
                    <a
                      href={proj.externalLink.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-mono-code text-xs font-semibold transition-colors hover:opacity-80"
                      style={{ color: "var(--fg)" }}
                    >
                      <span>{proj.externalLink.label[lang]}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
