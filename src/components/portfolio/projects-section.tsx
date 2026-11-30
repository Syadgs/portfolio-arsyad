"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { usePortfolio } from "@/components/providers/portfolio-provider";
import { FEATURED_PROJECTS, SUPPORTING_PROJECTS } from "@/data/portfolio";
import type { TranslationDict } from "@/data/translations";

interface ProjectsSectionProps {
  activeStageIdx: number;
  onSelectStage: (idx: number) => void;
}

export function ProjectsSection({
  activeStageIdx,
  onSelectStage,
}: ProjectsSectionProps) {
  const { lang, t, openGallery } = usePortfolio();
  const [shotIndexes, setShotIndexes] = useState<number[]>([0, 0, 0]);

  const activeProject = FEATURED_PROJECTS[activeStageIdx] || FEATURED_PROJECTS[0];
  const activeShotIdx = shotIndexes[activeStageIdx] || 0;
  const activeShot = activeProject.shots[activeShotIdx] || activeProject.shots[0];

  const setProjectShot = (projectIdx: number, shotIdx: number) => {
    setShotIndexes((prev) => {
      const next = [...prev];
      next[projectIdx] = shotIdx;
      return next;
    });
  };

  return (
    <section className="section" id="projects" aria-labelledby="projects-title">
      <div className="container">
        <header className="sec-head reveal">
          <h2 className="sec-title" id="projects-title">
            <span>{t.secProjectsTitlePre}</span>{" "}
            <em>{t.secProjectsTitleEm}</em>
          </h2>
          <p className="sec-desc">{t.secProjectsDesc}</p>
        </header>

        <div className="work-stage" id="workStage">
          {/* Desktop Sticky Preview Stage */}
          <div className="work-stage__sticky" id="workStageSticky" aria-live="polite">
            <div className="work-stage__bar">
              <div>
                <span className="work-stage__counter">
                  {String(activeStageIdx + 1).padStart(2, "0")} /{" "}
                  {String(FEATURED_PROJECTS.length).padStart(2, "0")}
                </span>
                <div className="work-stage__active-name">{activeProject.title}</div>
              </div>
              <div
                className="work-stage__dots"
                role="tablist"
                aria-label="Pilih proyek unggulan"
              >
                {FEATURED_PROJECTS.map((proj, idx) => (
                  <button
                    key={proj.id}
                    type="button"
                    className={`work-stage__dot${idx === activeStageIdx ? " is-active" : ""}`}
                    aria-label={proj.title}
                    aria-selected={idx === activeStageIdx}
                    onClick={() => {
                      onSelectStage(idx);
                      document.getElementById(proj.id)?.scrollIntoView({
                        behavior: "smooth",
                        block: "center",
                      });
                    }}
                  />
                ))}
              </div>
            </div>

            <div
              className="project-shot"
              role="button"
              tabIndex={0}
              aria-label={activeShot.title}
              onClick={() => openGallery(activeProject.shots, activeShotIdx)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  openGallery(activeProject.shots, activeShotIdx);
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
                decoding="async"
                className={`project-shot__img--liquid${activeShot.fit === "contain" ? " is-contain" : ""}`}
              />
              <span className="project-shot__hint">{t.previewZoomHint}</span>
            </div>

            <div
              className="preview-tabs preview-tabs--shots"
              role="group"
              aria-label="Pilih screenshot proyek aktif"
            >
              {activeProject.shots.map((shot, sIdx) => (
                <button
                  key={shot.src}
                  type="button"
                  className={`preview-tab${sIdx === activeShotIdx ? " is-active" : ""}`}
                  aria-pressed={sIdx === activeShotIdx}
                  onClick={() => setProjectShot(activeStageIdx, sIdx)}
                >
                  {shot.tabLabel?.[lang] || shot.title}
                </button>
              ))}
            </div>

            <ul className="preview-list">
              {activeProject.features.map((featKey) => (
                <li
                  key={featKey}
                  dangerouslySetInnerHTML={{ __html: t[featKey] }}
                />
              ))}
            </ul>
          </div>

          {/* Right Scrollable Chapters */}
          <div className="work-stage__chapters">
            {FEATURED_PROJECTS.map((proj, pIdx) => {
              const pShotIdx = shotIndexes[pIdx] || 0;
              const pShot = proj.shots[pShotIdx] || proj.shots[0];

              return (
                <article
                  key={proj.id}
                  className={`work-chapter${pIdx === activeStageIdx ? " is-active" : ""}`}
                  id={proj.id}
                  onClick={(e) => {
                    if ((e.target as HTMLElement).closest("a, button, .project-shot")) return;
                    if (pIdx !== activeStageIdx) onSelectStage(pIdx);
                  }}
                >
                  <div
                    className="project-card__top"
                    style={{
                      padding: "0 0 14px",
                      background: "transparent",
                      marginBottom: "16px",
                    }}
                  >
                    <span className="project-card__index">{proj.indexLabel}</span>
                    <div className="project-card__tags">
                      {proj.badges.map((badgeKey) => (
                        <span key={badgeKey} className="badge badge--subtle">
                          {t[badgeKey as keyof TranslationDict] as string}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="project-card__main">
                    <h3 className="project-card__title">{proj.title}</h3>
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

                  {/* Mobile/Tablet Inline Preview */}
                  <div
                    className="work-chapter__mobile-preview project-preview"
                    aria-label={`Pratinjau antarmuka ${proj.title}`}
                  >
                    <div className="preview-body">
                      <div
                        className="project-shot"
                        role="button"
                        tabIndex={0}
                        aria-label={pShot.title}
                        onClick={() => openGallery(proj.shots, pShotIdx)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            openGallery(proj.shots, pShotIdx);
                          }
                        }}
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          key={pShot.src}
                          src={pShot.src}
                          alt={pShot.title}
                          width={1600}
                          height={900}
                          loading="lazy"
                          decoding="async"
                          className={`project-shot__img--liquid${pShot.fit === "contain" ? " is-contain" : ""}`}
                        />
                        <span className="project-shot__hint">{t.previewZoomHint}</span>
                      </div>

                      <div
                        className="preview-tabs preview-tabs--shots"
                        role="group"
                        aria-label={`Pilih screenshot ${proj.title}`}
                      >
                        {proj.shots.map((shot, sIdx) => (
                          <button
                            key={shot.src}
                            type="button"
                            className={`preview-tab${sIdx === pShotIdx ? " is-active" : ""}`}
                            aria-pressed={sIdx === pShotIdx}
                            onClick={() => setProjectShot(pIdx, sIdx)}
                          >
                            {shot.tabLabel?.[lang] || shot.title}
                          </button>
                        ))}
                      </div>

                      <ul className="preview-list">
                        {proj.features.map((featKey) => (
                          <li
                            key={featKey}
                            dangerouslySetInnerHTML={{ __html: t[featKey] }}
                          />
                        ))}
                      </ul>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Supporting Projects Grid */}
        <div className="subhead reveal">{t.secSupporting}</div>

        <div className="mini-grid">
          {SUPPORTING_PROJECTS.map((item) => (
            <article key={item.id} className="mini-card reveal" id={item.id}>
              <div className="mini-card__body">
                <div className="mini-card__head">
                  <span className="badge badge--subtle">{item.badge}</span>
                </div>
                <h4>{item.titleKey ? t[item.titleKey] : item.title}</h4>
                <p>{t[item.summaryKey]}</p>
                <div className="mini-card__chips chips">
                  {item.chips.map((chip) => (
                    <span key={chip} className="chip">
                      {chip}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="work-archive-bar reveal">
          <p dangerouslySetInnerHTML={{ __html: t.workArchivePrompt }} />
          <Link href="/work" className="btn btn--primary">
            <span>{t.workArchiveBtn}</span>
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
