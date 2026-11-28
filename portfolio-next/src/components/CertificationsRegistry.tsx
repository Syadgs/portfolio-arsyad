"use client";

import React, { useState } from "react";
import { motion } from "motion/react";
import { usePortfolio } from "@/components/PortfolioProvider";
import { CERTIFICATIONS, UI_COPY } from "@/data/portfolio";

export function CertificationsRegistry() {
  const { lang, openLightbox } = usePortfolio();
  const t = UI_COPY[lang];
  const [filter, setFilter] = useState<"all" | "data" | "web">("all");

  const filtered = CERTIFICATIONS.filter((c) => filter === "all" || c.category === filter);
  const scannable = filtered.filter((c) => Boolean(c.scanSrc));

  const openScan = (certId: string) => {
    const idx = scannable.findIndex((c) => c.id === certId);
    if (idx === -1) return;
    openLightbox(
      scannable.map((c) => ({
        src: c.scanSrc!,
        title: c.scanTitle || c.title[lang],
      })),
      idx
    );
  };

  const filters = [
    { key: "all" as const, label: t.certFilterAll },
    { key: "data" as const, label: t.certFilterData },
    { key: "web" as const, label: t.certFilterWeb },
  ];

  return (
    <div>
      <div className="flex flex-wrap gap-2 mb-5" role="group" aria-label="Filter certifications">
        {filters.map((f) => {
          const active = filter === f.key;
          return (
            <button
              key={f.key}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(f.key)}
              className="relative px-3.5 py-1.5 rounded-full border font-mono-code text-xs font-semibold transition-transform active:scale-95 cursor-pointer"
              style={{
                borderColor: active ? "var(--fg)" : "var(--line-strong)",
                color: active ? "var(--bg)" : "var(--fg-soft)",
                background: "var(--bg-surface)",
              }}
            >
              {active && (
                <motion.span
                  layoutId="cert-filter-pill"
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

      <div className="border-t" style={{ borderColor: "var(--line)" }}>
        {filtered.map((cert) => {
          const interactive = Boolean(cert.scanSrc);
          const Tag = interactive ? "button" : "div";
          return (
            <Tag
              key={cert.id}
              {...(interactive
                ? {
                    type: "button" as const,
                    onClick: () => openScan(cert.id),
                  }
                : {})}
              className={`w-full text-left grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_180px_110px_54px] items-baseline gap-1.5 md:gap-4 py-4 px-2 border-b transition-colors ${
                interactive ? "cursor-pointer hover:bg-[var(--bg-surface)]" : ""
              }`}
              style={{ borderColor: "var(--line)" }}
            >
              <div className="min-w-0">
                <div className="font-display text-[15.5px] font-semibold">{cert.title[lang]}</div>
                {cert.detail && (
                  <p className="text-[13px] mt-0.5 leading-snug" style={{ color: "var(--muted)" }}>
                    {cert.detail[lang]}
                  </p>
                )}
              </div>
              <span className="font-mono-code text-xs" style={{ color: "var(--fg-soft)" }}>
                {cert.issuer}
              </span>
              <span
                className="font-mono-code text-xs font-semibold"
                style={{ color: interactive ? "var(--accent)" : "var(--faint)" }}
              >
                {interactive ? t.certViewScan : "—"}
              </span>
              <span
                className="font-mono-code text-xs tabular-nums md:text-right"
                style={{ color: "var(--muted)" }}
              >
                {cert.year}
              </span>
            </Tag>
          );
        })}
      </div>
    </div>
  );
}
