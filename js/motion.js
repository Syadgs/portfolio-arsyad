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

          shotBtns.forEach((b) => b.classList.toggle("is-active", b === btn));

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
          }
        });
      });

      if (frame) {
        frame.addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            frame.click();
          }
        });
      }
    });
  };
  setupProjectGalleries();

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
      timelineItems.forEach((item) => item.classList.remove("is-passed"));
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

      // B. Experience Timeline Champagne-Gold Spine + Milestone Dots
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
            onEnter: () => item.classList.add("is-passed"),
            onLeaveBack: () => item.classList.remove("is-passed"),
          });
        });
      }
    });

    // C. Desktop-Only Sticky Stacking + Subtle Experience Photo Parallax
    mm = gsap.matchMedia();
    mm.add("(min-width: 1024px) and (min-height: 700px)", () => {
      const stackWrap = $(".stack");
      const stackCards = $$(".stack__card");
      const nav = $("#nav");
      const navH = nav ? nav.offsetHeight : 64;

      if (stackWrap && stackCards.length) {
        stackWrap.classList.add("stack--on");
        stackCards.forEach((card, i) => {
          card.style.setProperty("--i", String(i));
          const nextCard = stackCards[i + 1];
          if (nextCard) {
            gsap.to(card, {
              scale: 0.955,
              y: -10,
              opacity: 0.84,
              ease: "none",
              scrollTrigger: {
                trigger: nextCard,
                start: "top bottom",
                end: `top ${navH + 22 + (i + 1) * 14}px`,
                scrub: 0.65,
              },
            });
          }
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
        if (stackWrap) stackWrap.classList.remove("stack--on");
        stackCards.forEach((c) => {
          c.style.removeProperty("--i");
          gsap.set(c, { clearProps: "transform,opacity" });
        });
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
