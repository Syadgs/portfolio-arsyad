"use client";

import React, { createContext, useContext, useEffect, useState, useCallback } from "react";
import { ThemeProvider } from "next-themes";
import { MotionConfig } from "motion/react";
import { Toaster } from "sonner";
import type { Lang } from "@/data/portfolio";

export interface LightboxItem {
  src: string;
  title: string;
}

interface PortfolioContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  reducedMotion: boolean;
  toggleReducedMotion: () => void;
  resumeOpen: boolean;
  setResumeOpen: (open: boolean) => void;
  lightbox: { items: LightboxItem[]; index: number } | null;
  openLightbox: (items: LightboxItem[], index?: number) => void;
  closeLightbox: () => void;
}

const PortfolioContext = createContext<PortfolioContextValue | null>(null);

export function usePortfolio() {
  const ctx = useContext(PortfolioContext);
  if (!ctx) throw new Error("usePortfolio must be used inside PortfolioProvider");
  return ctx;
}

export function PortfolioProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("id");
  const [reducedMotion, setReducedMotion] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [lightbox, setLightbox] = useState<{ items: LightboxItem[]; index: number } | null>(null);

  useEffect(() => {
    const savedLang = localStorage.getItem("portfolio_lang");
    if (savedLang === "en" || savedLang === "id") {
      setLangState(savedLang);
      document.documentElement.lang = savedLang;
    }
    const savedMotion = localStorage.getItem("portfolio_reduce_motion") === "true";
    if (savedMotion) {
      setReducedMotion(true);
      document.documentElement.classList.add("reduce-motion");
    }
  }, []);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    localStorage.setItem("portfolio_lang", next);
    document.documentElement.lang = next;
  }, []);

  const toggleReducedMotion = useCallback(() => {
    setReducedMotion((prev) => {
      const next = !prev;
      localStorage.setItem("portfolio_reduce_motion", String(next));
      document.documentElement.classList.toggle("reduce-motion", next);
      return next;
    });
  }, []);

  const openLightbox = useCallback((items: LightboxItem[], index = 0) => {
    if (!items.length) return;
    setLightbox({ items, index: Math.max(0, Math.min(index, items.length - 1)) });
  }, []);

  const closeLightbox = useCallback(() => setLightbox(null), []);

  return (
    <ThemeProvider attribute="data-theme" defaultTheme="dark" enableSystem={false}>
      <MotionConfig reducedMotion={reducedMotion ? "always" : "user"}>
        <PortfolioContext.Provider
          value={{
            lang,
            setLang,
            reducedMotion,
            toggleReducedMotion,
            resumeOpen,
            setResumeOpen,
            lightbox,
            openLightbox,
            closeLightbox,
          }}
        >
          {children}
          <Toaster
            position="bottom-center"
            toastOptions={{
              style: {
                background: "var(--bg-surface)",
                color: "var(--fg)",
                border: "1px solid var(--line-strong)",
                fontFamily: "var(--font-sans)",
                borderRadius: "999px",
              },
            }}
          />
        </PortfolioContext.Provider>
      </MotionConfig>
    </ThemeProvider>
  );
}
