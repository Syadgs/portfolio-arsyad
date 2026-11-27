/* ==========================================================================
   Arsyad Grant Saputro — Award-style Motion & Scroll Choreography
   Lenis smooth scroll + GSAP ScrollTrigger progressive enhancement
   ========================================================================== */
(() => {
  const ok = window.gsap && window.ScrollTrigger;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!ok || reduce) {
    document.documentElement.classList.add("no-motion");
    return;
  }

  const { gsap, ScrollTrigger } = window;
  gsap.registerPlugin(ScrollTrigger);
  document.documentElement.classList.add("has-motion");

  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const nav = $("#nav");
  const mobileMenu = $("#mobileMenu");
  const getNavH = () => (nav ? nav.offsetHeight : 60);

  /* ==========================================================================
     1. LENIS INERTIAL SMOOTH SCROLL + MODAL LOCK SYNC
     ========================================================================== */
  let lenis = null;
  if (window.Lenis) {
    lenis = new window.Lenis({
      lerp: 0.1,
      wheelMultiplier: 1,
      smoothWheel: true,
    });
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add((time) => lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);

    // Smooth anchor navigation via Lenis
    document.addEventListener("click", (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;
      const hash = link.getAttribute("href");
      if (!hash || hash === "#") return;
      const target = document.getElementById(hash.slice(1));
      if (!target) return;
      e.preventDefault();
      lenis.scrollTo(target, {
        offset: -(getNavH() + 12),
        duration: 1.2,
      });
    });

    // Sync body.is-locked (modals / mobile menu) with Lenis
    const syncLenisLock = () => {
      if (document.body.classList.contains("is-locked")) {
        lenis.stop();
      } else {
        lenis.start();
      }
    };
    const lockObserver = new MutationObserver(syncLenisLock);
    lockObserver.observe(document.body, { attributes: true, attributeFilter: ["class"] });
    syncLenisLock();
  }

  /* ==========================================================================
     2. WORD/LINE SPLIT HELPER (PRESERVES INLINE ELEMENTS LIKE <em>, <span>)
     ========================================================================== */
  function wrapWordsInNode(el, innerClass) {
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, null);
    const textNodes = [];
    let n;
    while ((n = walker.nextNode())) {
      if (n.nodeValue && n.nodeValue.trim().length > 0) textNodes.push(n);
    }

    const created = [];
    textNodes.forEach((node) => {
      const parts = node.nodeValue.split(/(\s+)/);
      const frag = document.createDocumentFragment();
      parts.forEach((part) => {
        if (!part) return;
        if (/^\s+$/.test(part)) {
          frag.appendChild(document.createTextNode(part));
        } else if (innerClass) {
          const outer = document.createElement("span");
          outer.className = "w";
          const inner = document.createElement("span");
          inner.className = innerClass;
          inner.textContent = part;
          outer.appendChild(inner);
          frag.appendChild(outer);
          created.push(inner);
        } else {
          const span = document.createElement("span");
          span.className = "sw";
          span.textContent = part;
          frag.appendChild(span);
          created.push(span);
        }
      });
      node.parentNode.replaceChild(frag, node);
    });
    return created;
  }

  const splitTriggers = [];
  function initSplits(skipAnimation = false) {
    splitTriggers.forEach((t) => t.kill());
    splitTriggers.length = 0;

    $$("[data-split]").forEach((el) => {
      const words = wrapWordsInNode(el, "w__i");
      if (!words.length) return;
      if (skipAnimation) {
        gsap.set(words, { yPercent: 0, clearProps: "transform" });
        return;
      }

      const isHero = el.id === "hero-title";
      gsap.set(words, { yPercent: 110 });
      if (isHero) {
        gsap.to(words, {
          yPercent: 0,
          duration: 1,
          stagger: 0.04,
          delay: 0.15,
          ease: "power4.out",
          clearProps: "transform",
        });
      } else {
        const tween = gsap.to(words, {
          yPercent: 0,
          duration: 1,
          stagger: 0.04,
          ease: "power4.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: el,
            start: "top 85%",
            once: true,
          },
        });
        if (tween.scrollTrigger) splitTriggers.push(tween.scrollTrigger);
      }
    });
  }
  initSplits(false);

  /* ==========================================================================
     3. SCRUB-ON-SCROLL WORD MANIFESTO (#about)
     ========================================================================== */
  const scrubTriggers = [];
  function initScrubManifesto(preserveVisible = false) {
    scrubTriggers.forEach((t) => t.kill());
    scrubTriggers.length = 0;

    $$("[data-scrub-words]").forEach((el) => {
      const words = wrapWordsInNode(el, null);
      if (!words.length) return;
      const tween = gsap.fromTo(
        words,
        { opacity: preserveVisible ? 0.25 : 0.15 },
        {
          opacity: 1,
          stagger: 0.1,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top 80%",
            end: "bottom 45%",
            scrub: true,
          },
        }
      );
      if (tween.scrollTrigger) scrubTriggers.push(tween.scrollTrigger);
    });
  }
  initScrubManifesto(false);

  // Re-split & refresh ScrollTrigger cleanly on language change
  document.addEventListener("langchange", () => {
    initSplits(true);
    initScrubManifesto(true);
    ScrollTrigger.refresh();
  });

  /* ==========================================================================
     4. HERO SCROLL PARALLAX
     ========================================================================== */
  const heroTrigger = {
    trigger: "#hero",
    start: "top top",
    end: "bottom top",
    scrub: true,
  };
  if ($(".hero__content")) {
    gsap.to(".hero__content", { yPercent: -12, opacity: 0.25, ease: "none", scrollTrigger: heroTrigger });
  }
  if ($(".profile-card")) {
    gsap.to(".profile-card", { yPercent: -6, scale: 0.96, ease: "none", scrollTrigger: heroTrigger });
  }

  /* ==========================================================================
     5. VELOCITY-REACTIVE MARQUEE & NAV HIDE/SHOW
     ========================================================================== */
  const marqueeTrack = $("#marqueeTrack");
  const skewMarquee = marqueeTrack ? gsap.quickTo(marqueeTrack, "skewX", { duration: 0.35, ease: "power3.out" }) : null;
  let lastScrollY = window.scrollY;

  const handleScrollDynamics = (scrollY, velocity = 0, direction = 0) => {
    // Marquee skew & speed boost
    if (marqueeTrack && skewMarquee) {
      skewMarquee(gsap.utils.clamp(-8, 8, velocity * 0.15));
      const anims = marqueeTrack.getAnimations ? marqueeTrack.getAnimations() : [];
      if (anims[0]) {
        anims[0].playbackRate = 1 + Math.min(Math.abs(velocity) / 10, 3);
      }
    }

    // Auto-hide navbar on scroll down, show on scroll up
    if (nav && !(mobileMenu && mobileMenu.classList.contains("is-open"))) {
      if (direction > 0 && scrollY > 200) {
        nav.classList.add("nav--hidden");
      } else if (direction < 0 || scrollY <= 200) {
        nav.classList.remove("nav--hidden");
      }
    }
  };

  if (lenis) {
    lenis.on("scroll", (e) => {
      handleScrollDynamics(e.scroll, e.velocity || 0, e.direction || 0);
    });
  } else {
    window.addEventListener(
      "scroll",
      () => {
        const y = window.scrollY;
        const dir = y > lastScrollY ? 1 : y < lastScrollY ? -1 : 0;
        lastScrollY = y;
        handleScrollDynamics(y, 0, dir);
      },
      { passive: true }
    );
  }

  /* ==========================================================================
     6. STATS COUNT-UP (PRESERVES <sup>+</sup>)
     ========================================================================== */
  $$("[data-count]").forEach((el) => {
    const target = Number(el.dataset.count);
    if (!Number.isFinite(target)) return;
    const textNode = [...el.childNodes].find((node) => node.nodeType === Node.TEXT_NODE);
    if (!textNode) return;
    const counter = { val: 0 };
    gsap.to(counter, {
      val: target,
      duration: 1.2,
      ease: "power2.out",
      scrollTrigger: {
        trigger: el,
        start: "top 88%",
        once: true,
      },
      onUpdate: () => {
        textNode.nodeValue = String(Math.round(counter.val));
      },
    });
  });

  /* ==========================================================================
     7. IMAGE CLIP-PATH REVEALS
     ========================================================================== */
  $$(".timeline-image-slot img, .timeline-image-item img, .cert-card__media img").forEach((img) => {
    gsap.fromTo(
      img,
      { clipPath: "inset(12% 12% 12% 12%)", scale: 1.12 },
      {
        clipPath: "inset(0% 0% 0% 0%)",
        scale: 1,
        duration: 0.9,
        ease: "power3.out",
        clearProps: "clipPath,transform",
        scrollTrigger: {
          trigger: img,
          start: "top 85%",
          once: true,
        },
      }
    );
  });

  /* ==========================================================================
     8. DESKTOP-ONLY CHOREOGRAPHY (>= 1024px wide AND >= 700px tall)
     ========================================================================== */
  const mm = gsap.matchMedia();
  mm.add("(min-width: 1024px) and (min-height: 700px)", () => {
    const navH = getNavH();

    // 8a. Sticky stacking featured project cards
    const stackWrap = $(".stack");
    const stackCards = $$(".stack__card");
    if (stackWrap && stackCards.length) {
      stackWrap.classList.add("stack--on");
      stackCards.forEach((card, i) => {
        card.style.setProperty("--i", String(i));
        const nextCard = stackCards[i + 1];
        if (nextCard) {
          gsap.to(card, {
            scale: 0.94,
            filter: "brightness(0.55)",
            ease: "none",
            scrollTrigger: {
              trigger: nextCard,
              start: "top bottom",
              end: `top ${navH + 24 + (i + 1) * 16}px`,
              scrub: true,
            },
          });
        }
      });
    }

    // 8b. Pinned horizontal gallery for supporting projects (#otherProjects)
    const hscroll = $("#otherProjects");
    const hTrack = $(".hscroll__track", hscroll || document);
    const hProgressSpan = $(".hscroll__progress span", hscroll || document);
    if (hscroll && hTrack) {
      hscroll.classList.add("hscroll--on");
      const getDist = () => Math.max(0, hTrack.scrollWidth - hTrack.parentElement.clientWidth);
      gsap.to(hTrack, {
        x: () => -getDist(),
        ease: "none",
        scrollTrigger: {
          trigger: hscroll,
          start: () => `top ${getNavH() + 20}px`,
          end: () => `+=${Math.max(getDist(), 1)}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (hProgressSpan) hProgressSpan.style.transform = `scaleX(${self.progress})`;
          },
        },
      });
    }

    // 8c. Sticky Experience left column + dynamic year flip
    const yearEl = $(".exp-year");
    const expItems = $$(".timeline-item[data-year]");
    if (yearEl && expItems.length) {
      expItems.forEach((item) => {
        ScrollTrigger.create({
          trigger: item,
          start: "top center",
          end: "bottom center",
          onToggle: (self) => {
            if (!self.isActive) return;
            const nextYear = item.dataset.year;
            if (!nextYear || yearEl.textContent === nextYear) return;
            yearEl.textContent = nextYear;
            gsap.fromTo(yearEl, { y: 10, opacity: 0.3 }, { y: 0, opacity: 1, duration: 0.35, ease: "power2.out" });
          },
        });
      });
    }

    // 8d. Timeline progress line
    const timelineEl = $(".timeline");
    const timelineProgress = $(".timeline__progress");
    if (timelineEl && timelineProgress) {
      gsap.fromTo(
        timelineProgress,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: timelineEl,
            start: "top 60%",
            end: "bottom 60%",
            scrub: true,
          },
        }
      );
    }

    // 8e. Footer mega wordmark reveal
    const footerMega = $(".footer__mega");
    const footerEl = $(".footer");
    if (footerMega && footerEl) {
      gsap.fromTo(
        footerMega,
        { yPercent: 40, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          ease: "none",
          scrollTrigger: {
            trigger: footerEl,
            start: "top bottom",
            end: "bottom bottom",
            scrub: true,
          },
        }
      );
    }

    return () => {
      stackWrap?.classList.remove("stack--on");
      stackCards.forEach((c) => {
        c.style.removeProperty("--i");
        gsap.set(c, { clearProps: "transform,filter" });
      });
      hscroll?.classList.remove("hscroll--on");
      if (hTrack) gsap.set(hTrack, { clearProps: "transform" });
      if (hProgressSpan) hProgressSpan.style.transform = "scaleX(0)";
    };
  });

  /* ==========================================================================
     9. HYPER-RESPONSIVE HOVER SYSTEM (AURA, SPOTLIGHT, 3D TILT, NAV PILL, MAGNETIC)
     ========================================================================== */
  if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    // 9a. Global soft cursor aura
    const cursorAura = $("#cursorAura");
    if (cursorAura) {
      const auraX = gsap.quickTo(cursorAura, "x", { duration: 0.45, ease: "power3.out" });
      const auraY = gsap.quickTo(cursorAura, "y", { duration: 0.45, ease: "power3.out" });
      let auraShown = false;
      window.addEventListener(
        "pointermove",
        (e) => {
          if (!auraShown) {
            auraShown = true;
            cursorAura.classList.add("is-active");
          }
          auraX(e.clientX);
          auraY(e.clientY);
        },
        { passive: true }
      );
      document.addEventListener("pointerleave", () => {
        auraShown = false;
        cursorAura.classList.remove("is-active");
      });
    }

    // 9b. Per-card radial spotlight tracker (--mx / --my)
    const SPOTLIGHT_SEL =
      ".project-card, .mini-card, .timeline-card, .edu-card, .skill-card, .cert-card, .social-item, .connect-wrapper, .profile-card, .stat";
    document.addEventListener(
      "pointermove",
      (e) => {
        const card = e.target.closest?.(SPOTLIGHT_SEL);
        if (!card) return;
        const r = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${(e.clientX - r.left).toFixed(1)}px`);
        card.style.setProperty("--my", `${(e.clientY - r.top).toFixed(1)}px`);
      },
      { passive: true }
    );

    // 9c. Subtle 3D micro-tilt on Hero profile card
    const profileCard = $(".profile-card");
    if (profileCard) {
      gsap.set(profileCard, { transformPerspective: 900 });
      const rotXTo = gsap.quickTo(profileCard, "rotateX", { duration: 0.35, ease: "power3.out" });
      const rotYTo = gsap.quickTo(profileCard, "rotateY", { duration: 0.35, ease: "power3.out" });
      profileCard.addEventListener("pointermove", (e) => {
        const r = profileCard.getBoundingClientRect();
        const nx = (e.clientX - r.left) / Math.max(r.width, 1) - 0.5;
        const ny = (e.clientY - r.top) / Math.max(r.height, 1) - 0.5;
        rotYTo(nx * 10);
        rotXTo(-ny * 10);
      });
      profileCard.addEventListener("pointerleave", () => {
        rotXTo(0);
        rotYTo(0);
      });
    }

    // 9d. Sliding liquid hover pill in top navbar
    const navLinksWrap = $(".nav__links");
    const navHoverPill = $(".nav__hover-pill", navLinksWrap || document);
    if (navLinksWrap && navHoverPill) {
      $$(".nav__link", navLinksWrap).forEach((link) => {
        link.addEventListener("pointerenter", () => {
          navHoverPill.style.width = `${link.offsetWidth}px`;
          navHoverPill.style.transform = `translate3d(${link.offsetLeft}px, 0, 0)`;
          navHoverPill.style.opacity = "1";
        });
      });
      navLinksWrap.addEventListener("pointerleave", () => {
        navHoverPill.style.opacity = "0";
      });
    }

    // 9e. Magnetic buttons
    $$(".magnetic").forEach((btn) => {
      const xTo = gsap.quickTo(btn, "x", { duration: 0.35, ease: "power3.out" });
      const yTo = gsap.quickTo(btn, "y", { duration: 0.35, ease: "power3.out" });
      btn.addEventListener("pointermove", (e) => {
        const r = btn.getBoundingClientRect();
        const dx = (e.clientX - (r.left + r.width / 2)) * 0.25;
        const dy = (e.clientY - (r.top + r.height / 2)) * 0.25;
        xTo(dx);
        yTo(dy);
      });
      btn.addEventListener("pointerleave", () => {
        xTo(0);
        yTo(0);
      });
    });
  }

  /* ==========================================================================
     10. REFRESH AFTER FONTS & FULL PAGE LOAD
     ========================================================================== */
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => ScrollTrigger.refresh());
  }
  window.addEventListener("load", () => ScrollTrigger.refresh());
})();
