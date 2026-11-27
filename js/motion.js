/* ==========================================================================
   Arsyad Grant Saputro — Minimal Progressive Enhancement Motion
   Desktop-only sticky stacking for 3 featured projects + featured card spotlight
   Respects prefers-reduced-motion & user Pause Motion toggle
   ========================================================================== */
(() => {
  const { gsap, ScrollTrigger } = window;
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];

  /* ==========================================================================
     1. POINTER SPOTLIGHT ONLY ON FEATURED PROJECT CARDS (.stack__card)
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
        if (document.documentElement.classList.contains("reduce-motion")) return;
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
  }

  /* ==========================================================================
     2. DESKTOP-ONLY STICKY STACKING FOR 3 FEATURED PROJECTS
     ========================================================================== */
  if (!gsap || !ScrollTrigger) return;
  gsap.registerPlugin(ScrollTrigger);

  let mm = null;

  const isMotionDisabled = () =>
    window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
    document.documentElement.classList.contains("reduce-motion");

  const initStacking = () => {
    if (mm) {
      mm.revert();
      mm = null;
    }
    if (isMotionDisabled()) return;

    mm = gsap.matchMedia();
    mm.add("(min-width: 1024px) and (min-height: 700px)", () => {
      const stackWrap = $(".stack");
      const stackCards = $$(".stack__card");
      const nav = $("#nav");
      const navH = nav ? nav.offsetHeight : 64;

      if (!stackWrap || !stackCards.length) return;
      stackWrap.classList.add("stack--on");

      stackCards.forEach((card, i) => {
        card.style.setProperty("--i", String(i));
        const nextCard = stackCards[i + 1];
        if (nextCard) {
          gsap.to(card, {
            scale: 0.965,
            opacity: 0.88,
            ease: "none",
            scrollTrigger: {
              trigger: nextCard,
              start: "top bottom",
              end: `top ${navH + 22 + (i + 1) * 14}px`,
              scrub: 0.45,
            },
          });
        }
      });

      return () => {
        stackWrap.classList.remove("stack--on");
        stackCards.forEach((c) => {
          c.style.removeProperty("--i");
          gsap.set(c, { clearProps: "transform,opacity" });
        });
      };
    });
  };

  initStacking();

  // Pause/Resume immediately when user toggles #motionToggle
  document.addEventListener("motionchange", initStacking);
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      if (!isMotionDisabled()) ScrollTrigger.refresh();
    });
  }

  /* ==========================================================================
     3. INTERACTIVE FLUID & INK TRAY (Tactile Canvas Playground)
     ========================================================================== */
  const setupFluidTray = () => {
    const canvas = $("#rippleCanvas");
    const stage = $("#trayStage");
    const statsEl = $("#trayStats");
    const dropBtn = $("#trayDropBtn");
    const stirBtn = $("#trayStirBtn");
    const resetBtn = $("#trayResetBtn");
    if (!canvas || !stage) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let ripples = [];
    let particles = [];
    let rippleCount = 0;
    let rafId = null;
    let isVisible = false;
    let seeded = false;
    let lastPointer = null;

    const getPalette = () => {
      const isLight = document.documentElement.getAttribute("data-theme") === "light";
      return isLight
        ? {
            bg: "#ebe4d7",
            grid: "rgba(29, 44, 73, 0.08)",
            colors: ["#fb5724", "#1d2c49", "#0f766e", "#4e6082"],
          }
        : {
            bg: "#131f35",
            grid: "rgba(255, 255, 255, 0.06)",
            colors: ["#fb5724", "#e6dfd5", "#34d399", "#7f93b8"],
          };
    };

    const updateStats = () => {
      if (statsEl) statsEl.textContent = `Ripples · ${rippleCount}`;
    };

    const resizeCanvas = () => {
      const rect = stage.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(rect.width, 1);
      height = Math.max(rect.height, 1);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      drawFrame(false);
    };

    const dropInk = (x, y, count = 9) => {
      const { colors } = getPalette();
      const color = colors[rippleCount % colors.length];
      ripples.push({
        x,
        y,
        r: 4,
        maxR: Math.min(width, height) * (0.42 + Math.random() * 0.22),
        alpha: 0.72,
        color,
      });

      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.5;
        const speed = 0.7 + Math.random() * 1.9;
        particles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          r: 2 + Math.random() * 3.5,
          alpha: 0.78,
          color: colors[(rippleCount + i) % colors.length],
        });
      }
      if (particles.length > 110) particles = particles.slice(-110);
      if (ripples.length > 24) ripples = ripples.slice(-24);

      rippleCount += 1;
      updateStats();
      if (isMotionDisabled()) drawFrame(false);
    };

    const stirTray = () => {
      const cx = width * 0.5;
      const cy = height * 0.5;
      if (!particles.length) dropInk(cx, cy, 14);
      particles.forEach((p) => {
        const dx = p.x - cx;
        const dy = p.y - cy;
        const dist = Math.hypot(dx, dy) || 1;
        const force = Math.min(3.2, 160 / (dist + 28));
        p.vx += (-dy / dist) * force;
        p.vy += (dx / dist) * force;
      });
      ripples.push({
        x: cx,
        y: cy,
        r: 10,
        maxR: Math.min(width, height) * 0.65,
        alpha: 0.45,
        color: getPalette().colors[1],
      });
      if (isMotionDisabled()) drawFrame(false);
    };

    function drawFrame(advance = true) {
      if (!width || !height) return;
      const { bg, grid } = getPalette();

      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, width, height);

      // Subtle architectural calibration dots
      ctx.fillStyle = grid;
      for (let gx = 24; gx < width; gx += 32) {
        for (let gy = 20; gy < height; gy += 32) {
          ctx.fillRect(gx, gy, 1.5, 1.5);
        }
      }

      // Draw & step particles
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        if (advance) {
          p.x += p.vx;
          p.y += p.vy;
          p.vx *= 0.975;
          p.vy *= 0.975;
          p.alpha *= 0.9965;

          if (p.x < 0) p.x = width;
          if (p.x > width) p.x = 0;
          if (p.y < 0) p.y = height;
          if (p.y > height) p.y = 0;

          if (p.alpha < 0.08) {
            particles.splice(i, 1);
            continue;
          }
        }
        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Draw & expand concentric ripples
      for (let i = ripples.length - 1; i >= 0; i--) {
        const rp = ripples[i];
        if (advance) {
          rp.r += 1.55;
          rp.alpha *= 0.968;
          if (rp.r >= rp.maxR || rp.alpha <= 0.02) {
            ripples.splice(i, 1);
            continue;
          }
        }
        ctx.save();
        ctx.strokeStyle = rp.color;
        ctx.lineWidth = 1.4;
        ctx.globalAlpha = rp.alpha;
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
        ctx.stroke();

        if (rp.r > 18) {
          ctx.globalAlpha = rp.alpha * 0.45;
          ctx.beginPath();
          ctx.arc(rp.x, rp.y, rp.r * 0.62, 0, Math.PI * 2);
          ctx.stroke();
        }
        ctx.restore();
      }
    }

    const loop = () => {
      if (!isVisible || isMotionDisabled()) {
        rafId = null;
        return;
      }
      drawFrame(true);
      rafId = requestAnimationFrame(loop);
    };

    const syncLoop = () => {
      if (isVisible && !isMotionDisabled()) {
        if (!seeded) {
          seeded = true;
          dropInk(width * 0.34, height * 0.48, 10);
          dropInk(width * 0.66, height * 0.44, 10);
        }
        if (!rafId) rafId = requestAnimationFrame(loop);
      } else if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    stage.addEventListener("pointerdown", (e) => {
      const r = stage.getBoundingClientRect();
      dropInk(e.clientX - r.left, e.clientY - r.top, 11);
      lastPointer = { x: e.clientX - r.left, y: e.clientY - r.top };
    });

    stage.addEventListener(
      "pointermove",
      (e) => {
        if (isMotionDisabled()) return;
        const r = stage.getBoundingClientRect();
        const x = e.clientX - r.left;
        const y = e.clientY - r.top;
        if (lastPointer) {
          const dx = x - lastPointer.x;
          const dy = y - lastPointer.y;
          const speed = Math.hypot(dx, dy);
          particles.forEach((p) => {
            const d = Math.hypot(p.x - x, p.y - y);
            if (d < 95 && d > 0) {
              const push = (1 - d / 95) * 0.32;
              p.vx += dx * push;
              p.vy += dy * push;
            }
          });
          if (speed > 26 && ripples.length < 18) {
            ripples.push({
              x,
              y,
              r: 3,
              maxR: 48,
              alpha: 0.35,
              color: getPalette().colors[2],
            });
          }
        }
        lastPointer = { x, y };
      },
      { passive: true }
    );

    stage.addEventListener("pointerleave", () => {
      lastPointer = null;
    });

    dropBtn?.addEventListener("click", () => {
      dropInk(width * (0.25 + Math.random() * 0.5), height * (0.28 + Math.random() * 0.44), 12);
    });
    stirBtn?.addEventListener("click", stirTray);
    resetBtn?.addEventListener("click", () => {
      ripples = [];
      particles = [];
      rippleCount = 0;
      updateStats();
      drawFrame(false);
    });

    if (typeof ResizeObserver !== "undefined") {
      new ResizeObserver(resizeCanvas).observe(stage);
    } else {
      window.addEventListener("resize", resizeCanvas, { passive: true });
    }

    const themeObs = new MutationObserver(() => drawFrame(false));
    themeObs.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

    const trayObs = new IntersectionObserver(
      (entries) => {
        isVisible = entries.some((entry) => entry.isIntersecting);
        syncLoop();
      },
      { threshold: 0.08 }
    );
    trayObs.observe(stage);
    document.addEventListener("motionchange", syncLoop);
    resizeCanvas();
  };

  setupFluidTray();

  /* ==========================================================================
     4. LIVE PROJECT PREVIEW SHOWCASES (SCREENSHOTS + INTERACTIVE SIMULATORS)
     ========================================================================== */
  const setupLivePreviews = () => {
    // Shared Screenshots vs Simulator tab switcher inside every .project-preview
    $$(".project-preview").forEach((preview) => {
      const modeBtns = $$("[data-mode-btn]", preview);
      const panes = $$("[data-mode-pane]", preview);
      if (!modeBtns.length || !panes.length) return;

      modeBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
          const target = btn.dataset.modeBtn;
          modeBtns.forEach((b) => {
            const active = b === btn;
            b.classList.toggle("is-active", active);
            b.setAttribute("aria-selected", String(active));
          });
          panes.forEach((pane) => {
            pane.classList.toggle("is-active", pane.dataset.modePane === target);
          });
        });
      });
    });

    const aquaEl = $('[data-preview="aqualife"]');
    const rwEl = $('[data-preview="rwpay"]');
    const erpEl = $('[data-preview="essms"]');
    const autoPreviews = [];

    if (aquaEl) {
      // AquaLife multi-screenshot switcher + lightbox sync
      const shotBtns = $$("[data-aqua-shot]", aquaEl);
      const shotImg = $("#aquaShotImg", aquaEl);
      const shotBtnFrame = $("#aquaShotBtn", aquaEl);

      shotBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
          const src = btn.dataset.aquaShot;
          const title = btn.dataset.shotTitle || "AquaLife Preview";
          shotBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
          if (shotImg && src) {
            shotImg.src = src;
            shotImg.alt = title;
          }
          if (shotBtnFrame && src) {
            shotBtnFrame.dataset.openCert = src;
            shotBtnFrame.dataset.certName = title;
          }
        });
      });

      // AquaLife interactive WSM / EWS slider simulator
      const doSlider = $("[data-sim-do]", aquaEl);
      const phSlider = $("[data-sim-ph]", aquaEl);
      const tempSlider = $("[data-sim-temp]", aquaEl);
      const valEls = $$("[data-aqua-val]", aquaEl);
      const scoreEl = $("[data-aqua-score]", aquaEl);
      const pathEl = $("[data-aqua-path]", aquaEl);
      const dotEl = $("[data-aqua-dot]", aquaEl);

      const updateAquaSim = () => {
        if (!doSlider || !phSlider || !tempSlider) return;
        const doVal = parseFloat(doSlider.value);
        const phVal = parseFloat(phSlider.value);
        const tempVal = parseFloat(tempSlider.value);

        if (valEls[0]) valEls[0].textContent = `${doVal.toFixed(1)} mg/L`;
        if (valEls[1]) valEls[1].textContent = phVal.toFixed(1);
        if (valEls[2]) valEls[2].textContent = `${tempVal.toFixed(1)} °C`;

        const doScore = Math.max(0, 100 - Math.abs(doVal - 7.0) * 18);
        const phScore = Math.max(0, 100 - Math.abs(phVal - 7.8) * 28);
        const tempScore = Math.max(0, 100 - Math.abs(tempVal - 28.0) * 12);
        const wsm = Math.max(12, Math.min(99.5, doScore * 0.45 + phScore * 0.3 + tempScore * 0.25));

        if (scoreEl) {
          scoreEl.classList.remove("preview-pill--warn", "preview-pill--alert");
          let statusLabel = "Optimal";
          if (wsm < 60) {
            statusLabel = "Critical Alert";
            scoreEl.classList.add("preview-pill--alert");
          } else if (wsm < 80) {
            statusLabel = "Warning";
            scoreEl.classList.add("preview-pill--warn");
          }
          scoreEl.textContent = `WSM ${wsm.toFixed(1)} · ${statusLabel}`;
        }

        const yEnd = Math.round(46 - (wsm / 100) * 38);
        const yMid = Math.round(42 - (doScore / 100) * 24);
        const yPeak = Math.round(40 - (phScore / 100) * 26);
        if (pathEl) {
          pathEl.setAttribute(
            "d",
            `M 4 38 C 48 36, 80 ${yMid}, 122 ${yMid} C 168 ${yPeak}, 206 ${yEnd + 4}, 244 ${yEnd} L 274 ${yEnd}`
          );
        }
        if (dotEl) {
          dotEl.setAttribute("cx", "274");
          dotEl.setAttribute("cy", String(yEnd));
        }
      };

      [doSlider, phSlider, tempSlider].forEach((input) => input?.addEventListener("input", updateAquaSim));
      updateAquaSim();
    }

    if (rwEl) {
      const toggleRows = $$("[data-rw-toggle]", rwEl);
      const rateEl = $("[data-rw-rate]", rwEl);
      const barEl = $("[data-rw-bar]", rwEl);

      const syncRwLedger = () => {
        if (!toggleRows.length) return;
        const paidCount = toggleRows.filter((row) => row.dataset.paid === "true").length;
        const pct = Math.round((paidCount / toggleRows.length) * 100);
        if (rateEl) rateEl.textContent = `${pct}% Collected`;
        if (barEl) barEl.style.width = `${pct}%`;
      };

      toggleRows.forEach((row) => {
        row.addEventListener("click", () => {
          const isPaid = row.dataset.paid !== "true";
          row.dataset.paid = String(isPaid);
          row.classList.toggle("is-highlight", isPaid);
          const statusB = row.querySelector("b");
          if (statusB) {
            statusB.textContent = isPaid ? "Paid ✓" : "Due";
            statusB.classList.toggle("ledger-status--ok", isPaid);
          }
          syncRwLedger();
        });
      });
      syncRwLedger();
    }

    if (erpEl) {
      const erpStates = [
        {
          tab: 0,
          badge: "Order-to-Cash",
          stages: [
            [
              ["Sales Order #SO-2041", "Queued"],
              ["Payment Reconciliation", "Pending"],
              ["PDF Tax Invoice", "Draft"],
            ],
            [
              ["Sales Order #SO-2041", "Verified"],
              ["Payment Reconciliation", "Settled"],
              ["PDF Tax Invoice", "Ready ✓"],
            ],
          ],
        },
        {
          tab: 1,
          badge: "Procure-to-Pay",
          stages: [
            [
              ["Purchase Order #PO-884", "Review"],
              ["Vendor Goods Receipt", "In Transit"],
              ["AP Payment Run", "Scheduled"],
            ],
            [
              ["Purchase Order #PO-884", "Approved"],
              ["Vendor Goods Receipt", "Matched"],
              ["AP Payment Run", "Synced ✓"],
            ],
          ],
        },
        {
          tab: 2,
          badge: "Inventory Control",
          stages: [
            [
              ["Warehouse SKU-A12", "Checking"],
              ["Reorder Threshold", "Evaluating"],
              ["Stock Audit Log", "Syncing"],
            ],
            [
              ["Warehouse SKU-A12", "420 Units"],
              ["Reorder Threshold", "Healthy"],
              ["Stock Audit Log", "Live ✓"],
            ],
          ],
        },
      ];
      let modIdx = 0;
      let stageIdx = 1;
      const tabBtns = $$("[data-erp-tab]", erpEl);
      const triggerBtn = $("[data-erp-trigger]", erpEl);
      const badgeEl = $("[data-erp-badge]", erpEl);
      const pipelineEl = $("[data-erp-pipeline]", erpEl);
      const lineEls = $$("[data-erp-line]", erpEl);

      const renderErp = (nextMod, nextStage = 1) => {
        modIdx = nextMod % erpStates.length;
        const mod = erpStates[modIdx];
        stageIdx = nextStage % mod.stages.length;
        const rows = mod.stages[stageIdx];

        tabBtns.forEach((b) => b.classList.toggle("is-active", Number(b.dataset.erpTab) === mod.tab));
        if (badgeEl) badgeEl.textContent = mod.badge;
        if (pipelineEl) {
          pipelineEl.classList.remove("is-swapping");
          void pipelineEl.offsetWidth;
          pipelineEl.classList.add("is-swapping");
        }
        lineEls.forEach((row, i) => {
          const pair = rows[i];
          if (!pair) return;
          const labelSpan = row.querySelector("span");
          const stateB = row.querySelector("b");
          if (labelSpan) labelSpan.textContent = pair[0];
          if (stateB) stateB.textContent = pair[1];
        });
      };

      tabBtns.forEach((btn) => {
        btn.addEventListener("click", () => renderErp(Number(btn.dataset.erpTab), 1));
      });
      triggerBtn?.addEventListener("click", () => {
        renderErp(modIdx, stageIdx + 1);
      });
      autoPreviews.push({ el: erpEl, step: () => renderErp(modIdx + 1, 1) });
    }

    if (!autoPreviews.length) return;

    const visibleSet = new Set();
    const pausedSet = new Set();
    const timers = new Map();

    const stopTimer = (item) => {
      const id = timers.get(item);
      if (id) {
        clearInterval(id);
        timers.delete(item);
      }
    };

    const syncTimers = () => {
      const disabled = isMotionDisabled();
      autoPreviews.forEach((item) => {
        const shouldRun = !disabled && visibleSet.has(item) && !pausedSet.has(item);
        if (shouldRun && !timers.has(item)) {
          timers.set(item, setInterval(item.step, 3500));
        } else if (!shouldRun && timers.has(item)) {
          stopTimer(item);
        }
      });
    };

    autoPreviews.forEach((item) => {
      item.el.addEventListener("mouseenter", () => {
        pausedSet.add(item);
        syncTimers();
      });
      item.el.addEventListener("mouseleave", () => {
        pausedSet.delete(item);
        syncTimers();
      });
      item.el.addEventListener("focusin", () => {
        pausedSet.add(item);
        syncTimers();
      });
      item.el.addEventListener("focusout", () => {
        pausedSet.delete(item);
        syncTimers();
      });
    });

    const previewObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const item = autoPreviews.find((p) => p.el === entry.target);
          if (!item) return;
          if (entry.isIntersecting) visibleSet.add(item);
          else visibleSet.delete(item);
        });
        syncTimers();
      },
      { threshold: 0.2 }
    );

    autoPreviews.forEach((item) => previewObserver.observe(item.el));
    document.addEventListener("motionchange", syncTimers);
  };

  setupLivePreviews();
})();
