"use client";

import { ArrowUpRight } from "lucide-react";
import { usePortfolio } from "@/components/providers/portfolio-provider";
import { COURSEWORK, EXPERIENCES } from "@/data/portfolio";

export function PublicationsAndExperienceSection() {
  const { t, openGallery } = usePortfolio();

  return (
    <>
      {/* 02 · PUBLICATIONS & ACHIEVEMENTS */}
      <section className="section" id="publications" aria-labelledby="publications-title">
        <div className="container">
          <header className="sec-head reveal">
            <h2 className="sec-title" id="publications-title">
              <span>{t.secPubsTitlePre}</span>{" "}
              <em>{t.secPubsTitleEm}</em>
            </h2>
            <p className="sec-desc">{t.secPubsDesc}</p>
          </header>

          <div className="pub-list">
            <article className="pub-entry reveal" id="pub-icomb-2026">
              <div className="pub-entry__main">
                <div className="pub-entry__meta">
                  <span className="pub-entry__kicker">01 · iCoMB 2026</span>
                  <span className="badge badge--subtle">{t.pub1Badge1}</span>
                  <span className="badge badge--subtle">{t.pub1Badge2}</span>
                </div>
                <h3 className="pub-entry__title">{t.pub1Title}</h3>
                <p className="pub-entry__venue">{t.pub1EventSub}</p>
                <p className="pub-entry__desc">{t.pub1Desc}</p>
                <div className="pub-entry__foot">
                  <div className="chips">
                    <span className="chip">IoT Smart Biomonitoring</span>
                    <span className="chip">WSM &amp; SAW</span>
                    <span className="chip">Laravel</span>
                    <span className="chip">React</span>
                  </div>
                  <a
                    href="https://jatengdaily.com/2026/undip-perkuat-riset-akuakultur-berkelanjutan-prof-sapto-paparkan-smart-biomonitoring-di-icomb-2026/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn--primary"
                  >
                    <span>{t.pub1BtnMedia}</span>
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <aside className="pub-entry__aside">
                <dl className="project-facts">
                  <div className="fact-row">
                    <dt>{t.pub1RoleLabel}</dt>
                    <dd dangerouslySetInnerHTML={{ __html: t.pub1RoleVal }} />
                  </div>
                  <div className="fact-row">
                    <dt>{t.pub1CollabLabel}</dt>
                    <dd dangerouslySetInnerHTML={{ __html: t.pub1CollabVal }} />
                  </div>
                </dl>
              </aside>
            </article>

            <article className="pub-entry reveal" id="pub-kkn-2025">
              <div className="pub-entry__main">
                <div className="pub-entry__meta">
                  <span className="pub-entry__kicker">02 · KKN-T UNDIP 2025</span>
                  <span className="badge badge--subtle">{t.pub2Badge1}</span>
                  <span className="badge badge--subtle">{t.pub2Badge2}</span>
                </div>
                <h3 className="pub-entry__title">{t.pub2Title}</h3>
                <p className="pub-entry__venue">{t.pub2EventSub}</p>
                <p className="pub-entry__desc">{t.pub2Desc}</p>
                <div className="pub-entry__foot">
                  <div className="chips">
                    <span className="chip">Kompasiana</span>
                    <span className="chip">Next.js</span>
                    <span className="chip">TypeScript</span>
                    <span className="chip">PostgreSQL</span>
                  </div>
                  <a
                    href="https://www.kompasiana.com/dhanisajuliaputri/6898ba4634777c30ee16a595/tim-145-kkn-t-undip-2025-hadirkan-website-untuk-digitalisasi-administrasi-di-rw-08-kelurahan-sambiroto"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn--primary"
                  >
                    <span>{t.pub2BtnMedia}</span>
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <aside className="pub-entry__aside">
                <dl className="project-facts">
                  <div className="fact-row">
                    <dt>{t.pub2RoleLabel}</dt>
                    <dd dangerouslySetInnerHTML={{ __html: t.pub2RoleVal }} />
                  </div>
                  <div className="fact-row">
                    <dt>{t.pub2LocLabel}</dt>
                    <dd dangerouslySetInnerHTML={{ __html: t.pub2LocVal }} />
                  </div>
                </dl>
              </aside>
            </article>
          </div>
        </div>
      </section>

      {/* 03 · EXPERIENCE & EDUCATION */}
      <section className="section" id="experience" aria-labelledby="experience-title">
        <div className="container">
          <header className="sec-head reveal">
            <h2 className="sec-title" id="experience-title">
              <span>{t.secExpTitlePre}</span>{" "}
              <em>{t.secExpTitleEm}</em>{" "}
              <span>{t.secExpTitlePost}</span>
            </h2>
            <p className="sec-desc">{t.secExpDesc}</p>
          </header>

          <ol className="timeline">
            <span className="timeline__progress" id="timelineProgress" aria-hidden="true" />
            {EXPERIENCES.map((exp) => (
              <li key={exp.id} className="timeline-item reveal">
                <div className="timeline-when">
                  <div className="timeline-date">{t[exp.dateKey]}</div>
                  <div className="timeline-dur">{t[exp.durKey]}</div>
                </div>
                <span className="timeline-dot" aria-hidden="true" />

                <div className="timeline-card">
                  <div className="timeline-card__inner">
                    <h3 className="timeline-role">{t[exp.roleKey]}</h3>
                    <div className="timeline-org">
                      <span>{t[exp.orgKey]}</span>
                      <span className="sep">·</span>
                      <span className="type-tag">{t[exp.typeKey]}</span>
                    </div>
                    <ul className="timeline-points">
                      {t[exp.pointsKey].map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                    <div className="chips">
                      {exp.chips.map((chip) => (
                        <span key={chip} className="chip">
                          {chip}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div
                    className={`timeline-image-slot timeline-image-slot--${exp.layout}`}
                  >
                    {exp.photos.map((photo, photoIdx) => (
                      <div
                        key={photo.src}
                        className="timeline-image-item"
                        role="button"
                        tabIndex={0}
                        aria-label={photo.title}
                        onClick={() =>
                          openGallery(
                            exp.photos.map((p) => ({ src: p.src, title: p.title })),
                            photoIdx
                          )
                        }
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            openGallery(
                              exp.photos.map((p) => ({ src: p.src, title: p.title })),
                              photoIdx
                            );
                          }
                        }}
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={photo.src}
                          alt={photo.alt}
                          style={{ objectPosition: photo.objectPosition }}
                          loading="lazy"
                          decoding="async"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </li>
            ))}
          </ol>

          <div className="subhead reveal">{t.secEducation}</div>
          <article className="edu-card reveal" id="education-undip">
            <div className="edu-card__when">
              <div className="timeline-date">{t.eduDate}</div>
              <div className="edu-card__gpa">
                <div>
                  <small>{t.eduGpaLabel}</small>
                  <b>3.55</b>
                  <span>/ 4.00</span>
                </div>
                <span className="cumlaude-tag">{t.eduHonors}</span>
              </div>
            </div>

            <div className="edu-card__main">
              <h3 className="timeline-role">{t.eduDegree}</h3>
              <div className="timeline-org">
                <span>{t.eduSchool}</span>
                <span className="sep">·</span>
                <span className="type-tag">Semarang</span>
              </div>
              <dl className="project-facts">
                <div className="fact-row">
                  <dt>{t.eduThesisLabel}</dt>
                  <dd dangerouslySetInnerHTML={{ __html: t.eduThesisDesc }} />
                </div>
                <div className="fact-row">
                  <dt>{t.eduCourseLabel}</dt>
                  <dd>
                    <div className="chips">
                      {COURSEWORK.map((course) => (
                        <span key={course} className="chip">
                          {course}
                        </span>
                      ))}
                    </div>
                  </dd>
                </div>
              </dl>
            </div>
          </article>
        </div>
      </section>
    </>
  );
}
