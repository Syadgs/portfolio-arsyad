/* ==========================================================================
   Arsyad Grant Saputro — Personal Portfolio
   Clean interactions: i18n, scrollspy, modals, live clock & clipboard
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
    document.dispatchEvent(new CustomEvent("langchange", { detail: { lang } }));
  };

  $$(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
  });
  applyLanguage(currentLang);

  /* ==========================================================================
     2. LIVE SEMARANG (WIB) CLOCKS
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
     3. READING PROGRESS BAR & ACTIVE SECTION SCROLLSPY
     ========================================================================== */
  const progressBar = $("#scrollProgressBar");
  const nav = $("#nav");
  const navLinks = $$(".nav__link");
  const railDots = $$(".rail-dot");
  const sectionIds = ["hero", "projects", "publications", "experience", "skills", "certifications", "connect"];
  const sections = sectionIds.map((id) => document.getElementById(id)).filter(Boolean);

  let scrollTicking = false;
  const updateOnScroll = () => {
    scrollTicking = false;
    const y = window.scrollY;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const pct = max > 0 ? Math.min(Math.max(y / max, 0), 1) : 0;

    if (progressBar) progressBar.style.transform = `scaleX(${pct})`;
    nav?.classList.toggle("is-scrolled", y > 20);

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
  updateOnScroll();

  /* ==========================================================================
     4. BACKGROUND VIDEO PLAYBACK GUARANTEE
     ========================================================================== */
  const bgVideo = $("#bgVideo");
  if (bgVideo) {
    bgVideo.muted = true;
    bgVideo.playsInline = true;
    const tryPlayVideo = () => {
      if (bgVideo.paused) bgVideo.play().catch(() => {});
    };
    tryPlayVideo();
    window.addEventListener("pointerdown", tryPlayVideo, { once: true, passive: true });
  }

  /* ==========================================================================
     5. MOBILE MENU
     ========================================================================== */
  const toggle = $("#navToggle");
  const mobileMenu = $("#mobileMenu");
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
     6. REVEAL ON SCROLL
     ========================================================================== */
  const revealer = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("is-in");
          revealer.unobserve(e.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
  );
  $$(".reveal").forEach((el) => revealer.observe(el));

  /* ==========================================================================
     7. MARQUEE DUPLICATION
     ========================================================================== */
  const track = $("#marqueeTrack");
  if (track) {
    [...track.children].forEach((item) => {
      const clone = item.cloneNode(true);
      clone.setAttribute("aria-hidden", "true");
      track.appendChild(clone);
    });
  }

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

  // Switch between PDF Preview and Structured Text Summary tabs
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
