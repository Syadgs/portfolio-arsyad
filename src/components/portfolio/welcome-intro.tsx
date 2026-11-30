"use client";

import { useEffect, useState } from "react";

const GREETINGS = [
  { text: "Selamat datang.", brand: false },
  { text: "Welcome.", brand: false },
  { text: "Arsyad Grant.", brand: true },
];

export function WelcomeIntro() {
  const [visible, setVisible] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const [stepIdx, setStepIdx] = useState(0);
  const [pct, setPct] = useState(0);
  const [scaleX, setScaleX] = useState(0);

  useEffect(() => {
    const alreadyDone =
      document.documentElement.classList.contains("intro-done") ||
      sessionStorage.getItem("portfolio_welcome_seen") === "1" ||
      localStorage.getItem("portfolio_reduce_motion") === "true" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (alreadyDone) {
      document.documentElement.classList.add("intro-done");
      return;
    }

    try {
      sessionStorage.setItem("portfolio_welcome_seen", "1");
    } catch {}

    setVisible(true);

    let dismissed = false;
    let rafId = 0;
    let doneTimer: ReturnType<typeof setTimeout> | null = null;
    let leaveTimer: ReturnType<typeof setTimeout> | null = null;

    const dismiss = () => {
      if (dismissed) return;
      dismissed = true;
      if (rafId) cancelAnimationFrame(rafId);
      if (doneTimer) clearTimeout(doneTimer);
      setLeaving(true);
      leaveTimer = setTimeout(() => {
        document.documentElement.classList.add("intro-done");
        setVisible(false);
      }, 560);
    };

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") dismiss();
    };
    window.addEventListener("keydown", onKey);

    const start = performance.now();
    const duration = 1150;

    const tick = (now: number) => {
      if (dismissed) return;
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setScaleX(eased);
      setPct(Math.round(eased * 100));

      if (t >= 0.68) setStepIdx(2);
      else if (t >= 0.34) setStepIdx(1);

      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        doneTimer = setTimeout(dismiss, 200);
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("keydown", onKey);
      if (rafId) cancelAnimationFrame(rafId);
      if (doneTimer) clearTimeout(doneTimer);
      if (leaveTimer) clearTimeout(leaveTimer);
    };
  }, []);

  if (!visible) return null;

  const greeting = GREETINGS[stepIdx] || GREETINGS[0];

  return (
    <div
      className={`welcome-intro${leaving ? " is-leaving" : ""}`}
      id="welcomeIntro"
      role="status"
      aria-live="polite"
      aria-label="Selamat datang di portofolio Arsyad Grant Saputro"
      onClick={() => {
        setLeaving(true);
        setTimeout(() => {
          document.documentElement.classList.add("intro-done");
          setVisible(false);
        }, 560);
      }}
    >
      <div className="welcome-intro__top">
        <div className="welcome-intro__brand">
          <span className="welcome-intro__monogram">AG</span>
          <span>Arsyad Grant Saputro</span>
        </div>
        <span className="welcome-intro__meta">Semarang · 2026</span>
      </div>

      <div className="welcome-intro__center">
        <div className="welcome-intro__stage">
          <span
            className={`welcome-intro__word${greeting.brand ? " is-brand" : ""}`}
            id="welcomeWord"
          >
            {greeting.text}
          </span>
        </div>
        <div className="welcome-intro__line" aria-hidden="true">
          <span style={{ transform: `scaleX(${scaleX.toFixed(4)})` }} />
        </div>
      </div>

      <div className="welcome-intro__bottom">
        <span className="welcome-intro__hint">Klik atau tekan Esc</span>
        <span className="welcome-intro__pct">{String(pct).padStart(2, "0")}%</span>
      </div>
    </div>
  );
}
