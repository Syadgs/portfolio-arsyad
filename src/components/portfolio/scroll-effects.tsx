"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { usePortfolio } from "@/components/providers/portfolio-provider";

gsap.registerPlugin(ScrollTrigger);

interface ScrollEffectsProps {
  onSectionChange?: (sectionId: string) => void;
  onChapterChange?: (index: number) => void;
  enableAmbientVideo?: boolean;
  alwaysActiveAmbient?: boolean;
}

const SCRAMBLE_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/·—";

function scrambleElement(el: HTMLElement) {
  const original = el.dataset.scrambleOriginal || el.textContent || "";
  if (!original.trim()) return;
  el.dataset.scrambleOriginal = original;

  let frame = 0;
  const totalFrames = Math.min(20, Math.max(10, original.length));
  const tick = () => {
    frame += 1;
    const revealed = Math.floor((frame / totalFrames) * original.length);
    let out = "";
    for (let i = 0; i < original.length; i++) {
      const ch = original[i];
      if (i < revealed || ch === " " || ch === "·" || ch === "/") {
        out += ch;
      } else {
        out += SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)];
      }
    }
    el.textContent = out;
    if (frame < totalFrames) {
      requestAnimationFrame(tick);
    } else {
      el.textContent = original;
    }
  };
  requestAnimationFrame(tick);
}

