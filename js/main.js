/* ==========================================================================
   Arsyad Grant Saputro — Personal Portfolio
   Core UI: i18n, theme toggle, pause-motion toggle, scrollspy, modals & WIB clock
   ========================================================================== */
(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];

  /* ==========================================================================
     0. FIRST-VISIT EDITORIAL WELCOME INTRO CURTAIN
     ========================================================================== */
  const welcomeEl = $("#welcomeIntro");
  if (welcomeEl && !document.documentElement.classList.contains("intro-done")) {
    try {
      sessionStorage.setItem("portfolio_welcome_seen", "1");
    } catch {}

    const wordEl = $("#welcomeWord");
    const barEl = $("#welcomeBar");
    const pctEl = $("#welcomePct");
    const GREETINGS = [
      { text: "Selamat datang.", brand: false },
      { text: "Welcome.", brand: false },
      { text: "Arsyad Grant.", brand: true },
    ];

    let stepIdx = 0;
    let dismissed = false;
    let rafId = 0;
    let swapTimer = null;
    let doneTimer = null;

    const swapWord = (nextIdx) => {
      if (!wordEl || nextIdx === stepIdx || !GREETINGS[nextIdx]) return;
      stepIdx = nextIdx;
      const item = GREETINGS[nextIdx];
      wordEl.classList.add("is-swapping");
      if (swapTimer) clearTimeout(swapTimer);
      swapTimer = setTimeout(() => {
        wordEl.textContent = item.text;
        wordEl.classList.toggle("is-brand", item.brand);
        wordEl.classList.remove("is-swapping");
        wordEl.classList.add("is-entering");
        requestAnimationFrame(() => {
          requestAnimationFrame(() => wordEl.classList.remove("is-entering"));
        });
      }, 140);
    };

    const dismissWelcome = () => {
      if (dismissed) return;
      dismissed = true;
      if (rafId) cancelAnimationFrame(rafId);
      if (swapTimer) clearTimeout(swapTimer);
      if (doneTimer) clearTimeout(doneTimer);
      window.removeEventListener("keydown", onWelcomeKey);
      welcomeEl.classList.add("is-leaving");
      setTimeout(() => {
        document.documentElement.classList.add("intro-done");
        welcomeEl.remove();
      }, 560);
    };

    const onWelcomeKey = (e) => {
      if (e.key === "Escape") dismissWelcome();
    };

    welcomeEl.addEventListener("click", dismissWelcome);
    window.addEventListener("keydown", onWelcomeKey);

    const start = performance.now();
    const duration = 1150;

    const tickWelcome = (now) => {
      if (dismissed) return;
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      const pct = Math.round(eased * 100);

      if (barEl) barEl.style.transform = `scaleX(${eased.toFixed(4)})`;
      if (pctEl) pctEl.textContent = `${String(pct).padStart(2, "0")}%`;

      if (t >= 0.68 && stepIdx < 2) swapWord(2);
      else if (t >= 0.34 && stepIdx < 1) swapWord(1);

      if (t < 1) {
        rafId = requestAnimationFrame(tickWelcome);
      } else {
        doneTimer = setTimeout(dismissWelcome, 200);
      }
    };

    rafId = requestAnimationFrame(tickWelcome);
  }

  /* ==========================================================================
     1. BILINGUAL LANGUAGE SWITCHER (ID & EN)
     ========================================================================== */
  let currentLang = localStorage.getItem("portfolio_lang") || "id";

  const applyLanguage = (lang) => {
    if (!window.TRANSLATIONS || !window.TRANSLATIONS[lang]) return;
    currentLang = lang;
    localStorage.setItem("portfolio_lang", lang);
    document.documentElement.lang = lang;

    $$(".lang-btn").forEach((btn) => {
      const isActive = btn.dataset.lang === lang;
      btn.classList.toggle("is-active", isActive);
      btn.setAttribute("aria-pressed", String(isActive));
    });

    const dict = window.TRANSLATIONS[lang];
    $$("[data-i18n]").forEach((el) => {
      const key = el.dataset.i18n;
      if (dict[key]) {
        if (el.tagName === "INPUT" || el.tagName === "TEXTAREA") {
          el.placeholder = dict[key];
        } else {
          el.innerHTML = dict[key];
        }
      }
    });
    decorateRollLinks();
    decorateHoverWords();
    syncToggleLabels();
    document.dispatchEvent(new CustomEvent("langchange", { detail: { lang } }));
  };

  function wrapRollText(el) {
    const raw = el.textContent.trim();
    if (!raw || el.querySelector("svg")) return;
    const roll = document.createElement("span");
    roll.className = "roll";
    roll.setAttribute("aria-hidden", "true");
    [...raw].forEach((ch, idx) => {
      const span = document.createElement("span");
      span.className = "ch";
      span.style.setProperty("--i", String(idx));
      span.textContent = ch === " " ? "\u00A0" : ch;
      roll.appendChild(span);
    });
    el.setAttribute("aria-label", raw);
    el.textContent = "";
    el.appendChild(roll);
  }

  function decorateRollLinks() {
    $$(".nav__link, .nav__status, .project-link, .hero-portrait__links a, .to-top").forEach(wrapRollText);
  }

  function wrapTextNodesWithWords(root, triggerHeroSplat = false) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const nodes = [];
    let current;
    while ((current = walker.nextNode())) {
      if (current.parentElement?.closest(".word-h")) continue;
      if (current.nodeValue && current.nodeValue.trim()) nodes.push(current);
    }
    nodes.forEach((textNode) => {
      const frag = document.createDocumentFragment();
      const parts = textNode.nodeValue.split(/(\s+)/);
      parts.forEach((part) => {
        if (!part) return;
        if (/^\s+$/.test(part)) {
          frag.appendChild(document.createTextNode(part));
        } else {
          const w = document.createElement("span");
          w.className = "word-h";
          w.textContent = part;
          if (triggerHeroSplat) {
            w.addEventListener("mouseenter", () => {
              const r = w.getBoundingClientRect();
              document.dispatchEvent(
                new CustomEvent("hero-word-splat", {
                  detail: { x: r.left + r.width / 2, y: r.top + r.height / 2 },
                })
              );
            });
          }
          frag.appendChild(w);
        }
      });
      textNode.parentNode?.replaceChild(frag, textNode);
    });
  }

  function decorateHoverWords() {
    const heroTitle = $(".hero__title");
    if (heroTitle) wrapTextNodesWithWords(heroTitle, true);
    $$(".manifesto__text, .sec-title").forEach((el) => wrapTextNodesWithWords(el, false));
  }

  /* ==========================================================================
     2. LIGHT / DARK THEME TOGGLE (Obsidian #0c0c0e <-> Alabaster #ecebe7)
     ========================================================================== */
  const themeToggle = $("#themeToggle");
  const mobileThemeBtn = $("#mobileThemeBtn");
  const themeMeta = $("#themeMeta");
  let currentTheme = localStorage.getItem("portfolio_theme") || "dark";

  /* ==========================================================================
     3. PAUSE / RESUME MOTION TOGGLE (Respects prefers-reduced-motion)
     ========================================================================== */
  const motionToggle = $("#motionToggle");
  const mobileMotionBtn = $("#mobileMotionBtn");
  let userPausedMotion = localStorage.getItem("portfolio_reduce_motion") === "true";

  function syncToggleLabels() {
    const dict = window.TRANSLATIONS?.[currentLang] || {};
    const isLight = currentTheme === "light";
    const themeText = isLight ? (dict.btnThemeDark || "Gelap") : (dict.btnThemeLight || "Terang");
    const themeLabel = $("#themeLabel");
    if (themeLabel) themeLabel.textContent = themeText;
    if (themeToggle) themeToggle.setAttribute("aria-pressed", String(isLight));
    if (mobileThemeBtn) mobileThemeBtn.textContent = themeText;

    const motionText = userPausedMotion ? (dict.btnMotionPlay || "Aktifkan Animasi") : (dict.btnMotionPause || "Jeda Animasi");
    const motionLabel = $("#motionLabel");
    if (motionLabel) motionLabel.textContent = motionText;
    if (motionToggle) motionToggle.setAttribute("aria-pressed", String(userPausedMotion));
    if (mobileMotionBtn) mobileMotionBtn.textContent = motionText;
  }

  let themeTransitionTimer;
  const setThemeDOM = (nextTheme) => {
    currentTheme = nextTheme === "light" ? "light" : "dark";
    localStorage.setItem("portfolio_theme", currentTheme);
    if (currentTheme === "light") {
      document.documentElement.setAttribute("data-theme", "light");
      if (themeMeta) themeMeta.setAttribute("content", "#ecebe7");
    } else {
      document.documentElement.removeAttribute("data-theme");
      if (themeMeta) themeMeta.setAttribute("content", "#0c0c0e");
    }
    syncToggleLabels();
  };

  const applyTheme = (theme, animate = false, originEl = null) => {
    const canAnimate = animate && !userPausedMotion && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (canAnimate && typeof document.startViewTransition === "function") {
      const rect = originEl?.getBoundingClientRect?.();
      const x = rect ? rect.left + rect.width / 2 : window.innerWidth - 80;
      const y = rect ? rect.top + rect.height / 2 : 32;
      const maxR = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
      const transition = document.startViewTransition(() => setThemeDOM(theme));
      transition.ready
        .then(() => {
          document.documentElement.animate(
            { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${maxR}px at ${x}px ${y}px)`] },
            { duration: 480, easing: "cubic-bezier(0.22, 1, 0.36, 1)", pseudoElement: "::view-transition-new(root)" }
          );
        })
        .catch(() => {});
      return;
    }

    if (canAnimate) {
      document.documentElement.classList.add("theme-transitioning");
      clearTimeout(themeTransitionTimer);
      themeTransitionTimer = setTimeout(() => {
        document.documentElement.classList.remove("theme-transitioning");
      }, 300);
    }
    setThemeDOM(theme);
  };

  const applyMotionPref = (paused) => {
    userPausedMotion = Boolean(paused);
    localStorage.setItem("portfolio_reduce_motion", String(userPausedMotion));
    document.documentElement.classList.toggle("reduce-motion", userPausedMotion);
    syncToggleLabels();
    document.dispatchEvent(new CustomEvent("motionchange", { detail: { paused: userPausedMotion } }));
  };

  themeToggle?.addEventListener("click", () => applyTheme(currentTheme === "light" ? "dark" : "light", true, themeToggle));
  mobileThemeBtn?.addEventListener("click", () => applyTheme(currentTheme === "light" ? "dark" : "light", true, mobileThemeBtn));
  motionToggle?.addEventListener("click", () => applyMotionPref(!userPausedMotion));
  mobileMotionBtn?.addEventListener("click", () => applyMotionPref(!userPausedMotion));

  $$(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
  });

  applyTheme(currentTheme);
  applyMotionPref(userPausedMotion);
  applyLanguage(currentLang);

  /* ==========================================================================
     4. LIVE SEMARANG (WIB) CLOCKS
     ========================================================================== */
  const navClock = $("#navClock");
  const footerClock = $("#clock");

  const updateClocks = () => {
    let timeFull = "--:--";
    try {
      timeFull = new Intl.DateTimeFormat("en-GB", {
        timeZone: "Asia/Jakarta",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      }).format(new Date());
    } catch {
      const d = new Date();
      timeFull = `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
    }
    if (navClock) navClock.textContent = `Semarang · ${timeFull} WIB`;
    if (footerClock) footerClock.textContent = timeFull;
  };
  updateClocks();
  setInterval(updateClocks, 15000);

  /* ==========================================================================
     5. READING PROGRESS BAR, NAVBAR AUTO-HIDE & ACTIVE SECTION SCROLLSPY
     ========================================================================== */
  const progressBar = $("#scrollProgressBar");
  const nav = $("#nav");
  const mobileMenu = $("#mobileMenu");
  const navLinksWrap = $(".nav__links");
  const navLinks = $$(".nav__link");
  const railDots = $$(".rail-dot");
  const sectionIds = ["hero", "projects", "publications", "experience", "skills", "certifications", "connect"];
  const sections = sectionIds.map((id) => document.getElementById(id)).filter(Boolean);
  const projectsEl = $("#projects");
  const ambientMatrix = $("#ambientMatrix");
  const ambientVideo = $("#ambientMatrixVideo");
  let ambientLoaded = false;

  if (ambientVideo) {
    ambientVideo.addEventListener("loadedmetadata", () => {
      ambientVideo.playbackRate = 0.65;
    });
  }

  const syncAmbientMatrix = () => {
    if (!ambientMatrix || !ambientVideo || !projectsEl) return;
    const reduced = userPausedMotion || window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || document.hidden) {
      ambientMatrix.classList.remove("is-active");
      if (!ambientVideo.paused) ambientVideo.pause();
      return;
    }

    const projectsTop = projectsEl.getBoundingClientRect().top;
    if (!ambientLoaded && projectsTop <= window.innerHeight * 1.4 && ambientVideo.dataset.src) {
      ambientLoaded = true;
      ambientVideo.src = ambientVideo.dataset.src;
    }

    const active = projectsTop <= window.innerHeight * 0.72;
    ambientMatrix.classList.toggle("is-active", active);
    if (active) {
      if (ambientLoaded && ambientVideo.paused) {
        ambientVideo.play().catch(() => {});
      }
    } else if (!ambientVideo.paused) {
      ambientVideo.pause();
    }
  };

  let navIndicator = null;
  let hoveredNavLink = null;
  if (navLinksWrap) {
    navIndicator = document.createElement("span");
    navIndicator.className = "nav__indicator";
    navIndicator.setAttribute("aria-hidden", "true");
    navLinksWrap.prepend(navIndicator);
  }

  const moveNavIndicator = (targetLink) => {
    if (!navIndicator || !navLinksWrap) return;
    if (!targetLink || navLinksWrap.offsetParent === null) {
      navIndicator.classList.remove("is-visible");
      return;
    }
    const left = targetLink.offsetLeft;
    const width = targetLink.offsetWidth;
    navIndicator.style.transform = `translate3d(${left}px, 0, 0) scaleX(${(width / 100).toFixed(4)})`;
    navIndicator.classList.add("is-visible");
  };

  const syncNavIndicator = () => {
    const activeLink = navLinks.find((link) => link.classList.contains("is-active"));
    moveNavIndicator(hoveredNavLink || activeLink || null);
  };

  if (navLinksWrap) {
    navLinks.forEach((link) => {
      link.addEventListener("mouseenter", () => {
        hoveredNavLink = link;
        moveNavIndicator(link);
      });
    });
    navLinksWrap.addEventListener("mouseleave", () => {
      hoveredNavLink = null;
      syncNavIndicator();
    });
  }

  let scrollTicking = false;
  let lastY = window.scrollY;
  let lastActiveId = "";
  let targetPct = 0;
  let displayPct = 0;
  let progressRaf = null;

  const animateProgress = () => {
    progressRaf = null;
    displayPct += (targetPct - displayPct) * 0.16;
    if (Math.abs(targetPct - displayPct) < 0.0008) displayPct = targetPct;
    if (progressBar) progressBar.style.transform = `scaleX(${displayPct})`;
    if (displayPct !== targetPct) progressRaf = requestAnimationFrame(animateProgress);
  };

  const updateOnScroll = () => {
    scrollTicking = false;
    const y = window.scrollY;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    targetPct = max > 0 ? Math.min(Math.max(y / max, 0), 1) : 0;

    if (userPausedMotion) {
      displayPct = targetPct;
      if (progressBar) progressBar.style.transform = `scaleX(${displayPct})`;
    } else if (!progressRaf) {
      progressRaf = requestAnimationFrame(animateProgress);
    }

    nav?.classList.toggle("is-scrolled", y > 20);

    // Hysteresis prevents navbar flicker on tiny wheel/trackpad jitters
    if (nav && !(mobileMenu && mobileMenu.classList.contains("is-open"))) {
      const delta = y - lastY;
      if (delta > 6 && y > 220) nav.classList.add("nav--hidden");
      else if (delta < -6 || y <= 220) nav.classList.remove("nav--hidden");
    }
    lastY = y;

    const probe = window.innerHeight * 0.35;
    let activeId = "hero";
    sections.forEach((sec) => {
      if (sec.getBoundingClientRect().top <= probe) activeId = sec.id;
    });

    if (activeId !== lastActiveId) {
      lastActiveId = activeId;
      navLinks.forEach((link) => {
        link.classList.toggle("is-active", link.getAttribute("href") === `#${activeId}`);
      });
      railDots.forEach((dot) => {
        dot.classList.toggle("is-active", dot.dataset.section === activeId);
      });
      syncNavIndicator();
    }
    syncAmbientMatrix();
  };

  // Smooth cubic-out anchor scrolling for all internal #section links
  let anchorRaf = null;
  const smoothScrollTo = (targetEl) => {
    const navOffset = (nav?.offsetHeight || 64) + 14;
    const targetY = Math.max(0, targetEl.getBoundingClientRect().top + window.scrollY - navOffset);
    if (userPausedMotion || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      window.scrollTo(0, targetY);
      return;
    }
    if (anchorRaf) cancelAnimationFrame(anchorRaf);
    const startY = window.scrollY;
    const dist = targetY - startY;
    const dur = Math.min(780, Math.max(380, Math.abs(dist) * 0.35));
    const t0 = performance.now();
    const tick = (now) => {
      const p = Math.min(1, (now - t0) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      window.scrollTo(0, startY + dist * eased);
      if (p < 1) anchorRaf = requestAnimationFrame(tick);
      else anchorRaf = null;
    };
    anchorRaf = requestAnimationFrame(tick);
  };

  window.addEventListener("wheel", () => { if (anchorRaf) { cancelAnimationFrame(anchorRaf); anchorRaf = null; } }, { passive: true });
  window.addEventListener("touchstart", () => { if (anchorRaf) { cancelAnimationFrame(anchorRaf); anchorRaf = null; } }, { passive: true });

  $$('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (e) => {
      const href = anchor.getAttribute("href");
      if (!href || href === "#") return;
      const target = document.getElementById(href.slice(1));
      if (!target) return;
      e.preventDefault();
      smoothScrollTo(target);
    });
  });

  // Tactile ink-halo cursor follower (desktop pointer only)
  if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    const cursorEl = document.createElement("div");
    cursorEl.className = "ink-cursor";
    cursorEl.setAttribute("aria-hidden", "true");
    document.body.appendChild(cursorEl);

    let cx = -100, cy = -100, tx = -100, ty = -100, curRaf = null;
    const tickCursor = () => {
      curRaf = null;
      cx += (tx - cx) * 0.22;
      cy += (ty - cy) * 0.22;
      cursorEl.style.transform = `translate3d(${cx.toFixed(1)}px, ${cy.toFixed(1)}px, 0) translate(-50%, -50%)`;
      if (Math.abs(tx - cx) > 0.2 || Math.abs(ty - cy) > 0.2) {
        curRaf = requestAnimationFrame(tickCursor);
      }
    };

    document.addEventListener(
      "pointermove",
      (e) => {
        if (userPausedMotion) return;
        tx = e.clientX;
        ty = e.clientY;
        if (!cursorEl.classList.contains("is-visible")) {
          cx = tx; cy = ty;
          cursorEl.classList.add("is-visible");
        }
        const hoverText = Boolean(e.target.closest?.(".hero__title, .manifesto__text, .sec-title"));
        const hoverUI = Boolean(e.target.closest?.("a, button, .project-shot, .timeline-image-item, .cert-row--interactive"));
        cursorEl.classList.toggle("is-hover-text", hoverText);
        cursorEl.classList.toggle("is-hover-ui", !hoverText && hoverUI);
        if (!curRaf) curRaf = requestAnimationFrame(tickCursor);
      },
      { passive: true }
    );
    document.addEventListener("pointerleave", () => cursorEl.classList.remove("is-visible"));
  }

  window.addEventListener(
    "scroll",
    () => {
      if (!scrollTicking) {
        scrollTicking = true;
        requestAnimationFrame(updateOnScroll);
      }
    },
    { passive: true }
  );
  window.addEventListener("resize", () => {
    updateOnScroll();
    requestAnimationFrame(syncNavIndicator);
  }, { passive: true });
  document.addEventListener("langchange", () => requestAnimationFrame(syncNavIndicator));
  document.addEventListener("motionchange", syncAmbientMatrix);
  document.addEventListener("visibilitychange", syncAmbientMatrix);
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => requestAnimationFrame(syncNavIndicator));
  }
  updateOnScroll();

  /* ==========================================================================
     6. MOBILE MENU
     ========================================================================== */
  const toggle = $("#navToggle");
  const setMobileMenu = (open, restoreFocus = false) => {
    if (!toggle || !mobileMenu) return;
    toggle.setAttribute("aria-expanded", String(open));
    mobileMenu.classList.toggle("is-open", open);
    mobileMenu.setAttribute("aria-hidden", String(!open));
    if ("inert" in mobileMenu) mobileMenu.inert = !open;
    document.body.classList.toggle("is-locked", open);
    if (!open && restoreFocus) toggle.focus();
  };
  if (mobileMenu && "inert" in mobileMenu) mobileMenu.inert = true;
  toggle?.addEventListener("click", () => setMobileMenu(toggle.getAttribute("aria-expanded") !== "true"));
  if (mobileMenu) {
    $$("a", mobileMenu).forEach((a) => a.addEventListener("click", () => setMobileMenu(false)));
  }

  /* ==========================================================================
     7. SINGLE FADE-UP REVEAL ON SCROLL
     ========================================================================== */
  const revealer = new IntersectionObserver(
    (entries) => {
      const visible = entries.filter((e) => e.isIntersecting);
      visible.forEach((e, idx) => {
        e.target.style.setProperty("--reveal-delay", `${Math.min(idx * 55, 220)}ms`);
        e.target.classList.add("is-in");
        revealer.unobserve(e.target);
      });
    },
    { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
  );
  $$(".reveal").forEach((el) => revealer.observe(el));

  /* ==========================================================================
     8. COPY EMAIL & TOAST NOTIFICATION
     ========================================================================== */
  const toast = $("#toast");
  let toastTimer;
  const showToast = (msg) => {
    const toastText = $("#toastText");
    if (!toast || !toastText) return;
    toastText.textContent = msg;
    toast.classList.add("is-show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("is-show"), 2400);
  };

  const copyBtn = $("#copyEmail");
  copyBtn?.addEventListener("click", async () => {
    const email = copyBtn.dataset.email || "arsyadgrants@gmail.com";
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      const ta = Object.assign(document.createElement("textarea"), { value: email });
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    showToast(currentLang === "id" ? "Email disalin ke clipboard!" : "Email copied to clipboard!");
  });

  /* Hero fluid hint auto-dismisses softly once visitor interacts with Hero */
  const heroSection = $("#hero");
  const heroHint = $(".hero__hint");
  if (heroSection && heroHint) {
    let hintDismissed = false;
    const dismissHint = () => {
      if (hintDismissed) return;
      hintDismissed = true;
      setTimeout(() => heroHint.classList.add("is-dismissed"), 1400);
    };
    heroSection.addEventListener("pointermove", dismissHint, { passive: true, once: true });
    heroSection.addEventListener("pointerdown", dismissHint, { passive: true, once: true });
  }

  /* Certification & Work Archive category filters */
  const wireFilterGroup = (btnSelector, itemSelector, btnAttr, itemAttr) => {
    const btns = $$(btnSelector);
    const items = $$(itemSelector);
    if (!btns.length || !items.length) return;
    btns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const filter = btn.dataset[btnAttr] || "all";
        btns.forEach((b) => {
          const active = b === btn;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-pressed", String(active));
        });
        items.forEach((item) => {
          const match = filter === "all" || item.dataset[itemAttr] === filter;
          item.classList.toggle("is-hidden", !match);
        });
      });
    });
  };
  wireFilterGroup("[data-cert-filter]", ".cert-registry .cert-row", "certFilter", "certCat");
  wireFilterGroup("[data-project-filter]", ".archive-card", "projectFilter", "projectCat");

  /* Smooth Obsidian-Gold Page Transition between index.html <-> work.html */
  const pageVeil = document.createElement("div");
  pageVeil.className = "page-veil";
  pageVeil.setAttribute("aria-hidden", "true");
  document.body.appendChild(pageVeil);
  window.addEventListener("pageshow", () => pageVeil.classList.remove("is-entering"));

  $$('a[href$=".html"], a[href*="index.html#"]').forEach((link) => {
    link.addEventListener("click", (e) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || link.target === "_blank") return;
      if (userPausedMotion || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const href = link.getAttribute("href");
      if (!href) return;
      e.preventDefault();
      pageVeil.classList.add("is-entering");
      setTimeout(() => {
        window.location.href = href;
      }, 220);
    });
  });

  /* ==========================================================================
     9. RESUME MODAL (LIVE PDF PREVIEW + STRUCTURED TEXT SUMMARY)
     ========================================================================== */
  const modal = $("#resumeModal");
  let lastFocus = null;

  const openModal = () => {
    if (!modal) return;
    lastFocus = document.activeElement;
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("is-locked");
    setTimeout(() => $("#resume-close")?.focus(), 50);
  };

  const closeModal = () => {
    if (!modal) return;
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("is-locked");
    lastFocus?.focus();
  };

  $$("[data-open-resume]").forEach((b) => b.addEventListener("click", openModal));
  $$("[data-close-resume]").forEach((b) => b.addEventListener("click", closeModal));

  const resumeTabs = $$("[data-resume-tab]");
  const panePdf = $("#resumePanePdf");
  const paneSummary = $("#resumePaneSummary");

  resumeTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const target = tab.dataset.resumeTab;
      resumeTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-selected", String(active));
      });
      panePdf?.classList.toggle("is-active", target === "pdf");
      paneSummary?.classList.toggle("is-active", target === "summary");
    });
  });

  $("#resume-download")?.addEventListener("click", () => {
    showToast(currentLang === "id" ? "Mengunduh CV-Arsyad-Grant-Saputro.pdf..." : "Downloading CV-Arsyad-Grant-Saputro.pdf...");
  });

  /* ==========================================================================
     10. INTERACTIVE GALLERY & CERTIFICATE LIGHTBOX MODAL (Prev/Next + Arrows)
     ========================================================================== */
  const certModal = $("#certModal");
  const certModalImg = $("#certModalImg");
  const certModalTitle = $("#certModalTitle");
  const certModalDownload = $("#certModalDownload");
  const certModalCounter = $("#certModalCounter");
  const certModalNav = $("#certModalNav");
  const certModalPrev = $("#certModalPrev");
  const certModalNext = $("#certModalNext");
  const BLANK_IMG = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";
  let lastCertFocus = null;
  let galleryItems = [];
  let galleryIdx = 0;

  const trapModalFocus = (modalEl, e) => {
    if (!modalEl || e.key !== "Tab") return;
    const focusables = $$('a[href], button:not([disabled]), iframe, [tabindex]:not([tabindex="-1"])', modalEl).filter(
      (el) => el.offsetParent !== null
    );
    if (!focusables.length) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  };

  const renderGallerySlide = (animate = false, dir = 0) => {
    const item = galleryItems[galleryIdx];
    if (!item || !certModalImg) return;
    const clearMotionClasses = () => {
      certModalImg.classList.remove("is-fading", "is-exit-left", "is-exit-right", "is-enter-left", "is-enter-right");
    };
    const applySlide = () => {
      const cleanSrc = item.src.split("?")[0].split("#")[0];
      const cleanFilename = cleanSrc.split("/").pop() || "arsyad-document.jpg";
      certModalImg.src = item.src;
      certModalImg.alt = item.title || "Pratinjau Dokumen Asli";
      if (certModalTitle) certModalTitle.textContent = item.title || "Pratinjau Dokumen";
      if (certModalDownload) {
        certModalDownload.href = cleanSrc;
        certModalDownload.setAttribute("download", cleanFilename);
      }
      if (certModalCounter) {
        const showNav = galleryItems.length > 1;
        certModalCounter.classList.toggle("is-hidden", !showNav);
        certModalNav?.classList.toggle("is-hidden", !showNav);
        certModalCounter.textContent = `${String(galleryIdx + 1).padStart(2, "0")} / ${String(galleryItems.length).padStart(2, "0")}`;
      }
      clearMotionClasses();
      if (animate && dir !== 0 && !userPausedMotion) {
        certModalImg.classList.add(dir > 0 ? "is-enter-right" : "is-enter-left");
        requestAnimationFrame(() => {
          requestAnimationFrame(() => clearMotionClasses());
        });
      }
    };
    if (animate && !userPausedMotion) {
      clearMotionClasses();
      certModalImg.classList.add(dir > 0 ? "is-exit-left" : dir < 0 ? "is-exit-right" : "is-fading");
      setTimeout(applySlide, 120);
    } else {
      applySlide();
    }
  };

  const stepGallery = (delta) => {
    if (galleryItems.length <= 1) return;
    galleryIdx = (galleryIdx + delta + galleryItems.length) % galleryItems.length;
    renderGallerySlide(true, delta > 0 ? 1 : -1);
  };

  const collectGalleryForTrigger = (trigger) => {
    const src = trigger.dataset.openCert;
    const title = trigger.dataset.certName || "Pratinjau Dokumen";
    if (!src) return { items: [], idx: 0 };

    // 1. Desktop Split-Stage sticky preview -> collect active project's screenshot tabs
    if (trigger.id === "workStageShot") {
      const stageTabs = $$("#workStageTabs [data-shot-src]");
      if (stageTabs.length > 1) {
        const items = stageTabs.map((b) => ({ src: b.dataset.shotSrc, title: b.dataset.shotTitle || title }));
        const idx = Math.max(0, items.findIndex((i) => i.src === src));
        return { items, idx };
      }
    }

    // 2. Inline project gallery -> collect its screenshot tabs
    const projGallery = trigger.closest?.("[data-gallery]");
    if (projGallery) {
      const tabs = $$("[data-shot-src]", projGallery);
      if (tabs.length > 1) {
        const items = tabs.map((b) => ({ src: b.dataset.shotSrc, title: b.dataset.shotTitle || title }));
        const idx = Math.max(0, items.findIndex((i) => i.src === src));
        return { items, idx };
      }
    }

    // 3. Experience photo group -> collect sibling photos
    const expSlot = trigger.closest?.(".timeline-image-slot");
    if (expSlot) {
      const peers = $$(".timeline-image-item[data-open-cert]", expSlot);
      if (peers.length > 1) {
        const items = peers.map((el) => ({ src: el.dataset.openCert, title: el.dataset.certName || title }));
        const idx = Math.max(0, peers.indexOf(trigger));
        return { items, idx };
      }
    }

    // 4. Certifications registry -> collect interactive scan rows
    const certReg = trigger.closest?.(".cert-registry");
    if (certReg) {
      const peers = $$(".cert-row--interactive[data-open-cert]:not(.is-hidden)", certReg);
      if (peers.length > 1) {
        const items = peers.map((el) => ({ src: el.dataset.openCert, title: el.dataset.certName || title }));
        const idx = Math.max(0, peers.indexOf(trigger));
        return { items, idx };
      }
    }

    return { items: [{ src, title }], idx: 0 };
  };

  const openCertModal = (triggerOrSrc, fallbackTitle) => {
    if (!certModal || !certModalImg) return;
    lastCertFocus = document.activeElement;
    if (typeof triggerOrSrc === "string") {
      galleryItems = [{ src: triggerOrSrc, title: fallbackTitle || "Pratinjau Dokumen" }];
      galleryIdx = 0;
    } else {
      const collected = collectGalleryForTrigger(triggerOrSrc);
      if (!collected.items.length) return;
      galleryItems = collected.items;
      galleryIdx = collected.idx;
    }
    renderGallerySlide(false);
    certModal.classList.add("is-open");
    certModal.setAttribute("aria-hidden", "false");
    document.body.classList.add("is-locked");
    setTimeout(() => $("#certModalClose")?.focus(), 50);
  };

  const closeCertModal = () => {
    if (!certModal) return;
    certModal.classList.remove("is-open");
    certModal.setAttribute("aria-hidden", "true");
    if (certModalImg) certModalImg.src = BLANK_IMG;
    galleryItems = [];
    galleryIdx = 0;
    if (!modal?.classList.contains("is-open")) {
      document.body.classList.remove("is-locked");
    }
    lastCertFocus?.focus();
    lastCertFocus = null;
  };

  $$("[data-open-cert]").forEach((card) => {
    card.addEventListener("click", () => openCertModal(card));
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openCertModal(card);
      }
    });
  });

  certModalPrev?.addEventListener("click", () => stepGallery(-1));
  certModalNext?.addEventListener("click", () => stepGallery(1));
  $("#certModalClose")?.addEventListener("click", closeCertModal);
  $("#certModalBackdrop")?.addEventListener("click", closeCertModal);

  document.addEventListener("keydown", (e) => {
    if (certModal?.classList.contains("is-open")) {
      if (e.key === "Escape") {
        closeCertModal();
        return;
      }
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        stepGallery(-1);
        return;
      }
      if (e.key === "ArrowRight") {
        e.preventDefault();
        stepGallery(1);
        return;
      }
      trapModalFocus(certModal, e);
      return;
    }
    if (modal?.classList.contains("is-open")) {
      if (e.key === "Escape") {
        closeModal();
        return;
      }
      trapModalFocus(modal, e);
      return;
    }
    if (e.key === "Escape" && mobileMenu?.classList.contains("is-open")) {
      setMobileMenu(false, true);
    }
  });
})();
