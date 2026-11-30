"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, FileText } from "lucide-react";
import { usePortfolio } from "@/components/providers/portfolio-provider";
import { FluidHeroCanvas } from "@/components/portfolio/fluid-hero";

export function HeroSection() {
  const { t, openResume, reduceMotion } = usePortfolio();
  const [hintDismissed, setHintDismissed] = useState(false);
  const [imgSrc, setImgSrc] = useState("/assets/images/profile.png?v=hd2");
  const portraitRef = useRef<HTMLElement>(null);
  const portraitImgRef = useRef<HTMLImageElement>(null);
  const heroRef = useRef<HTMLElement>(null);

  // Interactive 2-layer cursor-following hero portrait tilt
  useEffect(() => {
    const hero = heroRef.current;
    const portrait = portraitRef.current;
    const img = portraitImgRef.current;
    if (!hero || !portrait) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    let targetNx = 0,
      targetNy = 0,
      curNx = 0,
      curNy = 0;
    let raf: number | null = null;

    const tick = () => {
      raf = null;
      if (reduceMotion) {
        portrait.style.transform = "";
        if (img) img.style.transform = "";
        return;
      }
      curNx += (targetNx - curNx) * 0.12;
      curNy += (targetNy - curNy) * 0.12;

      const rx = (-curNy * 6.5).toFixed(2);
      const ry = (curNx * 7.5).toFixed(2);
      const ix = (curNx * 6.5).toFixed(2);
      const iy = (curNy * 5.0).toFixed(2);

      portrait.style.transform = `perspective(820px) rotateX(${rx}deg) rotateY(${ry}deg)`;
      if (img) {
        img.style.transform = `translate3d(${ix}px, ${iy}px, 0) scale(1.045)`;
      }

      if (Math.abs(targetNx - curNx) > 0.004 || Math.abs(targetNy - curNy) > 0.004) {
        raf = requestAnimationFrame(tick);
      }
    };

    const onMove = (e: PointerEvent) => {
      if (reduceMotion) return;
      const r = portrait.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      targetNx = Math.max(-1, Math.min(1, (e.clientX - cx) / Math.max(window.innerWidth * 0.45, 220)));
      targetNy = Math.max(-1, Math.min(1, (e.clientY - cy) / Math.max(window.innerHeight * 0.45, 220)));
      if (!raf) raf = requestAnimationFrame(tick);
    };

    const onLeave = () => {
      targetNx = 0;
      targetNy = 0;
      if (!raf) raf = requestAnimationFrame(tick);
    };

    hero.addEventListener("pointermove", onMove, { passive: true });
    hero.addEventListener("pointerleave", onLeave);

    return () => {
      if (raf) cancelAnimationFrame(raf);
      hero.removeEventListener("pointermove", onMove);
      hero.removeEventListener("pointerleave", onLeave);
    };
  }, [reduceMotion]);

  const dismissHintOnce = () => {
    if (!hintDismissed) {
      setTimeout(() => setHintDismissed(true), 1400);
    }
  };

  const triggerWordSplat = (e: React.MouseEvent<HTMLSpanElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    document.dispatchEvent(
      new CustomEvent("hero-word-splat", {
        detail: { x: r.left + r.width / 2, y: r.top + r.height / 2 },
      })
    );
  };

  const renderWords = (text: string) =>
    text.split(" ").map((word, idx, arr) => (
      <span key={`${word}-${idx}`}>
        <span className="word-h" onMouseEnter={triggerWordSplat}>
          {word}
        </span>
        {idx < arr.length - 1 ? " " : ""}
      </span>
    ));

  return (
    <section
      ref={heroRef}
      className="hero"
      id="hero"
      aria-labelledby="hero-title"
      onPointerMove={dismissHintOnce}
      onPointerDown={dismissHintOnce}
    >
      <FluidHeroCanvas heroId="hero" />
      <div className="container">
        <div className="hero__grid">
          <div className="hero__content">
            <p className="hero__now">{t.heroNow}</p>

            <h1 className="hero__title" id="hero-title">
              <span>{renderWords(t.heroPitchPre)}</span>{" "}
              <em>{renderWords(t.heroPitchEm)}</em>{" "}
              <span>{renderWords(t.heroPitchPost)}</span>
            </h1>

            <div className="hero__bar">
              <span className="hero__meta-line">{t.heroAvailable}</span>
              <div className="hero__cta">
                <a href="#projects" className="btn btn--primary" id="cta-projects">
                  <span>{t.btnProjects}</span>
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  className="btn btn--ghost"
                  id="cta-resume"
                  onClick={openResume}
                >
                  <FileText className="size-4" aria-hidden="true" />
                  <span>{t.btnResume}</span>
                </button>
              </div>
            </div>

            <p className="hero__proof">{t.heroProof}</p>
            <p className={`hero__hint${hintDismissed ? " is-dismissed" : ""}`}>
              {t.heroFluidHint}
            </p>
          </div>

          <aside className="hero__aside">
            <figure ref={portraitRef} className="hero-portrait" id="heroPortrait">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                ref={portraitImgRef}
                src={imgSrc}
                onError={() => setImgSrc("/assets/images/profile.jpg?v=hd")}
                alt="Foto Arsyad Grant Saputro"
                width={600}
                height={750}
                fetchPriority="high"
              />
            </figure>
            <div className="hero-portrait__links">
              <a
                href="https://linkedin.com/in/arsyadgrants"
                target="_blank"
                rel="noopener noreferrer me"
              >
                LinkedIn
              </a>
              <span>·</span>
              <a
                href="https://github.com/Syadgs"
                target="_blank"
                rel="noopener noreferrer me"
              >
                GitHub
              </a>
              <span>·</span>
              <a href="mailto:arsyadgrants@gmail.com">Email</a>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
