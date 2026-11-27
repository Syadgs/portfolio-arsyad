/* ==========================================================================
   Arsyad Grant Saputro — Personal Portfolio
   Core UI: i18n, theme toggle, pause-motion toggle, scrollspy, modals & WIB clock
   ========================================================================== */
(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];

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
    syncToggleLabels();
    document.dispatchEvent(new CustomEvent("langchange", { detail: { lang } }));
  };

  function decorateRollLinks() {
    $$(".nav__link").forEach((link) => {
      const raw = link.textContent.trim();
      if (!raw) return;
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
      link.setAttribute("aria-label", raw);
      link.textContent = "";
      link.appendChild(roll);
    });
  }

  /* ==========================================================================
     2. LIGHT / DARK THEME TOGGLE (Navy #1d2c49 <-> Ivory #f4efe6)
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
      if (themeMeta) themeMeta.setAttribute("content", "#f4efe6");
    } else {
      document.documentElement.removeAttribute("data-theme");
      if (themeMeta) themeMeta.setAttribute("content", "#1d2c49");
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
    navIndicator.style.width = `${width}px`;
    navIndicator.style.transform = `translateX(${left}px)`;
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
  const updateOnScroll = () => {
    scrollTicking = false;
    const y = window.scrollY;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const pct = max > 0 ? Math.min(Math.max(y / max, 0), 1) : 0;

    if (progressBar) progressBar.style.transform = `scaleX(${pct})`;
    nav?.classList.toggle("is-scrolled", y > 20);

    if (nav && !(mobileMenu && mobileMenu.classList.contains("is-open"))) {
      if (y > lastY && y > 220) nav.classList.add("nav--hidden");
      else if (y < lastY || y <= 220) nav.classList.remove("nav--hidden");
    }
    lastY = y;

    const probe = window.innerHeight * 0.35;
    let activeId = "hero";
    sections.forEach((sec) => {
      if (sec.getBoundingClientRect().top <= probe) activeId = sec.id;
    });

    navLinks.forEach((link) => {
      link.classList.toggle("is-active", link.getAttribute("href") === `#${activeId}`);
    });
    railDots.forEach((dot) => {
      dot.classList.toggle("is-active", dot.dataset.section === activeId);
    });
    syncNavIndicator();
  };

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
  window.addEventListener("resize", updateOnScroll, { passive: true });
  document.addEventListener("langchange", () => requestAnimationFrame(syncNavIndicator));
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => requestAnimationFrame(syncNavIndicator));
  }
  updateOnScroll();

  /* ==========================================================================
     6. MOBILE MENU
     ========================================================================== */
  const toggle = $("#navToggle");
  const setMobileMenu = (open) => {
    if (!toggle || !mobileMenu) return;
    toggle.setAttribute("aria-expanded", String(open));
    mobileMenu.classList.toggle("is-open", open);
    document.body.classList.toggle("is-locked", open);
  };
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
     10. CERTIFICATE & PHOTO LIGHTBOX MODAL
     ========================================================================== */
  const certModal = $("#certModal");
  const certModalImg = $("#certModalImg");
  const certModalTitle = $("#certModalTitle");
  const certModalDownload = $("#certModalDownload");

  const openCertModal = (src, title) => {
    if (!certModal || !certModalImg) return;
    const cleanSrc = src.split("?")[0].split("#")[0];
    const cleanFilename = cleanSrc.split("/").pop() || "arsyad-document.jpg";
    certModalImg.src = src;
    if (certModalTitle) certModalTitle.textContent = title || "Pratinjau Dokumen";
    if (certModalDownload) {
      certModalDownload.href = cleanSrc;
      certModalDownload.setAttribute("download", cleanFilename);
    }
    certModal.classList.add("is-open");
    certModal.setAttribute("aria-hidden", "false");
    document.body.classList.add("is-locked");
  };

  const closeCertModal = () => {
    if (!certModal) return;
    certModal.classList.remove("is-open");
    certModal.setAttribute("aria-hidden", "true");
    if (!modal?.classList.contains("is-open")) {
      document.body.classList.remove("is-locked");
    }
  };

  $$("[data-open-cert]").forEach((card) => {
    card.addEventListener("click", () => {
      const src = card.dataset.openCert;
      const title = card.dataset.certName;
      if (src) openCertModal(src, title);
    });
  });

  $("#certModalClose")?.addEventListener("click", closeCertModal);
  $("#certModalBackdrop")?.addEventListener("click", closeCertModal);

  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    if (certModal?.classList.contains("is-open")) {
      closeCertModal();
      return;
    }
    if (modal?.classList.contains("is-open")) {
      closeModal();
      return;
    }
    if (mobileMenu?.classList.contains("is-open")) {
      setMobileMenu(false);
    }
  });
})();
