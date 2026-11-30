"use client";

import Link from "next/link";
import { useState } from "react";
import { usePortfolio } from "@/components/providers/portfolio-provider";
import { FEATURED_PROJECTS, SUPPORTING_PROJECTS } from "@/data/portfolio";
import type { TranslationDict } from "@/data/translations";
import { Navbar } from "@/components/portfolio/navbar";
import { ScrollEffects } from "@/components/portfolio/scroll-effects";

export function WorkArchiveClient() {
  const { lang, t, openGallery, wibTime } = usePortfolio();
  const [filter, setFilter] = useState<"all" | "web" | "data">("all");
  const [shotIndexes, setShotIndexes] = useState<Record<string, number>>({});

  return (
    <>
      <a href="#main-content" className="skip-link">
        {t.skipToMain}
      </a>

      <ScrollEffects enableAmbientVideo alwaysActiveAmbient />
      <Navbar mode="archive" />

      <main id="main-content">
        <section className="archive-hero">
          <div className="container">
            <Link href="/" className="archive-back">
              {t.archiveBack}
            </Link>
            <h1 className="archive-hero__title">
              <span>{t.archiveTitlePre}</span> <em>{t.archiveTitleEm}</em>
            </h1>
            <p className="archive-hero__desc">{t.archiveDesc}</p>
          </div>
        </section>

        <section className="section" id="projects">
          <div className="container">
            <div
              className="cert-filters"
              role="group"
              aria-label="Filter kategori proyek"
            >
              {(
                [
                  { key: "all", label: t.archiveFilterAll },
                  { key: "web", label: t.archiveFilterWeb },
                  { key: "data", label: t.archiveFilterData },
                ] as const
              ).map((btn) => (
                <button
                  key={btn.key}
                  type="button"
                  className={`cert-filter-btn${filter === btn.key ? " is-active" : ""}`}
                  aria-pressed={filter === btn.key}
                  onClick={() => setFilter(btn.key)}
                >
                  {btn.label}
                </button>
              ))}
            </div>

            <div className="archive-grid">
              {FEATURED_PROJECTS.filter(
                (p) => filter === "all" || p.category === filter
              ).map((proj) => {
                const activeIdx = shotIndexes[proj.id] || 0;
                const activeShot = proj.shots[activeIdx] || proj.shots[0];

                return (
                  <article key={proj.id} className="archive-card">
                    <div className="project-card__top">
                      <span className="project-card__index">{proj.indexLabel}</span>
                      <div className="project-card__tags">
                        {proj.badges.map((badgeKey) => (
                          <span key={badgeKey} className="badge badge--subtle">
                            {t[badgeKey as keyof TranslationDict] as string}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="archive-card__body">
                      <div className="project-card__main">
                        <h2 className="project-card__title">{proj.title}</h2>
                        <p className="project-card__sub">{t[proj.subtitleKey]}</p>
                        <p className="project-card__summary">{t[proj.summaryKey]}</p>

                        <dl className="project-facts">
                          {proj.facts.map((fact) => (
                            <div key={fact.labelKey} className="fact-row">
                              <dt>{t[fact.labelKey]}</dt>
                              <dd
                                dangerouslySetInnerHTML={{ __html: t[fact.descKey] }}
                              />
                            </div>
                          ))}
                        </dl>

                        <div className="project-card__actions">
                          <div className="chips">
                            {proj.chips.map((chip) => (
                              <span key={chip} className="chip">
                                {chip}
                              </span>
                            ))}
                          </div>
                          <a
                            href={proj.link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="project-link"
                          >
                            {t[proj.link.labelKey]}
                          </a>
                        </div>
                      </div>

                      <div className="project-preview">
                        <div className="preview-body">
                          <div
                            className="project-shot"
                            role="button"
                            tabIndex={0}
                            aria-label={activeShot.title}
                            onClick={() => openGallery(proj.shots, activeIdx)}
                            onKeyDown={(e) => {
                              if (e.key === "Enter" || e.key === " ") {
                                e.preventDefault();
                                openGallery(proj.shots, activeIdx);
                              }
                            }}
                          >
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              key={activeShot.src}
                              src={activeShot.src}
                              alt={activeShot.title}
                              width={1600}
                              height={900}
                              loading="lazy"
                              decoding="async"
                              className={`project-shot__img--liquid${activeShot.fit === "contain" ? " is-contain" : ""}`}
                            />
                            <span className="project-shot__hint">
                              {t.previewZoomHint}
                            </span>
                          </div>

                          <div
                            className="preview-tabs preview-tabs--shots"
                            role="group"
                            aria-label={`Screenshot ${proj.title}`}
                          >
                            {proj.shots.map((shot, sIdx) => (
                              <button
                                key={shot.src}
                                type="button"
                                className={`preview-tab${sIdx === activeIdx ? " is-active" : ""}`}
                                aria-pressed={sIdx === activeIdx}
                                onClick={() =>
                                  setShotIndexes((prev) => ({
                                    ...prev,
                                    [proj.id]: sIdx,
                                  }))
                                }
                              >
                                {shot.tabLabel?.[lang] || shot.title}
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}

              {SUPPORTING_PROJECTS.filter(
                (p) => filter === "all" || p.category === filter
              ).map((proj) => (
                <article key={proj.id} className="archive-card">
                  <div className="project-card__top">
                    <span className="project-card__index">{proj.indexLabel}</span>
                    <div className="project-card__tags">
                      <span className="badge badge--subtle">
                        {proj.archiveBadge}
                      </span>
                    </div>
                  </div>

                  <div
                    className={`archive-card__body${proj.shot ? "" : " archive-card__body--single"}`}
                  >
                    <div className="project-card__main">
                      <h2 className="project-card__title">
                        {proj.titleKey ? t[proj.titleKey] : proj.title}
                      </h2>
                      <p className="project-card__summary">{t[proj.summaryKey]}</p>
                      <div className="project-card__actions">
                        <div className="chips">
                          {proj.chips.map((chip) => (
                            <span key={chip} className="chip">
                              {chip}
                            </span>
                          ))}
                        </div>
                        {proj.linkHref && (
                          <a
                            href={proj.linkHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="project-link"
                          >
                            {t.projLinkRepo}
                          </a>
                        )}
                        {proj.isInternalHome && (
                          <Link href="/" className="project-link">
                            {t.archiveBack}
                          </Link>
                        )}
                      </div>
                    </div>

                    {proj.shot && (
                      <div className="project-preview">
                        <div
                          className="project-shot"
                          role="button"
                          tabIndex={0}
                          aria-label={proj.shot.title}
                          onClick={() => openGallery([proj.shot!], 0)}
                          onKeyDown={(e) => {
                            if (e.key === "Enter" || e.key === " ") {
                              e.preventDefault();
                              openGallery([proj.shot!], 0);
                            }
                          }}
                        >
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={proj.shot.src}
                            alt={proj.shot.title}
                            width={777}
                            height={580}
                            loading="lazy"
                            decoding="async"
                          />
                          <span className="project-shot__hint">
                            {t.previewZoomHint}
                          </span>
                        </div>
                      </div>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>

          <footer className="footer">
            <div className="container">
              <div className="footer__inner">
                <span>
                  © 2026 Arsyad Grant Saputro · <span>{t.footerCrafted}</span>
                </span>
                <span className="footer__clock">
                  Semarang · <b>{wibTime}</b> WIB
                </span>
                <Link href="/" className="to-top">
                  {t.archiveBack}
                </Link>
              </div>
            </div>
          </footer>
        </section>
      </main>
    </>
  );
}
