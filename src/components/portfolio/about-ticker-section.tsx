"use client";

import { useEffect, useRef, useState } from "react";
import { usePortfolio } from "@/components/providers/portfolio-provider";
import { KINETIC_ITEMS } from "@/data/portfolio";

export function AboutAndTickerSection() {
  const { t, reduceMotion, lang } = usePortfolio();
  const [activeStep, setActiveStep] = useState(0);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const railRef = useRef<HTMLSpanElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const methodSteps = [
    {
      num: "01",
      title: t.methodStep1Title,
      desc: t.methodStep1Desc,
      tag: t.methodStep1Tag,
      href: "#projects",
    },
    {
      num: "02",
      title: t.methodStep2Title,
      desc: t.methodStep2Desc,
      tag: t.methodStep2Tag,
      href: "#projects",
    },
    {
      num: "03",
      title: t.methodStep3Title,
      desc: t.methodStep3Desc,
      tag: t.methodStep3Tag,
      href: "#publications",
    },
  ];

  // Position sliding hairline rail on active method tab
  useEffect(() => {
    const syncRail = () => {
      const btn = tabRefs.current[activeStep];
      const rail = railRef.current;
      if (!btn || !rail) return;
      rail.style.transform = `translate3d(0, ${btn.offsetTop}px, 0) scaleY(${(btn.offsetHeight / 52).toFixed(4)})`;
    };
    syncRail();
    window.addEventListener("resize", syncRail, { passive: true });
    return () => window.removeEventListener("resize", syncRail);
  }, [activeStep, lang]);

  // Kinetic scroll-reactive tech ticker
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    let offset = 0;
    const baseSpeed = 0.55;
    let velocityBoost = 0;
    let hovered = false;
    let lastScrollY = window.scrollY;
    let raf: number | null = null;
    let cachedGroupW = 0;

    const measure = () => {
      const firstGroup = track.firstElementChild as HTMLElement | null;
      cachedGroupW = firstGroup ? firstGroup.offsetWidth : 0;
    };
    measure();

    const ro =
      "ResizeObserver" in window && track.firstElementChild
        ? new ResizeObserver(measure)
        : null;
    if (ro && track.firstElementChild) ro.observe(track.firstElementChild);

    const parent = track.parentElement;
    const onEnter = () => {
      hovered = true;
    };
    const onLeave = () => {
      hovered = false;
    };
    parent?.addEventListener("mouseenter", onEnter);
    parent?.addEventListener("mouseleave", onLeave);

    const onScroll = () => {
      const dy = window.scrollY - lastScrollY;
      lastScrollY = window.scrollY;
      if (!reduceMotion) {
        velocityBoost = Math.max(-5, Math.min(5, velocityBoost + dy * 0.08));
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    const tick = () => {
      raf = null;
      if (reduceMotion) {
        track.style.transform = "";
        return;
      }
      if (cachedGroupW > 0 && !hovered) {
        offset -= baseSpeed + velocityBoost;
        velocityBoost *= 0.92;
        if (Math.abs(velocityBoost) < 0.02) velocityBoost = 0;
        if (offset <= -cachedGroupW) offset += cachedGroupW;
        if (offset > 0) offset -= cachedGroupW;
        track.style.transform = `translate3d(${offset.toFixed(1)}px, 0, 0)`;
      }
      raf = requestAnimationFrame(tick);
    };

    if (!reduceMotion) {
      raf = requestAnimationFrame(tick);
    } else {
      track.style.transform = "";
    }

    return () => {
      if (raf) cancelAnimationFrame(raf);
      ro?.disconnect();
      parent?.removeEventListener("mouseenter", onEnter);
      parent?.removeEventListener("mouseleave", onLeave);
      window.removeEventListener("scroll", onScroll);
    };
  }, [reduceMotion]);

  const currentStep = methodSteps[activeStep] || methodSteps[0];

  return (
    <>
      <section className="section manifesto" id="about" aria-labelledby="about-title">
        <div className="container">
          <div className="manifesto__grid">
            <div className="manifesto__copy">
              <h2 className="manifesto__label reveal" id="about-title">
                {t.aboutBadge}
              </h2>
              <p className="manifesto__text reveal">
                {t.aboutText.split(" ").map((word, idx, arr) => (
                  <span key={`${word}-${idx}`}>
                    <span className="word-h">{word}</span>
                    {idx < arr.length - 1 ? " " : ""}
                  </span>
                ))}
              </p>
            </div>

            <div className="manifesto__ledger reveal" id="methodLedger">
              <div
                className="method-list"
                role="tablist"
                aria-label="Cara kerja rekayasa perangkat lunak"
              >
                <span ref={railRef} className="method-rail" aria-hidden="true" />
                {methodSteps.map((step, idx) => {
                  const active = idx === activeStep;
                  return (
                    <button
                      key={step.num}
                      ref={(el) => {
                        tabRefs.current[idx] = el;
                      }}
                      type="button"
                      role="tab"
                      id={`methodTab${idx}`}
                      aria-selected={active}
                      aria-controls="methodReadout"
                      className={`method-step${active ? " is-active" : ""}`}
                      onClick={() => setActiveStep(idx)}
                      onKeyDown={(e) => {
                        if (e.key === "ArrowDown" || e.key === "ArrowRight") {
                          e.preventDefault();
                          const next = (idx + 1) % methodSteps.length;
                          setActiveStep(next);
                          tabRefs.current[next]?.focus();
                        } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
                          e.preventDefault();
                          const prev =
                            (idx - 1 + methodSteps.length) % methodSteps.length;
                          setActiveStep(prev);
                          tabRefs.current[prev]?.focus();
                        }
                      }}
                    >
                      <span className="method-step__num">{step.num}</span>
                      <span className="method-step__title">{step.title}</span>
                      <span className="method-step__arrow" aria-hidden="true">
                        →
                      </span>
                    </button>
                  );
                })}
              </div>

              <div
                className="method-readout"
                id="methodReadout"
                role="tabpanel"
                aria-labelledby={`methodTab${activeStep}`}
              >
                <p className="method-readout__desc">{currentStep.desc}</p>
                <div className="method-readout__foot">
                  <span className="method-readout__tag">{currentStep.tag}</span>
                  <a href={currentStep.href} className="method-readout__link">
                    {t.methodProofLink}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="kinetic-band" aria-hidden="true">
        <div ref={trackRef} className="kinetic-band__track" id="kineticTrack">
          {[0, 1].map((dup) => (
            <div key={dup} className="kinetic-band__group">
              {KINETIC_ITEMS.map((item) => (
                <span key={`${dup}-${item}`} className="inline-flex items-center gap-[inherit]">
                  <span className="kinetic-band__item">{item}</span>
                  <span className="kinetic-band__sep">◆</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
