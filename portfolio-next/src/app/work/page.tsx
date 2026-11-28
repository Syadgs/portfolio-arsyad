"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { AmbientMatrix } from "@/components/AmbientMatrix";
import { usePortfolio } from "@/components/PortfolioProvider";
import { PROJECTS, PROFILE, UI_COPY } from "@/data/portfolio";

export default function WorkArchivePage() {
  const { lang, openLightbox } = usePortfolio();
  const t = UI_COPY[lang];
  const [filter, setFilter] = useState<"all" | "web" | "data">("all");

  const filtered = PROJECTS.filter((p) => filter === "all" || p.category === filter);

  const filters = [
    { key: "all" as const, label: t.archiveFilterAll },
    { key: "web" as const, label: t.archiveFilterWeb },
    { key: "data" as const, label: t.archiveFilterData },
  ];

  return (
    <>
      <Navbar />
      <AmbientMatrix alwaysActive />

      <main className="relative z-10 pt-28 pb-20">
        <div className="site-container">
          <Link
            href="/"
            className="inline-flex items-center gap-2 font-mono-code text-xs font-semibold mb-5 hover:underline"
            style={{ color: "var(--muted)" }}
          >
            {t.archiveBack}
          </Link>

          <h1 className="font-display font-semibold tracking-[-0.03em] text-[clamp(34px,4.6vw,60px)] leading-[1.06] mb-3">
            {t.archiveTitlePre}{" "}
            <em className="not-italic" style={{ color: "var(--accent)" }}>
              {t.archiveTitleEm}
            </em>
          </h1>
          <p className="text-[15.5px] max-w-2xl mb-8" style={{ color: "var(--muted)" }}>
            {t.archiveDesc}
          </p>

          {/* Motion shared-layout filter bar */}
          <div className="flex flex-wrap gap-2 mb-8" role="group" aria-label="Filter projects">
            {filters.map((f) => {
              const active = filter === f.key;
              return (
                <button
                  key={f.key}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setFilter(f.key)}
                  className="relative px-4 py-2 rounded-full border font-mono-code text-xs font-semibold transition-transform active:scale-95 cursor-pointer"
                  style={{
                    borderColor: active ? "var(--fg)" : "var(--line-strong)",
                    color: active ? "var(--bg)" : "var(--fg-soft)",
                    background: "var(--bg-surface)",
                  }}
                >
                  {active && (
                    <motion.span
                      layoutId="archive-filter-pill"
                      transition={{ type: "spring", duration: 0.3, bounce: 0.1 }}
                      className="absolute inset-0 rounded-full"
                      style={{ background: "var(--fg)" }}
                    />
                  )}
                  <span className="relative z-10">{f.label}</span>
                </button>
              );
            })}
          </div>

          {/* Archive Cards */}
          <div className="grid gap-6">
            {filtered.map((p) => (
              <article
                key={p.slug}
                className="rounded-xl border overflow-hidden"
                style={{ background: "var(--bg-surface)", borderColor: "var(--line)" }}
              >
                <div
                  className={`p-6 grid gap-6 items-start ${
                    p.screenshots.length ? "grid-cols-1 lg:grid-cols-[1.05fr_1fr]" : "grid-cols-1"
                  }`}
                >
                  <div className="space-y-3.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono-code text-xs font-semibold tabular-nums" style={{ color: "var(--accent)" }}>
                        {p.index}
                      </span>
                      {p.badges.map((b, i) => (
                        <span
                          key={i}
                          className="px-2.5 py-0.5 rounded-full border font-mono-code text-[11.5px]"
                          style={{ borderColor: "var(--line-strong)", color: "var(--fg-soft)" }}
                        >
                          {b[lang]}
                        </span>
                      ))}
                    </div>

                    <h2 className="font-display text-2xl font-semibold">{p.title[lang]}</h2>
                    <p className="text-sm font-medium" style={{ color: "var(--fg-soft)" }}>
                      {p.sub[lang]}
                    </p>
                    <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
                      {p.summary[lang]}
                    </p>

                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {p.stack.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-0.5 rounded-full border font-mono-code text-xs"
                          style={{ borderColor: "var(--line)", color: "var(--fg-soft)" }}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="pt-3 flex flex-wrap items-center gap-5">
                      <Link
                        href={`/work/${p.slug}`}
                        className="font-mono-code text-xs font-semibold hover:underline"
                        style={{ color: "var(--accent)" }}
                      >
                        {t.readCaseStudy}
                      </Link>
                      {p.externalLink && (
                        <a
                          href={p.externalLink.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-mono-code text-xs font-semibold hover:underline"
                        >
                          <span>{p.externalLink.label[lang]}</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  </div>

                  {p.screenshots[0] && (
                    <button
                      type="button"
                      onClick={() =>
                        openLightbox(
                          p.screenshots.map((s) => ({ src: s.src, title: s.title[lang] })),
                          0
                        )
                      }
                      className="relative aspect-video w-full rounded-lg border overflow-hidden cursor-pointer"
                      style={{ borderColor: "var(--line)", background: "var(--bg-inset)" }}
                    >
                      <Image
                        src={p.screenshots[0].src}
                        alt={p.screenshots[0].title[lang]}
                        fill
                        sizes="(min-width: 1024px) 45vw, 100vw"
                        className="object-cover object-top"
                      />
                    </button>
                  )}
                </div>
              </article>
            ))}
          </div>

          <footer
            className="mt-16 pt-6 border-t flex flex-wrap justify-between gap-3 font-mono-code text-xs"
            style={{ borderColor: "var(--line)", color: "var(--muted)" }}
          >
            <span>© 2026 {PROFILE.name}</span>
            <Link href="/" className="hover:underline">
              {t.archiveBack}
            </Link>
          </footer>
        </div>
      </main>
    </>
  );
}
