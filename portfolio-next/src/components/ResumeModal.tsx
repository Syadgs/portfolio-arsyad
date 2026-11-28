"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Drawer } from "vaul";
import { X, Download, ExternalLink } from "lucide-react";
import { usePortfolio } from "@/components/PortfolioProvider";
import { PROFILE, EDUCATION, EXPERIENCE, PROJECTS, UI_COPY } from "@/data/portfolio";

export function ResumeModal() {
  const { lang, resumeOpen, setResumeOpen } = usePortfolio();
  const [tab, setTab] = useState<"pdf" | "summary">("pdf");
  const [isMobile, setIsMobile] = useState(false);
  const t = UI_COPY[lang];

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const sync = () => setIsMobile(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (!resumeOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setResumeOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [resumeOpen, setResumeOpen]);

  const content = (
    <div className="flex flex-col h-full max-h-[88dvh] overflow-hidden">
      <div
        className="flex flex-wrap items-center justify-between gap-2.5 px-4 py-3 border-b"
        style={{ background: "var(--bg-inset)", borderColor: "var(--line)" }}
      >
        <div
          className="inline-flex p-0.5 rounded-full border"
          style={{ background: "var(--bg-surface)", borderColor: "var(--line-strong)" }}
          role="tablist"
        >
          {(["pdf", "summary"] as const).map((key) => {
            const active = tab === key;
            return (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setTab(key)}
                className="relative px-3.5 py-1.5 rounded-full text-xs font-semibold cursor-pointer"
                style={{ color: active ? "var(--bg)" : "var(--muted)" }}
              >
                {active && (
                  <motion.span
                    layoutId="resume-tab-pill"
                    transition={{ type: "spring", duration: 0.3, bounce: 0.1 }}
                    className="absolute inset-0 rounded-full"
                    style={{ background: "var(--fg)" }}
                  />
                )}
                <span className="relative z-10">
                  {key === "pdf" ? t.resumeTabPdf : t.resumeTabSummary}
                </span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <a
            href={PROFILE.cvPath}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 h-9 px-3 rounded-full border text-xs font-semibold"
            style={{ borderColor: "var(--line-strong)", background: "var(--bg-surface)" }}
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">{t.resumeOpenTab}</span>
          </a>
          <a
            href={PROFILE.cvPath}
            download="CV-Arsyad-Grant-Saputro.pdf"
            className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-full text-xs font-semibold"
            style={{ background: "var(--accent)", color: "var(--accent-text)" }}
          >
            <Download className="w-3.5 h-3.5" />
            <span>{t.resumeDownload}</span>
          </a>
          <button
            type="button"
            onClick={() => setResumeOpen(false)}
            aria-label="Close CV modal"
            className="w-9 h-9 rounded-full border grid place-items-center transition-transform active:scale-95 cursor-pointer"
            style={{ borderColor: "var(--line-strong)", color: "var(--muted)" }}
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {tab === "pdf" ? (
        <iframe
          src={PROFILE.cvPath}
          title="CV Arsyad Grant Saputro PDF"
          className="w-full h-[76vh] border-0"
          style={{ background: "var(--bg-inset)" }}
        />
      ) : (
        <div className="p-6 overflow-y-auto space-y-5">
          <div className="pb-4 border-b" style={{ borderColor: "var(--line)" }}>
            <h3 className="font-display text-2xl font-semibold">{PROFILE.name}</h3>
            <p className="font-mono-code text-xs mt-1" style={{ color: "var(--fg-soft)" }}>
              {t.resumeSubtitle}
            </p>
            <p className="font-mono-code text-xs mt-2" style={{ color: "var(--muted)" }}>
              {PROFILE.email} · {PROFILE.phone} · {PROFILE.location}
            </p>
          </div>

          <section>
            <h4 className="font-mono-code text-xs uppercase tracking-wider mb-2" style={{ color: "var(--muted)" }}>
              {t.resumeSummaryHead}
            </h4>
            <p className="text-sm leading-relaxed" style={{ color: "var(--fg-soft)" }}>
              {t.resumeSummaryText}
            </p>
          </section>

          <section className="pt-4 border-t" style={{ borderColor: "var(--line)" }}>
            <h4 className="font-mono-code text-xs uppercase tracking-wider mb-2" style={{ color: "var(--muted)" }}>
              {t.secEducation}
            </h4>
            <p className="text-sm font-semibold">{EDUCATION.degree[lang]} — {EDUCATION.school[lang]}</p>
            <p className="text-xs font-mono-code mt-0.5" style={{ color: "var(--muted)" }}>
              {EDUCATION.date[lang]} · GPA {EDUCATION.gpa} ({EDUCATION.honors})
            </p>
            <p className="text-sm mt-1.5" style={{ color: "var(--fg-soft)" }}>
              {EDUCATION.thesis[lang]}
            </p>
          </section>

          <section className="pt-4 border-t" style={{ borderColor: "var(--line)" }}>
            <h4 className="font-mono-code text-xs uppercase tracking-wider mb-3" style={{ color: "var(--muted)" }}>
              {t.navExperience}
            </h4>
            <div className="space-y-3">
              {EXPERIENCE.map((exp) => (
                <div key={exp.id}>
                  <div className="flex flex-wrap justify-between gap-2">
                    <strong className="text-sm font-semibold">{exp.role[lang]} — {exp.org[lang]}</strong>
                    <span className="font-mono-code text-xs" style={{ color: "var(--muted)" }}>{exp.date[lang]}</span>
                  </div>
                  <p className="text-xs mt-1 leading-relaxed" style={{ color: "var(--muted)" }}>
                    {exp.points[lang][0]}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="pt-4 border-t" style={{ borderColor: "var(--line)" }}>
            <h4 className="font-mono-code text-xs uppercase tracking-wider mb-3" style={{ color: "var(--muted)" }}>
              {t.navProjects} ({PROJECTS.length})
            </h4>
            <div className="space-y-2.5">
              {PROJECTS.slice(0, 5).map((p) => (
                <div key={p.slug}>
                  <strong className="text-sm font-semibold">{p.title[lang]}</strong>
                  <span className="font-mono-code text-xs ml-2" style={{ color: "var(--muted)" }}>
                    {p.stack.join(" · ")}
                  </span>
                  <p className="text-xs mt-0.5" style={{ color: "var(--muted)" }}>{p.sub[lang]}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}
    </div>
  );

  // Mobile: native drag-to-dismiss Vaul Bottom Sheet
  if (isMobile) {
    return (
      <Drawer.Root open={resumeOpen} onOpenChange={setResumeOpen}>
        <Drawer.Portal>
          <Drawer.Overlay className="fixed inset-0 z-[500] bg-black/80" />
          <Drawer.Content
            className="fixed inset-x-0 bottom-0 z-[510] mt-16 flex flex-col rounded-t-2xl border-t overflow-hidden"
            style={{ background: "var(--bg-surface)", borderColor: "var(--line-strong)" }}
          >
            <div className="mx-auto w-10 h-1 rounded-full my-2.5" style={{ background: "var(--line-strong)" }} />
            <Drawer.Title className="sr-only">CV Arsyad Grant Saputro</Drawer.Title>
            {content}
          </Drawer.Content>
        </Drawer.Portal>
      </Drawer.Root>
    );
  }

  // Desktop: centered Motion modal
  return (
    <AnimatePresence>
      {resumeOpen && (
        <div className="fixed inset-0 z-[500] grid place-items-center p-4" role="dialog" aria-modal="true" aria-label="CV Arsyad Grant Saputro">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={() => setResumeOpen(false)}
            className="absolute inset-0 bg-black/85"
          />
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.26, ease: [0.23, 1, 0.32, 1] }}
            className="relative w-full max-w-[940px] rounded-xl border overflow-hidden"
            style={{ background: "var(--bg-surface)", borderColor: "var(--line-strong)" }}
          >
            {content}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
