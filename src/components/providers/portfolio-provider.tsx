"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { toast } from "sonner";
import { TRANSLATIONS, type Lang, type TranslationDict } from "@/data/translations";
import type { GalleryItem } from "@/data/portfolio";
import { soundEngine } from "@/lib/sound";

type Theme = "dark" | "light";

interface GalleryState {
  open: boolean;
  items: GalleryItem[];
  index: number;
}

interface PortfolioContextValue {
  lang: Lang;
  t: TranslationDict;
  setLang: (lang: Lang) => void;
  theme: Theme;
  toggleTheme: (originEl?: HTMLElement | null) => void;
  reduceMotion: boolean;
  toggleMotion: () => void;
  soundEnabled: boolean;
  toggleSound: () => void;
  resumeOpen: boolean;
  openResume: () => void;
  setResumeOpen: (open: boolean) => void;
  gallery: GalleryState;
  openGallery: (items: GalleryItem[], startIndex?: number) => void;
  closeGallery: () => void;
  stepGallery: (delta: number) => void;
  copyEmail: (email?: string) => Promise<void>;
  wibTime: string;
}

const PortfolioContext = createContext<PortfolioContextValue | null>(null);

function formatWibTime(): string {
  try {
    return new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Jakarta",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    }).format(new Date());
  } catch {
    const d = new Date();
    return `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
  }
}

export function PortfolioProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("id");
  const [theme, setThemeState] = useState<Theme>("dark");
  const [reduceMotion, setReduceMotionState] = useState<boolean>(false);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(false);
  const [resumeOpen, setResumeOpen] = useState<boolean>(false);
  const [wibTime, setWibTime] = useState<string>("--:--");
  const [gallery, setGallery] = useState<GalleryState>({
    open: false,
    items: [],
    index: 0,
  });

  // Hydrate preferences from localStorage
  useEffect(() => {
    try {
      const savedLang = localStorage.getItem("portfolio_lang");
      if (savedLang === "en" || savedLang === "id") {
        setLangState(savedLang);
        document.documentElement.lang = savedLang;
      }
      const savedTheme = localStorage.getItem("portfolio_theme");
      if (savedTheme === "light") {
        setThemeState("light");
        document.documentElement.setAttribute("data-theme", "light");
      }
      const savedMotion = localStorage.getItem("portfolio_reduce_motion") === "true";
      if (savedMotion) {
        setReduceMotionState(true);
        document.documentElement.classList.add("reduce-motion");
      }
      const savedSound = localStorage.getItem("portfolio_sound") === "true";
      if (savedSound) {
        setSoundEnabled(true);
        soundEngine.setEnabled(true);
      }
    } catch {
      // ignore storage errors
    }

    setWibTime(formatWibTime());
    const id = setInterval(() => setWibTime(formatWibTime()), 15000);
    return () => clearInterval(id);
  }, []);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    document.documentElement.lang = next;
    try {
      localStorage.setItem("portfolio_lang", next);
    } catch {}
    document.dispatchEvent(new CustomEvent("langchange", { detail: { lang: next } }));
  }, []);

  const applyThemeDOM = useCallback((next: Theme) => {
    setThemeState(next);
    try {
      localStorage.setItem("portfolio_theme", next);
    } catch {}
    const themeMeta = document.querySelector('meta[name="theme-color"]');
    if (next === "light") {
      document.documentElement.setAttribute("data-theme", "light");
      themeMeta?.setAttribute("content", "#ecebe7");
    } else {
      document.documentElement.removeAttribute("data-theme");
      themeMeta?.setAttribute("content", "#0c0c0e");
    }
  }, []);

  const toggleTheme = useCallback(
    (originEl?: HTMLElement | null) => {
      const next: Theme = theme === "light" ? "dark" : "light";
      const prefersReduced =
        reduceMotion || window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      const docWithTransition = document as Document & {
        startViewTransition?: (cb: () => void) => { ready: Promise<void> };
      };

      if (!prefersReduced && typeof docWithTransition.startViewTransition === "function") {
        const rect = originEl?.getBoundingClientRect();
        const x = rect ? rect.left + rect.width / 2 : window.innerWidth - 80;
        const y = rect ? rect.top + rect.height / 2 : 32;
        const maxR = Math.hypot(
          Math.max(x, window.innerWidth - x),
          Math.max(y, window.innerHeight - y)
        );
        const transition = docWithTransition.startViewTransition(() => applyThemeDOM(next));
        transition.ready
          .then(() => {
            document.documentElement.animate(
              {
                clipPath: [
                  `circle(0px at ${x}px ${y}px)`,
                  `circle(${maxR}px at ${x}px ${y}px)`,
                ],
              },
              {
                duration: 480,
                easing: "cubic-bezier(0.22, 1, 0.36, 1)",
                pseudoElement: "::view-transition-new(root)",
              }
            );
          })
          .catch(() => {});
        return;
      }

      if (!prefersReduced) {
        document.documentElement.classList.add("theme-transitioning");
        setTimeout(() => {
          document.documentElement.classList.remove("theme-transitioning");
        }, 300);
      }
      applyThemeDOM(next);
      soundEngine.playChime(next === "light");
    },
    [theme, reduceMotion, applyThemeDOM]
  );

  const toggleMotion = useCallback(() => {
    soundEngine.playClick();
    setReduceMotionState((prev) => {
      const next = !prev;
      try {
        localStorage.setItem("portfolio_reduce_motion", String(next));
      } catch {}
      document.documentElement.classList.toggle("reduce-motion", next);
      document.dispatchEvent(new CustomEvent("motionchange", { detail: { paused: next } }));
      return next;
    });
  }, []);

  const toggleSound = useCallback(() => {
    setSoundEnabled((prev) => {
      const next = !prev;
      soundEngine.setEnabled(next);
      try {
        localStorage.setItem("portfolio_sound", String(next));
      } catch {}
      if (next) soundEngine.playChime(true);
      return next;
    });
  }, []);

  // Global delegated tactile UI sound cues when sound is enabled
  useEffect(() => {
    if (!soundEnabled) return;
    let lastHoverTarget: EventTarget | null = null;
    const onPointerOver = (e: PointerEvent) => {
      const el = (e.target as HTMLElement | null)?.closest?.(
        ".nav__link, .preview-tab, .cert-filter-btn, .method-step, .work-stage__dot, .lang-btn"
      );
      if (el && el !== lastHoverTarget) {
        lastHoverTarget = el;
        soundEngine.playTick();
      } else if (!el) {
        lastHoverTarget = null;
      }
    };
    const onClick = (e: MouseEvent) => {
      const el = (e.target as HTMLElement | null)?.closest?.(
        "button, a, [role='button']"
      );
      if (el) soundEngine.playClick();
    };
    document.addEventListener("pointerover", onPointerOver, { passive: true });
    document.addEventListener("click", onClick, { passive: true });
    return () => {
      document.removeEventListener("pointerover", onPointerOver);
      document.removeEventListener("click", onClick);
    };
  }, [soundEnabled]);

  const openResume = useCallback(() => {
    soundEngine.playChime(true);
    setResumeOpen(true);
  }, []);

  const openGallery = useCallback((items: GalleryItem[], startIndex = 0) => {
    if (!items.length) return;
    setGallery({
      open: true,
      items,
      index: Math.max(0, Math.min(startIndex, items.length - 1)),
    });
  }, []);

  const closeGallery = useCallback(() => {
    setGallery((prev) => ({ ...prev, open: false }));
  }, []);

  const stepGallery = useCallback((delta: number) => {
    setGallery((prev) => {
      if (prev.items.length <= 1) return prev;
      const nextIdx = (prev.index + delta + prev.items.length) % prev.items.length;
      return { ...prev, index: nextIdx };
    });
  }, []);

  const copyEmail = useCallback(
    async (email = "arsyadgrants@gmail.com") => {
      try {
        await navigator.clipboard.writeText(email);
      } catch {
        const ta = document.createElement("textarea");
        ta.value = email;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        ta.remove();
      }
      toast.success(TRANSLATIONS[lang].emailCopiedToast);
    },
    [lang]
  );

  const value = useMemo<PortfolioContextValue>(
    () => ({
      lang,
      t: TRANSLATIONS[lang],
      setLang,
      theme,
      toggleTheme,
      reduceMotion,
      toggleMotion,
      soundEnabled,
      toggleSound,
      resumeOpen,
      openResume,
      setResumeOpen,
      gallery,
      openGallery,
      closeGallery,
      stepGallery,
      copyEmail,
      wibTime,
    }),
    [
      lang,
      setLang,
      theme,
      toggleTheme,
      reduceMotion,
      toggleMotion,
      soundEnabled,
      toggleSound,
      resumeOpen,
      openResume,
      gallery,
      openGallery,
      closeGallery,
      stepGallery,
      copyEmail,
      wibTime,
    ]
  );

  return (
    <PortfolioContext.Provider value={value}>
      {children}
    </PortfolioContext.Provider>
  );
}

export function usePortfolio() {
  const ctx = useContext(PortfolioContext);
  if (!ctx) throw new Error("usePortfolio must be used inside PortfolioProvider");
  return ctx;
}
