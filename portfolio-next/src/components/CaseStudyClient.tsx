"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { AmbientMatrix } from "@/components/AmbientMatrix";
import { usePortfolio } from "@/components/PortfolioProvider";
import { UI_COPY, type ProjectItem } from "@/data/portfolio";

export function CaseStudyClient({
  project,
  nextProject,
}: {
  project: ProjectItem;
  nextProject: ProjectItem;
}) {
  const { lang, openLightbox } = usePortfolio();
  const t = UI_COPY[lang];

  return (
    <>
      <Navbar />
      <AmbientMatrix alwaysActive />

      <main className="relative z-10 pt-28 pb-20">
        <div className="site-container max-w-5xl">
          <Link
            href="/work"
            className="inline-flex items-center gap-2 font-mono-code text-xs font-semibold mb-6 hover:underline"
            style={{ color: "var(--muted)" }}
          >
            {t.caseStudyBack}
          </Link>

          <div className="flex flex-wrap items-center gap-2 mb-3">
            <span className="font-mono-code text-xs font-semibold tabular-nums" style={{ color: "var(--accent)" }}>
              {project.index} / 07
            </span>
            {project.badges.map((b, i) => (
              <span
                key={i}
                className="px-2.5 py-0.5 rounded-full border font-mono-code text-xs"
                style={{ borderColor: "var(--line-strong)", color: "var(--fg-soft)" }}
              >
                {b[lang]}
              </span>
            ))}
          </div>

          <h1 className="font-display font-semibold tracking-[-0.03em] text-[clamp(32px,4.5vw,56px)] leading-[1.06] mb-3">
            {project.title[lang]}
          </h1>
          <p className="text-lg font-medium mb-6" style={{ color: "var(--fg-soft)" }}>
            {project.sub[lang]}
          </p>

          <div
            className="p-6 rounded-xl border grid grid-cols-1 md:grid-cols-2 gap-6 mb-10"
            style={{ background: "var(--bg-surface)", borderColor: "var(--line)" }}
          >
            <p className="text-[15px] leading-relaxed" style={{ color: "var(--muted)" }}>
              {project.summary[lang]}
            </p>
            <dl className="space-y-3 text-sm">
              <div>
                <dt className="font-mono-code text-xs mb-0.5" style={{ color: "var(--muted)" }}>
                  {project.contextLabel[lang]}
                </dt>
                <dd style={{ color: "var(--fg-soft)" }}>{project.contextDesc[lang]}</dd>
              </div>
              <div>
                <dt className="font-mono-code text-xs mb-0.5" style={{ color: "var(--muted)" }}>
                  {project.secondLabel[lang]}
                </dt>
                <dd style={{ color: "var(--fg-soft)" }}>{project.secondDesc[lang]}</dd>
              </div>
              <div className="flex flex-wrap gap-1.5 pt-2">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-0.5 rounded-full border font-mono-code text-xs"
                    style={{ borderColor: "var(--line-strong)", color: "var(--fg)" }}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </dl>
          </div>

          {/* Highlights */}
          <section className="mb-10">
            <h2 className="font-mono-code text-xs uppercase tracking-wider mb-4" style={{ color: "var(--muted)" }}>
              {t.caseStudyHighlights}
            </h2>
            <ul className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {project.features.map((f, i) => (
                <li
                  key={i}
                  className="p-4 rounded-xl border text-sm leading-relaxed"
                  style={{ background: "var(--bg-surface)", borderColor: "var(--line)", color: "var(--fg-soft)" }}
                >
                  <span className="font-mono-code text-xs font-semibold block mb-1.5" style={{ color: "var(--accent)" }}>
                    0{i + 1}
                  </span>
                  {f[lang]}
                </li>
              ))}
            </ul>
          </section>

          {/* Screenshot Gallery */}
          {project.screenshots.length > 0 && (
            <section className="mb-12">
              <h2 className="font-mono-code text-xs uppercase tracking-wider mb-4" style={{ color: "var(--muted)" }}>
                {t.caseStudyGallery}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {project.screenshots.map((s, sIdx) => (
                  <button
                    key={s.src}
                    type="button"
                    onClick={() =>
                      openLightbox(
                        project.screenshots.map((sh) => ({ src: sh.src, title: sh.title[lang] })),
                        sIdx
                      )
                    }
                    className="group text-left p-2.5 rounded-xl border overflow-hidden cursor-pointer"
                    style={{ background: "var(--bg-surface)", borderColor: "var(--line)" }}
                  >
                    <div className="relative aspect-video rounded-md overflow-hidden mb-2.5">
                      <Image
                        src={s.src}
                        alt={s.title[lang]}
                        fill
                        sizes="(min-width: 768px) 45vw, 100vw"
                        className={
                          s.fit === "contain"
                            ? "object-contain bg-white transition-transform duration-300 group-hover:scale-[1.02]"
                            : "object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                        }
                      />
                    </div>
                    <span className="font-mono-code text-xs block px-1" style={{ color: "var(--muted)" }}>
                      {s.title[lang]}
                    </span>
                  </button>
                ))}
              </div>
            </section>
          )}

          {/* Footer actions + Next project */}
          <div
            className="pt-6 border-t flex flex-wrap items-center justify-between gap-4"
            style={{ borderColor: "var(--line)" }}
          >
            {project.externalLink ? (
              <a
                href={project.externalLink.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 h-10 px-4 rounded-full text-xs font-semibold"
                style={{ background: "var(--accent)", color: "var(--accent-text)" }}
              >
                <span>{project.externalLink.label[lang]}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            ) : (
              <span />
            )}

            <Link
              href={`/work/${nextProject.slug}`}
              className="font-mono-code text-xs font-semibold hover:underline"
              style={{ color: "var(--fg)" }}
            >
              {t.caseStudyNext} {nextProject.title[lang]}
            </Link>
          </div>
        </div>
      </main>
    </>
  );
}
