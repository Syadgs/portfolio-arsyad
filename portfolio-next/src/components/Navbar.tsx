"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import { motion } from "motion/react";
import { Sun, Moon, Pause, Play, Menu, X } from "lucide-react";
import { usePortfolio } from "@/components/PortfolioProvider";
import { PROFILE, UI_COPY } from "@/data/portfolio";

const NAV_ITEMS = [
  { id: "projects", href: "/#projects", key: "navProjects" as const },
  { id: "publications", href: "/#publications", key: "navPubs" as const },
  { id: "experience", href: "/#experience", key: "navExperience" as const },
  { id: "skills", href: "/#skills", key: "navSkills" as const },
  { id: "certifications", href: "/#certifications", key: "navCerts" as const },
  { id: "connect", href: "/#connect", key: "navContact" as const },
];

export function Navbar() {
  const pathname = usePathname();
  const { resolvedTheme, setTheme } = useTheme();
  const { lang, setLang, reducedMotion, toggleReducedMotion, setResumeOpen } = usePortfolio();
  const t = UI_COPY[lang];

  const [mounted, setMounted] = useState(false);
  const [clock, setClock] = useState("--:-- WIB");
  const [activeId, setActiveId] = useState<string>("projects");
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMounted(true);
    const updateClock = () => {
      try {
        const str = new Intl.DateTimeFormat("en-GB", {
          timeZone: "Asia/Jakarta",
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        }).format(new Date());
        setClock(`${str} WIB`);
      } catch {
        setClock("WIB");
      }
    };
    updateClock();
    const id = setInterval(updateClock, 30000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    if (pathname !== "/") {
      setActiveId("projects");
      return;
    }
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      Boolean
    ) as HTMLElement[];
    if (!sections.length) return;

    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) setActiveId(visible.target.id);
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0.1, 0.35] }
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, [pathname]);

  const isLight = mounted && resolvedTheme === "light";
  const indicatorId = hoveredId ?? activeId;

  return (
    <>
      <header
        className="fixed top-0 inset-x-0 z-50 h-16 border-b"
        style={{
          background: "var(--bg)",
          borderColor: "var(--line)",
        }}
      >
        <div className="site-container h-full flex items-center justify-between gap-3">
          {/* Brand + Live Clock */}
          <div className="flex items-center gap-3 min-w-0">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 font-display text-[15.5px] font-semibold min-w-0"
              style={{ color: "var(--fg)" }}
            >
              <span
                className="w-[30px] h-[30px] rounded-full grid place-items-center text-[11.5px] font-bold border shrink-0 transition-transform duration-200 active:scale-95"
                style={{
                  background: "var(--bg-surface)",
                  borderColor: "var(--line-strong)",
                }}
              >
                {PROFILE.initials}
              </span>
              <span className="truncate">{PROFILE.shortName}</span>
            </Link>
            <span
              className="hidden xl:inline-block font-mono-code text-xs pl-3 border-l tabular-nums whitespace-nowrap"
              style={{ color: "var(--muted)", borderColor: "var(--line)" }}
              aria-hidden="true"
            >
              Semarang · {clock}
            </span>
          </div>

          {/* Desktop Navigation with Motion shared-layout pill */}
          <nav
            className="hidden lg:flex items-center gap-1"
            aria-label="Primary Navigation"
            onMouseLeave={() => setHoveredId(null)}
          >
            {NAV_ITEMS.map((item) => {
              const isCurrent = indicatorId === item.id;
              const isActiveSection = activeId === item.id;
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  onMouseEnter={() => setHoveredId(item.id)}
                  className="relative px-3 py-1.5 rounded-full text-[13px] font-medium whitespace-nowrap transition-colors duration-150"
                  style={{
                    color: isActiveSection ? "var(--accent)" : "var(--muted)",
                  }}
                >
                  {isCurrent && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: "spring", duration: 0.35, bounce: 0.12 }}
                      className="absolute inset-0 rounded-full -z-10 border"
                      style={{
                        background: "var(--bg-surface)",
                        borderColor: "var(--line)",
                      }}
                    />
                  )}
                  {t[item.key]}
                </Link>
              );
            })}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setTheme(isLight ? "dark" : "light")}
              className="hidden sm:inline-flex items-center gap-1.5 h-[34px] px-2.5 rounded-full border font-mono-code text-xs font-medium transition-transform duration-150 active:scale-95 cursor-pointer"
              style={{
                background: "var(--bg-surface)",
                borderColor: "var(--line-strong)",
                color: "var(--fg-soft)",
              }}
              aria-label="Toggle theme"
            >
              {isLight ? <Moon className="w-3.5 h-3.5" /> : <Sun className="w-3.5 h-3.5" />}
              <span className="hidden xl:inline">{isLight ? t.btnThemeDark : t.btnThemeLight}</span>
            </button>

            <button
              type="button"
              onClick={toggleReducedMotion}
              aria-pressed={reducedMotion}
              className="hidden sm:inline-flex items-center gap-1.5 h-[34px] px-2.5 rounded-full border font-mono-code text-xs font-medium transition-transform duration-150 active:scale-95 cursor-pointer"
              style={{
                background: reducedMotion ? "var(--fg)" : "var(--bg-surface)",
                borderColor: reducedMotion ? "var(--fg)" : "var(--line-strong)",
                color: reducedMotion ? "var(--bg)" : "var(--fg-soft)",
              }}
              aria-label={reducedMotion ? t.btnMotionPlay : t.btnMotionPause}
            >
              {reducedMotion ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
              <span className="hidden xl:inline">
                {reducedMotion ? t.btnMotionPlay : t.btnMotionPause}
              </span>
            </button>

            {/* ID / EN Toggle */}
            <div
              className="inline-flex items-center p-0.5 rounded-full border"
              style={{ background: "var(--bg-surface)", borderColor: "var(--line-strong)" }}
              role="group"
              aria-label="Switch language"
            >
              {(["id", "en"] as const).map((code) => {
                const active = lang === code;
                return (
                  <button
                    key={code}
                    type="button"
                    onClick={() => setLang(code)}
                    aria-pressed={active}
                    className="relative px-2.5 py-1 rounded-full font-mono-code text-xs font-semibold uppercase transition-colors duration-150 cursor-pointer"
                    style={{ color: active ? "var(--bg)" : "var(--muted)" }}
                  >
                    {active && (
                      <motion.span
                        layoutId="lang-pill"
                        transition={{ type: "spring", duration: 0.3, bounce: 0.1 }}
                        className="absolute inset-0 rounded-full -z-0"
                        style={{ background: "var(--fg)" }}
                      />
                    )}
                    <span className="relative z-10">{code}</span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setResumeOpen(true)}
              className="hidden sm:inline-flex items-center h-9 px-3.5 rounded-full text-[12.5px] font-semibold whitespace-nowrap transition-transform duration-150 active:scale-95 cursor-pointer"
              style={{
                background: "var(--accent)",
                color: "var(--accent-text)",
              }}
            >
              {t.navCv}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-expanded={mobileOpen}
              aria-label="Toggle menu"
              className="lg:hidden w-10 h-10 rounded-full border grid place-items-center transition-transform duration-150 active:scale-95 cursor-pointer"
              style={{ background: "var(--bg-surface)", borderColor: "var(--line-strong)" }}
            >
              {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu (Single Container Entrance — no double stagger) */}
      {mobileOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.24, ease: [0.32, 0.72, 0, 1] }}
          className="fixed inset-x-0 top-16 bottom-0 z-40 p-6 flex flex-col gap-1 overflow-y-auto lg:hidden"
          style={{ background: "var(--bg)" }}
        >
          {NAV_ITEMS.map((item, i) => (
            <Link
              key={item.id}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="flex items-baseline gap-4 py-3.5 border-b font-display text-xl font-semibold"
              style={{ borderColor: "var(--line)", color: "var(--fg)" }}
            >
              <span className="font-mono-code text-xs" style={{ color: "var(--muted)" }}>
                0{i + 1}
              </span>
              <span>{t[item.key]}</span>
            </Link>
          ))}
          <div className="flex flex-wrap gap-2.5 mt-6">
            <button
              type="button"
              onClick={() => setTheme(isLight ? "dark" : "light")}
              className="px-4 py-2.5 rounded-full border text-sm font-medium"
              style={{ borderColor: "var(--line-strong)", background: "var(--bg-surface)" }}
            >
              {isLight ? t.btnThemeDark : t.btnThemeLight}
            </button>
            <button
              type="button"
              onClick={toggleReducedMotion}
              className="px-4 py-2.5 rounded-full border text-sm font-medium"
              style={{ borderColor: "var(--line-strong)", background: "var(--bg-surface)" }}
            >
              {reducedMotion ? t.btnMotionPlay : t.btnMotionPause}
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                setResumeOpen(true);
              }}
              className="px-4 py-2.5 rounded-full text-sm font-semibold"
              style={{ background: "var(--accent)", color: "var(--accent-text)" }}
            >
              {t.btnResume}
            </button>
          </div>
        </motion.div>
      )}
    </>
  );
}