export function ScrollEffects({
  onSectionChange,
  onChapterChange,
  enableAmbientVideo = true,
  alwaysActiveAmbient = false,
}: ScrollEffectsProps) {
  const { reduceMotion, lang } = usePortfolio();
  const progressRef = useRef<HTMLSpanElement>(null);
  const ambientRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  // 1. Lenis Smooth Inertial Scroll synced cleanly with GSAP ScrollTrigger
  useEffect(() => {
    const prefersReduced =
      reduceMotion || window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.95,
    });

    lenis.on("scroll", ScrollTrigger.update);

    const raf = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    // Smooth anchor links via Lenis
    const onAnchorClick = (e: MouseEvent) => {
      const anchor = (e.target as HTMLElement | null)?.closest?.('a[href^="#"]');
      if (!anchor) return;
      const href = anchor.getAttribute("href");
      if (!href || href === "#") return;
      const target = document.getElementById(href.slice(1));
      if (!target) return;
      e.preventDefault();
      lenis.scrollTo(target, { offset: -78 });
    };
    document.addEventListener("click", onAnchorClick);

    return () => {
      document.removeEventListener("click", onAnchorClick);
      gsap.ticker.remove(raf);
      lenis.destroy();
    };
  }, [reduceMotion]);

  // 2. Reading progress bar + Scrollspy + Ambient video activation
  useEffect(() => {
    const progressEl = progressRef.current;
    const ambientEl = ambientRef.current;
    const videoEl = videoRef.current;
    const sectionIds = [
      "hero",
      "projects",
      "publications",
      "experience",
      "skills",
      "certifications",
      "connect",
    ];
    let ambientLoaded = false;
    let lastActiveId = "";
    let targetPct = 0;
    let displayPct = 0;
    let progressRaf: number | null = null;
    let scrollTicking = false;

    const animateProgress = () => {
      progressRaf = null;
      displayPct += (targetPct - displayPct) * 0.16;
      if (Math.abs(targetPct - displayPct) < 0.0008) displayPct = targetPct;
      if (progressEl) progressEl.style.transform = `scaleX(${displayPct})`;
      if (displayPct !== targetPct) progressRaf = requestAnimationFrame(animateProgress);
    };

    const syncAmbient = () => {
      if (!enableAmbientVideo || !ambientEl || !videoEl) return;
      const reduced =
        reduceMotion || window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduced || document.hidden) {
        ambientEl.classList.remove("is-active");
        if (!videoEl.paused) videoEl.pause();
        return;
      }

      if (alwaysActiveAmbient) {
        if (!ambientLoaded) {
          ambientLoaded = true;
          videoEl.src = "/assets/videos/4990231-hd_1920_1080_30fps.mp4";
          videoEl.playbackRate = 0.65;
        }
        ambientEl.classList.add("is-active");
        if (videoEl.paused) videoEl.play().catch(() => {});
        return;
      }

      const projectsEl = document.getElementById("projects");
      if (!projectsEl) return;
      const top = projectsEl.getBoundingClientRect().top;

      if (!ambientLoaded && top <= window.innerHeight * 1.4) {
        ambientLoaded = true;
        videoEl.src = "/assets/videos/4990231-hd_1920_1080_30fps.mp4";
        videoEl.playbackRate = 0.65;
      }
      const active = top <= window.innerHeight * 0.72;
      ambientEl.classList.toggle("is-active", active);
      if (active) {
        if (ambientLoaded && videoEl.paused) videoEl.play().catch(() => {});
      } else if (!videoEl.paused) {
        videoEl.pause();
      }
    };

    const update = () => {
      scrollTicking = false;
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      targetPct = max > 0 ? Math.min(Math.max(y / max, 0), 1) : 0;

      if (reduceMotion) {
        displayPct = targetPct;
        if (progressEl) progressEl.style.transform = `scaleX(${displayPct})`;
      } else if (!progressRaf) {
        progressRaf = requestAnimationFrame(animateProgress);
      }

      if (onSectionChange) {
        const probe = window.innerHeight * 0.35;
        let activeId = "hero";
        sectionIds.forEach((id) => {
          const el = document.getElementById(id);
          if (el && el.getBoundingClientRect().top <= probe) activeId = id;
        });
        if (activeId !== lastActiveId) {
          lastActiveId = activeId;
          onSectionChange(activeId);
        }
      }

      syncAmbient();
    };

    const onScroll = () => {
      if (!scrollTicking) {
        scrollTicking = true;
        requestAnimationFrame(update);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", update, { passive: true });
    document.addEventListener("visibilitychange", syncAmbient);
    update();

    return () => {
      if (progressRaf) cancelAnimationFrame(progressRaf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", update);
      document.removeEventListener("visibilitychange", syncAmbient);
    };
  }, [reduceMotion, onSectionChange, enableAmbientVideo, alwaysActiveAmbient]);

  // 3. Intersection reveal observer (.reveal -> .is-in) + Static Monospace Scramble (never touch React-controlled counters!)
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>(".reveal"));
    const scrambleEls = Array.from(
      document.querySelectorAll<HTMLElement>(
        ".project-card__index, .pub-entry__kicker"
      )
    );

    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        visible.forEach((e, idx) => {
          const target = e.target as HTMLElement;
          target.style.setProperty("--reveal-delay", `${Math.min(idx * 55, 220)}ms`);
          target.classList.add("is-in");
          io.unobserve(target);
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
    );
    els.forEach((el) => io.observe(el));

    const scrambleIo =
      !reduceMotion && scrambleEls.length
        ? new IntersectionObserver(
            (entries) => {
              entries.forEach((e) => {
                if (e.isIntersecting) {
                  scrambleElement(e.target as HTMLElement);
                  scrambleIo?.unobserve(e.target);
                }
              });
            },
            { threshold: 0.4 }
          )
        : null;
    scrambleEls.forEach((el) => scrambleIo?.observe(el));

    return () => {
      io.disconnect();
      scrambleIo?.disconnect();
    };
  }, [reduceMotion]);

  // 4. Desktop Tactile Ink-Halo Cursor + 3D Specular Glass Spotlight + Magnetic Physics CTAs
  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    const cursorEl = document.createElement("div");
    cursorEl.className = "ink-cursor";
    cursorEl.setAttribute("aria-hidden", "true");
    document.body.appendChild(cursorEl);

    let cx = -100,
      cy = -100,
      tx = -100,
      ty = -100;
    let curRaf: number | null = null;
    let activeTiltedCard: HTMLElement | null = null;

    const tickCursor = () => {
      curRaf = null;
      cx += (tx - cx) * 0.22;
      cy += (ty - cy) * 0.22;
      cursorEl.style.transform = `translate3d(${cx.toFixed(1)}px, ${cy.toFixed(1)}px, 0) translate(-50%, -50%)`;
      if (Math.abs(tx - cx) > 0.2 || Math.abs(ty - cy) > 0.2) {
        curRaf = requestAnimationFrame(tickCursor);
      }
    };

    const onMove = (e: PointerEvent) => {
      if (reduceMotion) return;
      tx = e.clientX;
      ty = e.clientY;
      if (!cursorEl.classList.contains("is-visible")) {
        cx = tx;
        cy = ty;
        cursorEl.classList.add("is-visible");
      }
      const target = e.target as HTMLElement | null;
      const hoverText = Boolean(
        target?.closest?.(".hero__title, .manifesto__text, .sec-title")
      );
      const hoverUI = Boolean(
        target?.closest?.(
          "a, button, .project-shot, .timeline-image-item, .cert-row--interactive"
        )
      );
      cursorEl.classList.toggle("is-hover-text", hoverText);
      cursorEl.classList.toggle("is-hover-ui", !hoverText && hoverUI);
      if (!curRaf) curRaf = requestAnimationFrame(tickCursor);

      // Update specular spotlight + subtle 3D tilt on compact glass cards
      const card = target?.closest?.<HTMLElement>(
        ".mini-card, .edu-card, .social-item, .work-stage__sticky, .archive-card, .timeline-card"
      );
      if (activeTiltedCard && activeTiltedCard !== card) {
        activeTiltedCard.style.transform = "";
        activeTiltedCard = null;
      }
      if (card) {
        const r = card.getBoundingClientRect();
        const lx = e.clientX - r.left;
        const ly = e.clientY - r.top;
        card.style.setProperty("--spot-x", `${lx.toFixed(1)}px`);
        card.style.setProperty("--spot-y", `${ly.toFixed(1)}px`);

        if (card.matches(".mini-card, .social-item, .edu-card")) {
          const rx = ((ly / Math.max(r.height, 1) - 0.5) * -5).toFixed(2);
          const ry = ((lx / Math.max(r.width, 1) - 0.5) * 6).toFixed(2);
          card.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-2px)`;
          activeTiltedCard = card;
        }
      }
    };

    const onLeave = () => {
      cursorEl.classList.remove("is-visible");
      if (activeTiltedCard) {
        activeTiltedCard.style.transform = "";
        activeTiltedCard = null;
      }
    };

    const magneticEls = Array.from(
      document.querySelectorAll<HTMLElement>(
        ".btn--primary, .btn--ghost, .nav__status, .copy-btn"
      )
    );
    const magCleanups: Array<() => void> = [];
    magneticEls.forEach((btn) => {
      const onBtnMove = (e: PointerEvent) => {
        if (reduceMotion) return;
        const r = btn.getBoundingClientRect();
        const dx = ((e.clientX - r.left) / Math.max(r.width, 1) - 0.5) * 10;
        const dy = ((e.clientY - r.top) / Math.max(r.height, 1) - 0.5) * 7;
        btn.style.transform = `translate3d(${dx.toFixed(1)}px, ${(dy - 1).toFixed(1)}px, 0)`;
      };
      const onBtnLeave = () => {
        btn.style.transform = "";
      };
      btn.addEventListener("pointermove", onBtnMove);
      btn.addEventListener("pointerleave", onBtnLeave);
      magCleanups.push(() => {
        btn.removeEventListener("pointermove", onBtnMove);
        btn.removeEventListener("pointerleave", onBtnLeave);
        btn.style.transform = "";
      });
    });

    document.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);

    return () => {
      if (curRaf) cancelAnimationFrame(curRaf);
      document.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      magCleanups.forEach((fn) => fn());
      if (activeTiltedCard) activeTiltedCard.style.transform = "";
      cursorEl.remove();
    };
  }, [reduceMotion, lang]);

  // 5. GSAP ScrollTrigger Choreography: Manifesto Word Illumination, Timeline Spine, Split-Stage Sync & Parallax
  useEffect(() => {
    const prefersReduced =
      reduceMotion || window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const manifestoEl = document.querySelector<HTMLElement>(".manifesto__text");
    const timelineEl = document.querySelector<HTMLElement>(".timeline");
    const timelineProgress = document.getElementById("timelineProgress");
    const timelineItems = Array.from(
      document.querySelectorAll<HTMLElement>(".timeline-item")
    );
    const workChapters = Array.from(
      document.querySelectorAll<HTMLElement>(".work-chapter")
    );

    if (prefersReduced) {
      manifestoEl?.classList.remove("has-scroll-words");
      if (timelineProgress) timelineProgress.style.transform = "";
      timelineItems.forEach((item) => item.classList.remove("is-passed", "is-current"));
      return;
    }

    const ctx = gsap.context(() => {
      // A. Manifesto Scroll-Scrubbed Word Illumination
      if (manifestoEl) {
        const words = Array.from(manifestoEl.querySelectorAll<HTMLElement>(".word-h"));
        if (words.length) {
          manifestoEl.classList.add("has-scroll-words");
          ScrollTrigger.create({
            trigger: manifestoEl,
            start: "top 86%",
            end: "bottom 42%",
            scrub: true,
            onUpdate: (self) => {
              const litCount = Math.round(self.progress * words.length);
              words.forEach((w, idx) => w.classList.toggle("is-lit", idx < litCount));
            },
          });
        }
      }

      // B. Experience Timeline Champagne-Gold Spine + Milestone Glow
      if (timelineEl && timelineProgress) {
        gsap.fromTo(
          timelineProgress,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: timelineEl,
              start: "top 68%",
              end: "bottom 65%",
              scrub: 0.35,
            },
          }
        );

        timelineItems.forEach((item) => {
          ScrollTrigger.create({
            trigger: item,
            start: "top 66%",
            end: "bottom 44%",
            onEnter: () => {
              item.classList.add("is-passed");
              timelineItems.forEach((it) =>
                it.classList.toggle("is-current", it === item)
              );
            },
            onEnterBack: () => {
              timelineItems.forEach((it) =>
                it.classList.toggle("is-current", it === item)
              );
            },
            onLeaveBack: () => {
              item.classList.remove("is-passed", "is-current");
            },
          });
        });
      }
    });

    // C. Desktop Split-Stage Chapter Sync + Experience Photo Parallax
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px)", () => {
      if (workChapters.length && onChapterChange) {
        workChapters.forEach((ch, idx) => {
          ScrollTrigger.create({
            trigger: ch,
            start: "top 55%",
            end: "bottom 45%",
            onEnter: () => onChapterChange(idx),
            onEnterBack: () => onChapterChange(idx),
          });
        });
      }

      const expImgs = Array.from(
        document.querySelectorAll<HTMLImageElement>(".timeline-image-item img")
      );
      expImgs.forEach((img) => {
        gsap.fromTo(
          img,
          { yPercent: -4, scale: 1.08 },
          {
            yPercent: 4,
            scale: 1.08,
            ease: "none",
            scrollTrigger: {
              trigger: img.parentElement,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.7,
            },
          }
        );
      });

      return () => {
        expImgs.forEach((img) => gsap.set(img, { clearProps: "transform" }));
      };
    });

    // Refresh ScrollTrigger once fonts settle so sticky/chapter triggers are 100% accurate
    const refreshTimer = setTimeout(() => ScrollTrigger.refresh(), 250);
    if (document.fonts?.ready) {
      document.fonts.ready.then(() => ScrollTrigger.refresh());
    }

    return () => {
      clearTimeout(refreshTimer);
      ctx.revert();
      mm.revert();
    };
  }, [reduceMotion, lang, onChapterChange]);

  return (
    <>
      <div className="film-grain" aria-hidden="true" />

      <div className="scroll-progress" aria-hidden="true">
        <span ref={progressRef} id="scrollProgressBar" />
      </div>

      {enableAmbientVideo && (
        <div
          ref={ambientRef}
          className={`ambient-matrix${alwaysActiveAmbient ? " is-active" : ""}`}
          id="ambientMatrix"
          aria-hidden="true"
        >
          <video
            ref={videoRef}
            className="ambient-matrix__video"
            id="ambientMatrixVideo"
            muted
            loop
            playsInline
            preload="none"
          />
          <div className="ambient-matrix__veil" />
        </div>
      )}
    </>
  );
}
