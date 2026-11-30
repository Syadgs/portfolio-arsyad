"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Moon, Pause, Play, Sun, Volume2, VolumeX } from "lucide-react";
import { usePortfolio } from "@/components/providers/portfolio-provider";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";

interface NavbarProps {
  mode?: "home" | "archive";
  activeSection?: string;
}

export function Navbar({ mode = "home", activeSection = "hero" }: NavbarProps) {
  const {
    lang,
    t,
    setLang,
    theme,
    toggleTheme,
    reduceMotion,
    toggleMotion,
    soundEnabled,
    toggleSound,
    openResume,
    wibTime,
  } = usePortfolio();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const [hoveredHref, setHoveredHref] = useState<string | null>(null);
  const navLinksRef = useRef<HTMLElement>(null);
  const indicatorRef = useRef<HTMLSpanElement>(null);

  const navItems =
    mode === "home"
      ? [
          { href: "#projects", id: "projects", label: t.navProjects, num: "01" },
          { href: "#publications", id: "publications", label: t.navPubs, num: "02" },
          { href: "#experience", id: "experience", label: t.navExperience, num: "03" },
          { href: "#skills", id: "skills", label: t.navSkills, num: "04" },
          { href: "#certifications", id: "certifications", label: t.navCerts, num: "05" },
          { href: "#connect", id: "connect", label: t.navContact, num: "06" },
        ]
      : [
          { href: "/#projects", id: "projects", label: t.navProjects, num: "01" },
          { href: "/#publications", id: "publications", label: t.navPubs, num: "02" },
          { href: "/#experience", id: "experience", label: t.navExperience, num: "03" },
          { href: "/#skills", id: "skills", label: t.navSkills, num: "04" },
          { href: "/#connect", id: "connect", label: t.navContact, num: "05" },
        ];

  useEffect(() => {
    let lastY = window.scrollY;
    let ticking = false;

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        const y = window.scrollY;
        setIsScrolled(y > 20);
        if (!mobileOpen) {
          const delta = y - lastY;
          if (delta > 6 && y > 220) setIsHidden(true);
          else if (delta < -6 || y <= 220) setIsHidden(false);
        }
        lastY = y;
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, [mobileOpen]);

  // Sync sliding nav indicator
  useEffect(() => {
    const container = navLinksRef.current;
    const indicator = indicatorRef.current;
    if (!container || !indicator) return;

    const targetHref =
      hoveredHref || (mode === "home" ? `#${activeSection}` : null);
    const linkEl = targetHref
      ? (container.querySelector(`a[href="${targetHref}"]`) as HTMLElement | null)
      : null;

    if (!linkEl || container.offsetParent === null) {
      indicator.classList.remove("is-visible");
      return;
    }

    const left = linkEl.offsetLeft;
    const width = linkEl.offsetWidth;
    indicator.style.transform = `translate3d(${left}px, 0, 0) scaleX(${(width / 100).toFixed(4)})`;
    indicator.classList.add("is-visible");
  }, [hoveredHref, activeSection, lang, mode]);

  const themeLabel = theme === "light" ? t.btnThemeDark : t.btnThemeLight;
  const motionLabel = reduceMotion ? t.btnMotionPlay : t.btnMotionPause;

  return (
    <header
      className={`nav${isScrolled ? " is-scrolled" : ""}${isHidden ? " nav--hidden" : ""}`}
      id="nav"
    >
      <div className="container nav__inner">
        <div className="nav__brand-group">
          <Link
            href={mode === "home" ? "#hero" : "/"}
            className="nav__brand"
            id="nav-brand"
            aria-label="Kembali ke beranda"
          >
            <span className="nav__logo">AG</span>
            <span className="nav__name">Arsyad Grant</span>
          </Link>
          <span className="nav__clock" aria-hidden="true">
            Semarang · {wibTime} WIB
          </span>
        </div>

        <nav
          ref={navLinksRef}
          className="nav__links"
          aria-label="Navigasi Utama"
          onMouseLeave={() => setHoveredHref(null)}
        >
          <span ref={indicatorRef} className="nav__indicator" aria-hidden="true" />
          {navItems.map((item) => {
            const isActive = mode === "home" && activeSection === item.id;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`nav__link${isActive ? " is-active" : ""}`}
                onMouseEnter={() => setHoveredHref(item.href)}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="nav__actions">
          <button
            type="button"
            className="util-btn"
            aria-pressed={theme === "light"}
            title="Ganti Tema Terang / Gelap"
            onClick={(e) => toggleTheme(e.currentTarget)}
          >
            {theme === "light" ? (
              <Moon className="size-4" aria-hidden="true" />
            ) : (
              <Sun className="size-4" aria-hidden="true" />
            )}
            <span className="util-btn__label">{themeLabel}</span>
          </button>

          <button
            type="button"
            className="util-btn"
            aria-pressed={reduceMotion}
            title="Jeda atau aktifkan animasi"
            onClick={toggleMotion}
          >
            {reduceMotion ? (
              <Play className="size-4" aria-hidden="true" />
            ) : (
              <Pause className="size-4" aria-hidden="true" />
            )}
            <span className="util-btn__label">{motionLabel}</span>
          </button>

          <button
            type="button"
            className={`util-btn${soundEnabled ? " is-sound-on" : ""}`}
            aria-pressed={soundEnabled}
            title="Aktifkan atau matikan efek suara UI"
            onClick={toggleSound}
          >
            {soundEnabled ? (
              <Volume2 className="size-4" aria-hidden="true" />
            ) : (
              <VolumeX className="size-4" aria-hidden="true" />
            )}
            <span className="util-btn__label">
              {soundEnabled ? t.btnSoundOn : t.btnSoundOff}
            </span>
          </button>

          <div
            className="lang-toggle"
            role="group"
            aria-label="Switch Language / Ganti Bahasa"
          >
            <button
              type="button"
              className={`lang-btn${lang === "id" ? " is-active" : ""}`}
              aria-pressed={lang === "id"}
              onClick={() => setLang("id")}
            >
              ID
            </button>
            <button
              type="button"
              className={`lang-btn${lang === "en" ? " is-active" : ""}`}
              aria-pressed={lang === "en"}
              onClick={() => setLang("en")}
            >
              EN
            </button>
          </div>

          <button
            type="button"
            className="nav__status"
            id="nav-cv"
            onClick={openResume}
          >
            {t.navCv}
          </button>

          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger asChild>
              <button
                type="button"
                className="nav__toggle"
                aria-label="Buka menu"
                aria-expanded={mobileOpen}
              >
                <span />
                <span />
              </button>
            </SheetTrigger>
            <SheetContent>
              <div className="pr-8">
                <SheetTitle>Arsyad Grant Saputro</SheetTitle>
                <SheetDescription>Semarang · {wibTime} WIB</SheetDescription>
              </div>

              <nav className="flex flex-col gap-1 mt-2" aria-label="Menu Mobile">
                {navItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-baseline gap-3 border-b border-[var(--line)] py-3.5 font-display text-xl font-medium text-[var(--fg)] hover:text-[var(--accent)] transition-colors"
                  >
                    <small className="font-mono text-xs text-[var(--muted)]">
                      {item.num}
                    </small>
                    <span>{item.label}</span>
                  </Link>
                ))}
              </nav>

              <div className="mt-auto flex flex-col gap-2.5 pt-4">
                <div className="grid grid-cols-2 gap-2">
                  <Button
                    type="button"
                    variant="ghost"
                    onClick={(e) => toggleTheme(e.currentTarget)}
                  >
                    {themeLabel}
                  </Button>
                  <Button type="button" variant="ghost" onClick={toggleMotion}>
                    {motionLabel}
                  </Button>
                </div>
                <Button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    openResume();
                  }}
                >
                  {t.btnResume}
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
