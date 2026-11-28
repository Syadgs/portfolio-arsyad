/* ==========================================================================
   Arsyad Grant Saputro — Minimal Progressive Enhancement Motion
   1. Pointer spotlight on featured project cards (.stack__card)
   2. Subtle magnetic CTA micro-pull (.btn--primary, .nav__status)
   3. Generic multi-project screenshot switcher ([data-gallery])
   4. Scroll dynamics: Sticky stacking, Manifesto word illumination,
      Timeline progress spine + milestone dots, & Experience photo parallax
   ========================================================================== */
(() => {
  const { gsap, ScrollTrigger } = window;
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];

  const isMotionDisabled = () =>
    window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
    document.documentElement.classList.contains("reduce-motion");

  /* ==========================================================================
     1. POINTER SPOTLIGHT ON FEATURED PROJECT CARDS & MAGNETIC PRIMARY CTAs
     ========================================================================== */
  if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    const spotlightState = new WeakMap();
    let activeCard = null;
    let rafId = null;

    const tickSpotlight = () => {
      rafId = null;
      if (!activeCard) return;
      const st = spotlightState.get(activeCard);
      if (!st) return;

      st.cx += (st.tx - st.cx) * 0.18;
      st.cy += (st.ty - st.cy) * 0.18;

      activeCard.style.setProperty("--mx", `${st.cx.toFixed(1)}px`);
      activeCard.style.setProperty("--my", `${st.cy.toFixed(1)}px`);

      if (Math.abs(st.tx - st.cx) > 0.25 || Math.abs(st.ty - st.cy) > 0.25) {
        rafId = requestAnimationFrame(tickSpotlight);
      }
    };

    document.addEventListener(
      "pointermove",
      (e) => {
        if (isMotionDisabled()) return;
        const card = e.target.closest?.(".stack__card");
        if (!card) {
          activeCard = null;
          return;
        }
        const r = card.getBoundingClientRect();
        const tx = e.clientX - r.left;
        const ty = e.clientY - r.top;

        let st = spotlightState.get(card);
        if (!st) {
          st = { tx, ty, cx: tx, cy: ty };
          spotlightState.set(card, st);
          card.style.setProperty("--mx", `${tx.toFixed(1)}px`);
          card.style.setProperty("--my", `${ty.toFixed(1)}px`);
        } else {
          st.tx = tx;
          st.ty = ty;
        }
        activeCard = card;
        if (!rafId) rafId = requestAnimationFrame(tickSpotlight);
      },
      { passive: true }
    );

    // Subtle ±4px magnetic pull on primary CTA buttons
    $$(".btn--primary, .nav__status").forEach((btn) => {
      btn.addEventListener("pointermove", (e) => {
        if (isMotionDisabled()) return;
        const r = btn.getBoundingClientRect();
        const dx = ((e.clientX - r.left) / Math.max(r.width, 1) - 0.5) * 8;
        const dy = ((e.clientY - r.top) / Math.max(r.height, 1) - 0.5) * 6;
        btn.style.transform = `translate3d(${dx.toFixed(1)}px, ${(dy - 1).toFixed(1)}px, 0)`;
      });
      btn.addEventListener("pointerleave", () => {
        btn.style.transform = "";
      });
    });
  }

  /* ==========================================================================
     1b. INTERACTIVE 2-LAYER CURSOR-FOLLOWING HERO PORTRAIT (Direct Transform)
     ========================================================================== */
  const heroPortrait = $("#heroPortrait");
  const heroPortraitImg = heroPortrait ? $("img", heroPortrait) : null;
  const heroSection = $("#hero");
  if (heroPortrait && heroSection && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    let targetNx = 0, targetNy = 0, curNx = 0, curNy = 0, portRaf = null;

    const tickPortrait = () => {
      portRaf = null;
      if (isMotionDisabled()) {
        heroPortrait.style.transform = "";
        if (heroPortraitImg) heroPortraitImg.style.transform = "";
        return;
      }
      curNx += (targetNx - curNx) * 0.12;
      curNy += (targetNy - curNy) * 0.12;

      const rx = (-curNy * 6.5).toFixed(2);
      const ry = (curNx * 7.5).toFixed(2);
      const ix = (curNx * 6.5).toFixed(2);
      const iy = (curNy * 5.0).toFixed(2);

      // Direct element transforms — avoids parent CSS-variable inheritance recalc storm
      heroPortrait.style.transform = `perspective(820px) rotateX(${rx}deg) rotateY(${ry}deg)`;
      if (heroPortraitImg) {
        heroPortraitImg.style.transform = `translate3d(${ix}px, ${iy}px, 0) scale(1.045)`;
      }

      if (Math.abs(targetNx - curNx) > 0.004 || Math.abs(targetNy - curNy) > 0.004) {
        portRaf = requestAnimationFrame(tickPortrait);
      }
    };

    heroSection.addEventListener(
      "pointermove",
      (e) => {
        if (isMotionDisabled()) return;
        const r = heroPortrait.getBoundingClientRect();
        const cx = r.left + r.width / 2;
        const cy = r.top + r.height / 2;
        targetNx = Math.max(-1, Math.min(1, (e.clientX - cx) / Math.max(window.innerWidth * 0.45, 220)));
        targetNy = Math.max(-1, Math.min(1, (e.clientY - cy) / Math.max(window.innerHeight * 0.45, 220)));
        if (!portRaf) portRaf = requestAnimationFrame(tickPortrait);
      },
      { passive: true }
    );

    heroSection.addEventListener("pointerleave", () => {
      targetNx = 0;
      targetNy = 0;
      if (!portRaf) portRaf = requestAnimationFrame(tickPortrait);
    });

    document.addEventListener("motionchange", () => {
      targetNx = 0;
      targetNy = 0;
      tickPortrait();
    });
  }

  /* ==========================================================================
     2. GENERIC MULTI-PROJECT SCREENSHOT SWITCHER (AquaLife, RWPay, Kalisari)
     ========================================================================== */
  const setupProjectGalleries = () => {
    $$("[data-gallery]").forEach((gallery) => {
      const shotBtns = $$("[data-shot-src]", gallery);
      const img = $("[data-gallery-img]", gallery);
      const frame = $("[data-gallery-btn]", gallery);
      if (!img) return;

      shotBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
          const src = btn.dataset.shotSrc;
          const title = btn.dataset.shotTitle || "Project Preview";
          const isContain = btn.dataset.shotFit === "contain";

          shotBtns.forEach((b) => {
            const active = b === btn;
            b.classList.toggle("is-active", active);
            b.setAttribute("aria-pressed", String(active));
          });

          if (src && img.getAttribute("src") !== src) {
            img.classList.add("is-fading");
            setTimeout(() => {
              img.src = src;
              img.alt = title;
              img.classList.toggle("is-contain", isContain);
              img.classList.remove("is-fading");
            }, 120);
          } else {
            img.classList.toggle("is-contain", isContain);
          }

          if (frame && src) {
            frame.dataset.openCert = src;
            frame.dataset.certName = title;
            frame.setAttribute("aria-label", title);
          }
        });
      });
    });
  };
  setupProjectGalleries();

  /* ==========================================================================
     2b. KINETIC SCROLL-REACTIVE TECH TICKER
     ========================================================================== */
  const kineticTrack = $("#kineticTrack");
  if (kineticTrack) {
    let offset = 0;
    let baseSpeed = 0.55;
    let velocityBoost = 0;
    let hovered = false;
    let lastScrollY = window.scrollY;
    let trackRaf = null;
    let cachedGroupW = 0;

    const measureGroup = () => {
      const firstGroup = kineticTrack.firstElementChild;
      cachedGroupW = firstGroup ? firstGroup.offsetWidth : 0;
    };
    measureGroup();
    if ("ResizeObserver" in window && kineticTrack.firstElementChild) {
      new ResizeObserver(measureGroup).observe(kineticTrack.firstElementChild);
    } else {
      window.addEventListener("resize", measureGroup, { passive: true });
    }

    kineticTrack.parentElement?.addEventListener("mouseenter", () => { hovered = true; });
    kineticTrack.parentElement?.addEventListener("mouseleave", () => { hovered = false; });

    window.addEventListener(
      "scroll",
      () => {
        const dy = window.scrollY - lastScrollY;
        lastScrollY = window.scrollY;
        if (!isMotionDisabled()) {
          velocityBoost = Math.max(-5, Math.min(5, velocityBoost + dy * 0.08));
        }
      },
      { passive: true }
    );

    const tickMarquee = () => {
      trackRaf = null;
      if (isMotionDisabled()) {
        kineticTrack.style.transform = "";
        return;
      }
      if (cachedGroupW > 0 && !hovered) {
        offset -= baseSpeed + velocityBoost;
        velocityBoost *= 0.92;
        if (Math.abs(velocityBoost) < 0.02) velocityBoost = 0;
        if (offset <= -cachedGroupW) offset += cachedGroupW;
        if (offset > 0) offset -= cachedGroupW;
        kineticTrack.style.transform = `translate3d(${offset.toFixed(1)}px, 0, 0)`;
      }
      trackRaf = requestAnimationFrame(tickMarquee);
    };

    const syncTicker = () => {
      if (isMotionDisabled()) {
        if (trackRaf) cancelAnimationFrame(trackRaf);
        trackRaf = null;
        kineticTrack.style.transform = "";
      } else if (!trackRaf) {
        trackRaf = requestAnimationFrame(tickMarquee);
      }
    };
    document.addEventListener("motionchange", syncTicker);
    syncTicker();
  }

  /* ==========================================================================
     2b2. EDITORIAL METHOD LEDGER (Sliding Hairline Rail + Blur-Masked Crossfade)
     ========================================================================== */
  const methodLedger = $("#methodLedger");
  const methodTabs = $$("[data-method-idx]", methodLedger || document);
  const methodRail = $("#methodRail");
  const methodReadout = $("#methodReadout");
  const methodDesc = $("#methodDesc");
  const methodTag = $("#methodTag");
  const methodLink = $("#methodLink");
  if (methodLedger && methodTabs.length && methodRail && methodReadout) {
    const STEP_KEYS = [
      { desc: "methodStep1Desc", tag: "methodStep1Tag", href: "#projects" },
      { desc: "methodStep2Desc", tag: "methodStep2Tag", href: "#projects" },
      { desc: "methodStep3Desc", tag: "methodStep3Tag", href: "#publications" },
    ];
    let activeMethodIdx = 0;
    let swapTimer = null;

    const positionRail = (idx) => {
      const btn = methodTabs[idx];
      if (!btn) return;
      const top = btn.offsetTop;
      const h = btn.offsetHeight;
      methodRail.style.transform = `translate3d(0, ${top}px, 0) scaleY(${(h / 52).toFixed(4)})`;
    };

    const setMethodStep = (idx, animate = true) => {
      const cfg = STEP_KEYS[idx];
      if (!cfg) return;
      activeMethodIdx = idx;

      methodTabs.forEach((btn, i) => {
        const active = i === idx;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-selected", String(active));
      });
      positionRail(idx);
      methodReadout.setAttribute("aria-labelledby", `methodTab${idx}`);

      const applyCopy = () => {
        const lang = document.documentElement.lang === "en" ? "en" : "id";
        const dict = window.TRANSLATIONS?.[lang] || {};
        if (methodDesc) {
          methodDesc.setAttribute("data-i18n", cfg.desc);
          if (dict[cfg.desc]) methodDesc.innerHTML = dict[cfg.desc];
        }
        if (methodTag) {
          methodTag.setAttribute("data-i18n", cfg.tag);
          if (dict[cfg.tag]) methodTag.innerHTML = dict[cfg.tag];
        }
        if (methodLink) methodLink.setAttribute("href", cfg.href);
        methodReadout.classList.remove("is-swapping");
      };

      if (swapTimer) {
        clearTimeout(swapTimer);
        swapTimer = null;
      }
      if (animate && !isMotionDisabled()) {
        methodReadout.classList.add("is-swapping");
        swapTimer = setTimeout(applyCopy, 130);
      } else {
        applyCopy();
      }
    };

    methodTabs.forEach((btn, idx) => {
      btn.addEventListener("click", () => {
        if (idx !== activeMethodIdx) setMethodStep(idx, true);
      });
      btn.addEventListener("keydown", (e) => {
        if (e.key === "ArrowDown" || e.key === "ArrowRight") {
          e.preventDefault();
          const next = (idx + 1) % methodTabs.length;
          methodTabs[next].focus();
          setMethodStep(next, true);
        } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
          e.preventDefault();
          const prev = (idx - 1 + methodTabs.length) % methodTabs.length;
          methodTabs[prev].focus();
          setMethodStep(prev, true);
        }
      });
    });

    const refreshRail = () => positionRail(activeMethodIdx);
    window.addEventListener("resize", refreshRail, { passive: true });
    document.addEventListener("langchange", () => requestAnimationFrame(refreshRail));
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(refreshRail);
    }
    setMethodStep(0, false);
  }

  /* ==========================================================================
     2c. INTERACTIVE DESKTOP SPLIT-STAGE FOR FEATURED PROJECTS
     ========================================================================== */
  const workStage = $("#workStage");
  const workChapters = $$(".work-chapter");
  const workStageCounter = $("#workStageCounter");
  const workStageName = $("#workStageName");
  const workStageImg = $("#workStageImg");
  const workStageShot = $("#workStageShot");
  const workStageTabs = $("#workStageTabs");
  const workStageList = $("#workStageList");
  const workStageDots = $$("[data-stage-jump]");
  let activeStageIdx = 0;

  const setStageImage = (src, title, isContain, animate = true) => {
    if (!workStageImg || !src) return;
    const changed = workStageImg.getAttribute("src") !== src;
    const apply = () => {
      workStageImg.src = src;
      workStageImg.alt = title;
      workStageImg.classList.toggle("is-contain", Boolean(isContain));
      workStageImg.classList.remove("is-fading");
    };
    if (animate && changed) {
      workStageImg.classList.add("is-fading");
      setTimeout(apply, 120);
    } else {
      apply();
    }
    if (workStageShot) {
      workStageShot.dataset.openCert = src;
      workStageShot.dataset.certName = title;
      workStageShot.setAttribute("aria-label", title);
    }
  };

  const renderWorkStage = (idx, animate = true) => {
    const chapter = workChapters[idx];
    if (!chapter || !workStage) return;
    activeStageIdx = idx;

    workChapters.forEach((c, i) => c.classList.toggle("is-active", i === idx));
    workStageDots.forEach((d, i) => {
      const on = i === idx;
      d.classList.toggle("is-active", on);
      d.setAttribute("aria-selected", String(on));
    });

    if (workStageCounter) {
      workStageCounter.textContent = `${String(idx + 1).padStart(2, "0")} / ${String(workChapters.length).padStart(2, "0")}`;
    }
    if (workStageName) {
      const titleEl = $(".project-card__title", chapter);
      workStageName.textContent = titleEl ? titleEl.textContent.trim() : chapter.dataset.stageTitle || "";
    }

    const sourceTabs = $$(".work-chapter__mobile-preview [data-shot-src]", chapter);
    if (workStageTabs) {
      workStageTabs.innerHTML = "";
      sourceTabs.forEach((srcBtn, tIdx) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "preview-tab" + (tIdx === 0 ? " is-active" : "");
        b.setAttribute("aria-pressed", String(tIdx === 0));
        b.textContent = srcBtn.textContent.trim();
        b.dataset.shotSrc = srcBtn.dataset.shotSrc || "";
        b.dataset.shotTitle = srcBtn.dataset.shotTitle || "";
        b.dataset.shotFit = srcBtn.dataset.shotFit || "cover";
        b.addEventListener("click", () => {
          $$("button", workStageTabs).forEach((tb) => {
            const active = tb === b;
            tb.classList.toggle("is-active", active);
            tb.setAttribute("aria-pressed", String(active));
          });
          setStageImage(b.dataset.shotSrc, b.dataset.shotTitle, b.dataset.shotFit === "contain", true);
        });
        workStageTabs.appendChild(b);
      });
    }

    if (sourceTabs[0]) {
      setStageImage(
        sourceTabs[0].dataset.shotSrc,
        sourceTabs[0].dataset.shotTitle || "",
        sourceTabs[0].dataset.shotFit === "contain",
        animate
      );
    }

    const sourceList = $(".work-chapter__mobile-preview .preview-list", chapter);
    if (workStageList && sourceList) {
      workStageList.innerHTML = sourceList.innerHTML;
    }
  };

  if (workStage && workChapters.length) {
    workChapters.forEach((ch, idx) => {
      ch.addEventListener("click", (e) => {
        if (e.target.closest("a, button, .project-shot")) return;
        if (idx !== activeStageIdx) renderWorkStage(idx, true);
      });
    });
    workStageDots.forEach((dot) => {
      dot.addEventListener("click", () => {
        const idx = Number(dot.dataset.stageJump || 0);
        renderWorkStage(idx, true);
        workChapters[idx]?.scrollIntoView({ behavior: isMotionDisabled() ? "auto" : "smooth", block: "center" });
      });
    });
    renderWorkStage(0, false);
    document.addEventListener("langchange", () => requestAnimationFrame(() => renderWorkStage(activeStageIdx, false)));
  }

  /* ==========================================================================
     3. DYNAMIC SCROLL CHOREOGRAPHY (GSAP & ScrollTrigger)
     ========================================================================== */
  if (!gsap || !ScrollTrigger) return;
  gsap.registerPlugin(ScrollTrigger);

  let motionCtx = null;
  let mm = null;

  const initScrollDynamics = () => {
    if (motionCtx) {
      motionCtx.revert();
      motionCtx = null;
    }
    if (mm) {
      mm.revert();
      mm = null;
    }

    const manifestoEl = $(".manifesto__text");
    const timelineEl = $(".timeline");
    const timelineProgress = $("#timelineProgress");
    const timelineItems = $$(".timeline-item");

    if (isMotionDisabled()) {
      manifestoEl?.classList.remove("has-scroll-words");
      $$(".word-h", manifestoEl || document).forEach((w) => w.classList.remove("is-lit"));
      if (timelineProgress) timelineProgress.style.transform = "";
      timelineItems.forEach((item) => item.classList.remove("is-passed", "is-current"));
      return;
    }

    motionCtx = gsap.context(() => {
      // A. Manifesto Scroll-Scrubbed Word Illumination
      if (manifestoEl) {
        const words = $$(".word-h", manifestoEl);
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

      // B. Experience Timeline Champagne-Gold Spine + Active Milestone Glow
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
              timelineItems.forEach((it) => it.classList.toggle("is-current", it === item));
            },
            onEnterBack: () => {
              timelineItems.forEach((it) => it.classList.toggle("is-current", it === item));
            },
            onLeaveBack: () => {
              item.classList.remove("is-passed", "is-current");
            },
          });
        });
      }
    });

    // C. Desktop-Only Split-Stage Scroll Sync + Subtle Experience Photo Parallax
    mm = gsap.matchMedia();
    mm.add("(min-width: 1024px)", () => {
      if (workStage && workChapters.length) {
        workChapters.forEach((ch, idx) => {
          ScrollTrigger.create({
            trigger: ch,
            start: "top 56%",
            end: "bottom 44%",
            onEnter: () => { if (activeStageIdx !== idx) renderWorkStage(idx, true); },
            onEnterBack: () => { if (activeStageIdx !== idx) renderWorkStage(idx, true); },
          });
        });
      }

      const expImgs = $$(".timeline-image-item img, .timeline-image-slot:not(.timeline-image-slot--duo):not(.timeline-image-slot--trio):not(.timeline-image-slot--quad) img");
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
  };

  initScrollDynamics();

  // Re-sync when user toggles #motionToggle or switches ID/EN language (which re-wraps .word-h)
  document.addEventListener("motionchange", initScrollDynamics);
  document.addEventListener("langchange", () => requestAnimationFrame(initScrollDynamics));
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      if (!isMotionDisabled()) ScrollTrigger.refresh();
    });
  }
})();
