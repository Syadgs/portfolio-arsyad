"use client";

import { useState } from "react";
import { ArrowUpRight, Copy, MapPin, Phone } from "lucide-react";
import { usePortfolio } from "@/components/providers/portfolio-provider";
import { CERTIFICATIONS, SKILL_GROUPS } from "@/data/portfolio";

export function SkillsCertsConnectSection() {
  const { t, openGallery, copyEmail, wibTime } = usePortfolio();
  const [certFilter, setCertFilter] = useState<"all" | "data" | "web">("all");

  const visibleCerts = CERTIFICATIONS.filter(
    (c) => certFilter === "all" || c.category === certFilter
  );

  const scanItems = visibleCerts
    .filter((c) => Boolean(c.scanSrc))
    .map((c) => ({
      src: c.scanSrc!,
      title: c.scanTitle || (c.titleKey ? t[c.titleKey] : c.title || "Sertifikat"),
    }));

  return (
    <>
      {/* 04 · SKILLS & TECH STACK */}
      <section className="section" id="skills" aria-labelledby="skills-title">
        <div className="container">
          <header className="sec-head reveal">
            <h2 className="sec-title" id="skills-title">
              <span>{t.secSkillsTitlePre}</span>{" "}
              <em>{t.secSkillsTitleEm}</em>
            </h2>
            <p className="sec-desc">{t.secSkillsDesc}</p>
          </header>

          <div className="skill-ledger reveal">
            <div className="skill-row">
              <div className="skill-row__head">
                <h3>{t.skillCat1}</h3>
                <p>{t.skillDesc1}</p>
              </div>
              <div className="skill-row__body">
                <div className="skill-pills">
                  {SKILL_GROUPS.languages.map((s) => (
                    <span key={s} className="skill-pill">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="skill-row">
              <div className="skill-row__head">
                <h3>{t.skillCat2}</h3>
                <p>{t.skillDesc2}</p>
              </div>
              <div className="skill-row__body">
                <div className="skill-pills">
                  {SKILL_GROUPS.databases.map((s) => (
                    <span key={s} className="skill-pill">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="skill-row">
              <div className="skill-row__head">
                <h3>{t.skillCat3}</h3>
                <p>{t.skillDesc3}</p>
              </div>
              <div className="skill-row__body">
                <div className="skill-pills">
                  {SKILL_GROUPS.systems.map((s) => (
                    <span key={s} className="skill-pill">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="skill-row">
              <div className="skill-row__head">
                <h3>{t.skillCat4}</h3>
                <p>{t.skillDesc4}</p>
              </div>
              <div className="skill-row__body">
                <div className="skill-pills">
                  {SKILL_GROUPS.soft.map((s) => (
                    <span key={s} className="skill-pill skill-pill--soft">
                      {s}
                    </span>
                  ))}
                </div>
                <div className="skill-langs">
                  <span className="skill-langs__label">{t.langLabel}</span>
                  <span className="skill-pill">{t.lang1}</span>
                  <span className="skill-pill">{t.lang2}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 05 · CERTIFICATIONS */}
      <section className="section" id="certifications" aria-labelledby="cert-title">
        <div className="container">
          <header className="sec-head reveal">
            <h2 className="sec-title" id="cert-title">
              <span>{t.secCertsTitlePre}</span>{" "}
              <em>{t.secCertsTitleEm}</em>
            </h2>
            <p className="sec-desc">{t.secCertsDesc}</p>
          </header>

          <div
            className="cert-filters reveal"
            role="group"
            aria-label="Filter kategori sertifikasi"
          >
            {(
              [
                { key: "all", label: t.certFilterAll },
                { key: "data", label: t.certFilterData },
                { key: "web", label: t.certFilterWeb },
              ] as const
            ).map((btn) => (
              <button
                key={btn.key}
                type="button"
                className={`cert-filter-btn${certFilter === btn.key ? " is-active" : ""}`}
                aria-pressed={certFilter === btn.key}
                onClick={() => setCertFilter(btn.key)}
              >
                {btn.label}
              </button>
            ))}
          </div>

          <div className="cert-registry reveal">
            {visibleCerts.map((cert) => {
              const title = cert.titleKey ? t[cert.titleKey] : cert.title;
              const sub = cert.subKey ? t[cert.subKey] : undefined;
              const isInteractive = Boolean(cert.scanSrc);
              const scanIdx = isInteractive
                ? scanItems.findIndex((i) => i.src === cert.scanSrc)
                : -1;

              return (
                <div
                  key={cert.id}
                  className={`cert-row${isInteractive ? " cert-row--interactive" : ""}`}
                  role={isInteractive ? "button" : undefined}
                  tabIndex={isInteractive ? 0 : undefined}
                  aria-label={isInteractive ? cert.scanTitle || title : undefined}
                  onClick={() => {
                    if (isInteractive && scanIdx >= 0) {
                      openGallery(scanItems, scanIdx);
                    }
                  }}
                  onKeyDown={(e) => {
                    if (isInteractive && (e.key === "Enter" || e.key === " ")) {
                      e.preventDefault();
                      if (scanIdx >= 0) openGallery(scanItems, scanIdx);
                    }
                  }}
                >
                  <div className="cert-row__main">
                    <span className="cert-row__name">{title}</span>
                    {sub && <small className="cert-row__detail">{sub}</small>}
                  </div>
                  <span className="cert-row__issuer">{cert.issuer}</span>
                  {isInteractive ? (
                    <span className="cert-row__scan">{t.certViewScan}</span>
                  ) : (
                    <span className="cert-row__scan cert-row__scan--empty">—</span>
                  )}
                  <span className="cert-row__year">{cert.year}</span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 06 · CONNECT SECTION & FOOTER */}
      <section className="section" id="connect" aria-labelledby="connect-title">
        <div className="container">
          <div className="connect-wrapper reveal">
            <h2 className="connect__title" id="connect-title">
              <span>{t.secConnectTitlePre}</span> <br />
              <em>{t.secConnectTitleEm}</em>
            </h2>

            <p className="connect__desc">{t.secConnectDesc}</p>

            <div className="email-box">
              <a href="mailto:arsyadgrants@gmail.com" id="email-link">
                arsyadgrants@gmail.com
              </a>
              <button
                type="button"
                className="copy-btn"
                id="copyEmail"
                onClick={() => copyEmail("arsyadgrants@gmail.com")}
              >
                <Copy className="size-4" aria-hidden="true" />
                <span>{t.copyEmailBtn}</span>
              </button>
            </div>

            <div className="socials-grid">
              <a className="social-item" href="tel:+6285290647411" id="social-phone">
                <div className="social-item__top">
                  <Phone className="size-5" aria-hidden="true" />
                  <ArrowUpRight className="arrow size-4" aria-hidden="true" />
                </div>
                <div>
                  <small>{t.connectPhoneLabel}</small>
                  <span>+62 852 9064 7411</span>
                </div>
              </a>

              <a
                className="social-item"
                href="https://linkedin.com/in/arsyadgrants"
                target="_blank"
                rel="noopener noreferrer me"
                id="social-linkedin"
              >
                <div className="social-item__top">
                  <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className="size-5">
                    <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
                  </svg>
                  <ArrowUpRight className="arrow size-4" aria-hidden="true" />
                </div>
                <div>
                  <small>LinkedIn</small>
                  <span>in/arsyadgrants</span>
                </div>
              </a>

              <a
                className="social-item"
                href="https://github.com/Syadgs"
                target="_blank"
                rel="noopener noreferrer me"
                id="social-github"
              >
                <div className="social-item__top">
                  <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className="size-5">
                    <path d="M12 .3a12 12 0 0 0-3.8 23.38c.6.12.83-.26.83-.57L9 21.07c-3.34.72-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.08-.74.09-.73.09-.73 1.2.09 1.83 1.24 1.83 1.24 1.07 1.83 2.81 1.3 3.5 1 .1-.78.42-1.31.76-1.61-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.14-.3-.54-1.52.1-3.18 0 0 1-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.28-1.55 3.29-1.23 3.29-1.23.64 1.66.24 2.88.12 3.18a4.65 4.65 0 0 1 1.23 3.22c0 4.61-2.8 5.63-5.48 5.92.42.36.81 1.1.81 2.22l-.01 3.29c0 .31.2.69.82.57A12 12 0 0 0 12 .3" />
                  </svg>
                  <ArrowUpRight className="arrow size-4" aria-hidden="true" />
                </div>
                <div>
                  <small>GitHub</small>
                  <span>github.com/Syadgs</span>
                </div>
              </a>

              <div className="social-item" id="social-location">
                <div className="social-item__top">
                  <MapPin className="size-5" aria-hidden="true" />
                </div>
                <div>
                  <small>{t.connectLocLabel}</small>
                  <span>Semarang, Jawa Tengah</span>
                </div>
              </div>
            </div>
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
              <a href="#hero" className="to-top" id="to-top">
                {t.footerToTop}
              </a>
            </div>
          </div>
        </footer>
      </section>
    </>
  );
}
