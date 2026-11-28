"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence, useMotionValue, useSpring } from "motion/react";
import { toast } from "sonner";
import { ArrowUpRight, FileText, Copy, Check, Phone, MapPin } from "lucide-react";
import { useTheme } from "next-themes";
import { usePortfolio } from "@/components/PortfolioProvider";
import { Navbar } from "@/components/Navbar";
import { ScrollProgress } from "@/components/ScrollProgress";
import { FluidHeroCanvas } from "@/components/FluidHeroCanvas";
import { AmbientMatrix } from "@/components/AmbientMatrix";
import { MethodLedger } from "@/components/MethodLedger";
import { WorkSplitStage } from "@/components/WorkSplitStage";
import { ExperienceTimeline } from "@/components/ExperienceTimeline";
import { CertificationsRegistry } from "@/components/CertificationsRegistry";
import {
  PROFILE,
  PROJECTS,
  PUBLICATIONS,
  EDUCATION,
  SKILL_GROUPS,
  UI_COPY,
} from "@/data/portfolio";

const TICKER_ITEMS = [
  "PYTHON",
  "SQL & POSTGRESQL",
  "LARAVEL & REACT",
  "NEXT.JS & TYPESCRIPT",
  "POWER BI & ARCGIS",
  "ICOMB 2026 MALAYSIA",
  "CUM LAUDE UNDIP · GPA 3.55",
];

const SPRING_TILT = { stiffness: 160, damping: 20, mass: 0.8 };

export function HomeClient() {
  const { lang, setResumeOpen, reducedMotion } = usePortfolio();
  const { resolvedTheme } = useTheme();
  const t = UI_COPY[lang];
  const portraitRef = useRef<HTMLElement | null>(null);
  const [copied, setCopied] = useState(false);

  // Spring-driven Hero Studio Portrait (interruptible, zero React re-renders per frame)
  const rawRx = useMotionValue(0);
  const rawRy = useMotionValue(0);
  const rawIx = useMotionValue(0);
  const rawIy = useMotionValue(0);
  const rotateX = useSpring(rawRx, SPRING_TILT);
  const rotateY = useSpring(rawRy, SPRING_TILT);
  const imgX = useSpring(rawIx, SPRING_TILT);
  const imgY = useSpring(rawIy, SPRING_TILT);

  // Subtle ±4px magnetic spring pull on Hero primary CTA
  const ctaRawX = useMotionValue(0);
  const ctaRawY = useMotionValue(0);
  const ctaX = useSpring(ctaRawX, { stiffness: 220, damping: 18 });
  const ctaY = useSpring(ctaRawY, { stiffness: 220, damping: 18 });

  const handleHeroMove = (e: React.PointerEvent<HTMLElement>) => {
    if (reducedMotion || !portraitRef.current) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const r = portraitRef.current.getBoundingClientRect();
    const nx = Math.max(-1, Math.min(1, (e.clientX - (r.left + r.width / 2)) / 360));
    const ny = Math.max(-1, Math.min(1, (e.clientY - (r.top + r.height / 2)) / 320));
    rawRx.set(-ny * 5.5);
    rawRy.set(nx * 6.5);
    rawIx.set(nx * 5);
    rawIy.set(ny * 4);
  };

  const resetPortrait = () => {
    rawRx.set(0);
    rawRy.set(0);
    rawIx.set(0);
    rawIy.set(0);
  };

  const handleCtaMove = (e: React.PointerEvent<HTMLAnchorElement>) => {
    if (reducedMotion) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const r = e.currentTarget.getBoundingClientRect();
    ctaRawX.set(((e.clientX - r.left) / Math.max(r.width, 1) - 0.5) * 8);
    ctaRawY.set(((e.clientY - r.top) / Math.max(r.height, 1) - 0.5) * 6);
  };

  const resetCta = () => {
    ctaRawX.set(0);
    ctaRawY.set(0);
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      toast.success(t.copiedToast);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      toast.info(PROFILE.email);
    }
  };

  const isLight = resolvedTheme === "light";
  const supportingProjects = PROJECTS.filter((p) => !p.featured);

  return (
    <>
      <a
        href="#main-content"
        className="fixed top-3 left-3.5 z-[200] px-4 py-2 rounded-full text-xs font-semibold -translate-y-40 focus:translate-y-0 transition-transform"
        style={{ background: "var(--accent)", color: "var(--accent-text)" }}
      >
        {t.skipToMain}
      </a>

      <ScrollProgress />
      <Navbar />
      <AmbientMatrix />

      <main id="main-content" className="relative z-10">
        {/* ============ HERO ============ */}
        <section
          id="hero"
          onPointerMove={handleHeroMove}
          onPointerLeave={resetPortrait}
          className="relative overflow-hidden min-h-[min(90svh,800px)] flex items-center pt-28 pb-16 border-b"
          style={{ background: "var(--bg)", borderColor: "var(--line)" }}
        >
          <FluidHeroCanvas />
          {/* Contrast scrim for crisp readability */}
          <div
            aria-hidden="true"
            className="absolute inset-0 z-[1] pointer-events-none"
            style={{
              background: isLight
                ? "radial-gradient(ellipse 75% 75% at 32% 48%, rgba(236,235,231,0.78) 0%, rgba(236,235,231,0.34) 65%, rgba(236,235,231,0.1) 100%)"
                : "radial-gradient(ellipse 75% 75% at 32% 48%, rgba(12,12,14,0.76) 0%, rgba(12,12,14,0.38) 65%, rgba(12,12,14,0.12) 100%)",
            }}
          />

          <div className="site-container relative z-[2]">
            <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_auto] items-start gap-10 lg:gap-16">
              <div>
                <p className="font-mono-code text-xs mb-5 max-w-[70ch]" style={{ color: "var(--muted)" }}>
                  {t.heroNow}
                </p>

                <h1 className="font-display font-semibold tracking-[-0.03em] leading-[1.06] text-[clamp(34px,4.8vw,68px)] max-w-[22ch] mb-6 text-balance">
                  <span>{t.heroPitchPre} </span>
                  <em className="not-italic" style={{ color: "var(--accent)" }}>
                    {t.heroPitchEm}
                  </em>{" "}
                  <span>{t.heroPitchPost}</span>
                </h1>

                <div className="flex flex-wrap items-center gap-4 mb-6">
                  <span className="font-mono-code text-[12.5px]" style={{ color: "var(--fg-soft)" }}>
                    {t.heroAvailable}
                  </span>
                  <div className="flex flex-wrap items-center gap-3">
                    <motion.a
                      href="#projects"
                      style={{
                        x: reducedMotion ? 0 : ctaX,
                        y: reducedMotion ? 0 : ctaY,
                        background: "var(--accent)",
                        color: "var(--accent-text)",
                      }}
                      onPointerMove={handleCtaMove}
                      onPointerLeave={resetCta}
                      whileTap={{ scale: 0.96 }}
                      className="inline-flex items-center gap-2 h-11 px-5 rounded-full text-sm font-semibold"
                    >
                      <span>{t.btnProjects}</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </motion.a>
                    <button
                      type="button"
                      onClick={() => setResumeOpen(true)}
                      className="inline-flex items-center gap-2 h-11 px-5 rounded-full border text-sm font-semibold transition-transform active:scale-95 cursor-pointer"
                      style={{
                        borderColor: "var(--line-strong)",
                        background: "var(--bg-surface)",
                        color: "var(--fg)",
                      }}
                    >
                      <FileText className="w-4 h-4" />
                      <span>{t.btnResume}</span>
                    </button>
                  </div>
                </div>

                <p
                  className="pt-4 border-t font-mono-code text-xs leading-relaxed max-w-[76ch]"
                  style={{ borderColor: "var(--line)", color: "var(--muted)" }}
                >
                  {t.heroProof}
                </p>
                {!reducedMotion && (
                  <p className="mt-2.5 font-mono-code text-xs" style={{ color: "var(--faint)" }}>
                    {t.heroFluidHint}
                  </p>
                )}
              </div>

              {/* Spring-Driven Studio Portrait */}
              <aside className="flex flex-col items-start gap-3 w-[200px] lg:w-[230px]">
                <motion.figure
                  ref={portraitRef}
                  style={{
                    transformPerspective: 820,
                    rotateX: reducedMotion ? 0 : rotateX,
                    rotateY: reducedMotion ? 0 : rotateY,
                    borderColor: "var(--line-strong)",
                    background: isLight
                      ? "radial-gradient(ellipse 84% 74% at 50% 30%, #faf8f2 0%, #e4e2db 100%)"
                      : "radial-gradient(ellipse 84% 74% at 50% 30%, rgba(212,175,99,0.22) 0%, #19191f 52%, #0e0e11 100%)",
                  }}
                  className="relative w-full aspect-[4/5] rounded-xl border overflow-hidden"
                >
                  <motion.div
                    style={{
                      x: reducedMotion ? 0 : imgX,
                      y: reducedMotion ? 0 : imgY,
                    }}
                    className="relative w-full h-full scale-[1.05]"
                  >
                    <Image
                      src={PROFILE.portraitPng}
                      alt={`Foto ${PROFILE.name}`}
                      fill
                      priority
                      sizes="235px"
                      className="object-cover object-[center_14%]"
                    />
                  </motion.div>
                </motion.figure>
                <div className="flex items-center gap-2 font-mono-code text-xs" style={{ color: "var(--muted)" }}>
                  <a href={PROFILE.linkedin} target="_blank" rel="noopener me" className="hover:underline">
                    LinkedIn
                  </a>
                  <span>·</span>
                  <a href={PROFILE.github} target="_blank" rel="noopener me" className="hover:underline">
                    GitHub
                  </a>
                  <span>·</span>
                  <a href={`mailto:${PROFILE.email}`} className="hover:underline">
                    Email
                  </a>
                </div>
              </aside>
            </div>
          </div>
        </section>

        {/* ============ MANIFESTO + EDITORIAL METHOD LEDGER ============ */}
        <section
          id="about"
          className="py-16 md:py-28"
          style={{
            background: isLight ? "#0c0c0e" : "#e9e6de",
            color: isLight ? "#f3f2ee" : "#0c0c0e",
          }}
        >
          <div className="site-container">
            <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] gap-10 lg:gap-16 items-start">
              <div>
                <h2
                  className="font-mono-code text-xs font-semibold uppercase tracking-wider mb-4"
                  style={{ color: isLight ? "#d4af63" : "#5a5955" }}
                >
                  {t.aboutBadge}
                </h2>
                <p className="font-display font-semibold tracking-[-0.02em] leading-[1.34] text-[clamp(22px,2.7vw,38px)] max-w-[30ch]">
                  {t.aboutText}
                </p>
              </div>
              <MethodLedger />
            </div>
          </div>
        </section>

        {/* ============ KINETIC STACK TICKER ============ */}
        <div
          aria-hidden="true"
          className="ticker-band overflow-hidden border-y py-3.5"
          style={{ background: "var(--bg-surface)", borderColor: "var(--line)" }}
        >
          <div className="ticker-track">
            {[0, 1].map((dup) => (
              <div key={dup} className="flex items-center gap-6 pr-6">
                {TICKER_ITEMS.map((item) => (
                  <React.Fragment key={`${dup}-${item}`}>
                    <span
                      className="font-mono-code text-xs font-semibold tracking-wider whitespace-nowrap"
                      style={{ color: "var(--fg-soft)" }}
                    >
                      {item}
                    </span>
                    <span className="text-[10px]" style={{ color: "var(--accent)" }}>
                      ◆
                    </span>
                  </React.Fragment>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* ============ 01 · FEATURED PROJECTS ============ */}
        <section id="projects" className="py-16 md:py-24 border-b" style={{ borderColor: "var(--line)" }}>
          <div className="site-container">
            <header className="mb-10 max-w-2xl">
              <h2 className="font-display font-semibold tracking-[-0.025em] text-[clamp(28px,3.4vw,44px)] mb-2.5">
                {t.secProjectsTitlePre}{" "}
                <em className="not-italic" style={{ color: "var(--accent)" }}>
                  {t.secProjectsTitleEm}
                </em>
              </h2>
              <p className="text-[15px]" style={{ color: "var(--muted)" }}>
                {t.secProjectsDesc}
              </p>
            </header>

            <WorkSplitStage />

            {/* Supporting 2x2 Hairline Matrix */}
            <div className="mt-14">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {supportingProjects.map((p) => (
                  <Link
                    key={p.slug}
                    href={`/work/${p.slug}`}
                    className="group p-5 rounded-xl border flex flex-col justify-between gap-4 transition-colors hover:bg-[var(--bg-surface-hover)]"
                    style={{ background: "var(--bg-surface)", borderColor: "var(--line)" }}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className="font-mono-code text-xs tabular-nums" style={{ color: "var(--muted)" }}>
                          {p.index}
                        </span>
                        <ArrowUpRight
                          className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          style={{ color: "var(--accent)" }}
                        />
                      </div>
                      <h3 className="font-display text-lg font-semibold mb-1">{p.title[lang]}</h3>
                      <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
                        {p.summary[lang]}
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {p.stack.map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-0.5 rounded-full border font-mono-code text-[11.5px]"
                          style={{ borderColor: "var(--line)", color: "var(--fg-soft)" }}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </Link>
                ))}
              </div>

              {/* Archive CTA */}
              <div
                className="mt-8 p-5 rounded-xl border flex flex-wrap items-center justify-between gap-4"
                style={{ background: "var(--bg-surface)", borderColor: "var(--line)" }}
              >
                <p className="text-sm" style={{ color: "var(--fg-soft)" }}>
                  {t.workArchivePrompt}
                </p>
                <Link
                  href="/work"
                  className="inline-flex items-center gap-2 h-10 px-4 rounded-full text-xs font-semibold transition-transform active:scale-95"
                  style={{ background: "var(--accent)", color: "var(--accent-text)" }}
                >
                  <span>{t.workArchiveBtn}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ============ 02 · PUBLICATIONS ============ */}
        <section id="publications" className="py-16 md:py-24 border-b" style={{ borderColor: "var(--line)" }}>
          <div className="site-container">
            <header className="mb-10 max-w-2xl">
              <h2 className="font-display font-semibold tracking-[-0.025em] text-[clamp(28px,3.4vw,44px)] mb-2.5">
                {t.secPubsTitlePre}{" "}
                <em className="not-italic" style={{ color: "var(--accent)" }}>
                  {t.secPubsTitleEm}
                </em>
              </h2>
              <p className="text-[15px]" style={{ color: "var(--muted)" }}>
                {t.secPubsDesc}
              </p>
            </header>

            <div className="border-t" style={{ borderColor: "var(--line)" }}>
              {PUBLICATIONS.map((pub) => (
                <article
                  key={pub.id}
                  className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] gap-6 py-8 border-b"
                  style={{ borderColor: "var(--line)" }}
                >
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono-code text-xs font-semibold tabular-nums" style={{ color: "var(--accent)" }}>
                        {pub.year}
                      </span>
                      {pub.badges.map((b, i) => (
                        <span
                          key={i}
                          className="px-2.5 py-0.5 rounded-full border font-mono-code text-[11.5px]"
                          style={{ borderColor: "var(--line-strong)", color: "var(--fg-soft)" }}
                        >
                          {b[lang]}
                        </span>
                      ))}
                    </div>
                    <h3 className="font-display text-xl sm:text-2xl font-semibold leading-snug">
                      {pub.title[lang]}
                    </h3>
                    <p className="font-mono-code text-xs" style={{ color: "var(--fg-soft)" }}>
                      {pub.eventSub[lang]}
                    </p>
                    <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
                      {pub.desc[lang]}
                    </p>
                  </div>

                  <div
                    className="lg:border-l lg:pl-6 flex flex-col justify-between gap-4"
                    style={{ borderColor: "var(--line)" }}
                  >
                    <dl className="space-y-3 text-sm">
                      <div>
                        <dt className="font-mono-code text-xs mb-0.5" style={{ color: "var(--muted)" }}>
                          {pub.roleLabel[lang]}
                        </dt>
                        <dd style={{ color: "var(--fg-soft)" }}>{pub.roleVal[lang]}</dd>
                      </div>
                      <div>
                        <dt className="font-mono-code text-xs mb-0.5" style={{ color: "var(--muted)" }}>
                          {pub.metaLabel[lang]}
                        </dt>
                        <dd style={{ color: "var(--fg-soft)" }}>{pub.metaVal[lang]}</dd>
                      </div>
                    </dl>
                    <a
                      href={pub.linkHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 self-start h-10 px-4 rounded-full text-xs font-semibold transition-transform active:scale-95"
                      style={{ background: "var(--accent)", color: "var(--accent-text)" }}
                    >
                      <span>{pub.linkLabel[lang]}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ============ 03 · EXPERIENCE & EDUCATION ============ */}
        <section id="experience" className="py-16 md:py-24 border-b" style={{ borderColor: "var(--line)" }}>
          <div className="site-container">
            <header className="mb-10 max-w-2xl">
              <h2 className="font-display font-semibold tracking-[-0.025em] text-[clamp(28px,3.4vw,44px)] mb-2.5">
                {t.secExpTitlePre}{" "}
                <em className="not-italic" style={{ color: "var(--accent)" }}>
                  {t.secExpTitleEm}
                </em>{" "}
                {t.secExpTitlePost}
              </h2>
              <p className="text-[15px]" style={{ color: "var(--muted)" }}>
                {t.secExpDesc}
              </p>
            </header>

            <ExperienceTimeline />

            {/* Education Card */}
            <div className="mt-12">
              <div className="font-mono-code text-xs uppercase tracking-wider mb-4" style={{ color: "var(--muted)" }}>
                {t.secEducation}
              </div>
              <article
                className="p-6 rounded-xl border grid grid-cols-1 md:grid-cols-[200px_minmax(0,1fr)] gap-6"
                style={{ background: "var(--bg-surface)", borderColor: "var(--line)" }}
              >
                <div className="space-y-3 md:border-r md:pr-6" style={{ borderColor: "var(--line)" }}>
                  <div className="font-mono-code text-xs" style={{ color: "var(--muted)" }}>
                    {EDUCATION.date[lang]}
                  </div>
                  <div className="flex items-baseline gap-2">
                    <span className="font-mono-code text-xs" style={{ color: "var(--muted)" }}>
                      {t.eduGpaLabel}
                    </span>
                    <strong className="font-display text-3xl font-bold tabular-nums">{EDUCATION.gpa}</strong>
                    <span className="font-mono-code text-xs" style={{ color: "var(--muted)" }}>/ 4.00</span>
                  </div>
                  <span
                    className="inline-block px-2.5 py-0.5 rounded-full font-mono-code text-xs font-semibold"
                    style={{ background: "var(--accent)", color: "var(--accent-text)" }}
                  >
                    {EDUCATION.honors}
                  </span>
                </div>

                <div className="space-y-3">
                  <div>
                    <h3 className="font-display text-xl font-semibold">{EDUCATION.degree[lang]}</h3>
                    <p className="text-sm" style={{ color: "var(--fg-soft)" }}>
                      {EDUCATION.school[lang]} · {EDUCATION.city}
                    </p>
                  </div>
                  <p className="text-sm" style={{ color: "var(--muted)" }}>
                    <strong style={{ color: "var(--fg)" }}>{t.eduThesisLabel}:</strong> {EDUCATION.thesis[lang]}
                  </p>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {EDUCATION.coursework.map((cw) => (
                      <span
                        key={cw}
                        className="px-2.5 py-0.5 rounded-full border font-mono-code text-xs"
                        style={{ borderColor: "var(--line)", color: "var(--fg-soft)" }}
                      >
                        {cw}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* ============ 04 · SKILLS LEDGER ============ */}
        <section id="skills" className="py-16 md:py-24 border-b" style={{ borderColor: "var(--line)" }}>
          <div className="site-container">
            <header className="mb-10 max-w-2xl">
              <h2 className="font-display font-semibold tracking-[-0.025em] text-[clamp(28px,3.4vw,44px)] mb-2.5">
                {t.secSkillsTitlePre}{" "}
                <em className="not-italic" style={{ color: "var(--accent)" }}>
                  {t.secSkillsTitleEm}
                </em>
              </h2>
              <p className="text-[15px]" style={{ color: "var(--muted)" }}>
                {t.secSkillsDesc}
              </p>
            </header>

            <div className="border-t" style={{ borderColor: "var(--line)" }}>
              {SKILL_GROUPS.map((grp, i) => (
                <div
                  key={i}
                  className="grid grid-cols-1 md:grid-cols-[280px_minmax(0,1fr)] gap-4 py-6 border-b"
                  style={{ borderColor: "var(--line)" }}
                >
                  <div>
                    <h3 className="font-display text-base font-semibold">{grp.title[lang]}</h3>
                    <p className="text-xs mt-1 leading-relaxed" style={{ color: "var(--muted)" }}>
                      {grp.desc[lang]}
                    </p>
                  </div>
                  <div className="space-y-3">
                    <div className="flex flex-wrap gap-2">
                      {grp.items.map((item) => (
                        <span
                          key={item}
                          className="px-3 py-1 rounded-full border font-mono-code text-xs"
                          style={{
                            borderColor: "var(--line-strong)",
                            background: "var(--bg-surface)",
                            color: "var(--fg-soft)",
                          }}
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                    {grp.languages && (
                      <div className="flex flex-wrap items-center gap-2 pt-1">
                        <span className="font-mono-code text-xs" style={{ color: "var(--muted)" }}>
                          {t.langLabel}:
                        </span>
                        {grp.languages[lang].map((l) => (
                          <span
                            key={l}
                            className="px-3 py-1 rounded-full border font-mono-code text-xs"
                            style={{ borderColor: "var(--line)", color: "var(--fg)" }}
                          >
                            {l}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ============ 05 · CERTIFICATIONS ============ */}
        <section id="certifications" className="py-16 md:py-24 border-b" style={{ borderColor: "var(--line)" }}>
          <div className="site-container">
            <header className="mb-8 max-w-2xl">
              <h2 className="font-display font-semibold tracking-[-0.025em] text-[clamp(28px,3.4vw,44px)] mb-2.5">
                {t.secCertsTitlePre}{" "}
                <em className="not-italic" style={{ color: "var(--accent)" }}>
                  {t.secCertsTitleEm}
                </em>
              </h2>
              <p className="text-[15px]" style={{ color: "var(--muted)" }}>
                {t.secCertsDesc}
              </p>
            </header>

            <CertificationsRegistry />
          </div>
        </section>

        {/* ============ 06 · CONNECT & FOOTER ============ */}
        <section id="connect" className="pt-16 md:pt-24">
          <div className="site-container">
            <div
              className="p-8 sm:p-14 rounded-2xl border text-center"
              style={{ background: "var(--bg-surface)", borderColor: "var(--line)" }}
            >
              <h2 className="font-display font-semibold tracking-[-0.03em] text-[clamp(30px,4.2vw,54px)] leading-tight mb-3">
                {t.secConnectTitlePre}
                <br />
                <em className="not-italic" style={{ color: "var(--accent)" }}>
                  {t.secConnectTitleEm}
                </em>
              </h2>
              <p className="text-[15px] max-w-xl mx-auto mb-8" style={{ color: "var(--muted)" }}>
                {t.secConnectDesc}
              </p>

              <div
                className="inline-flex flex-wrap items-center justify-center gap-2 p-1.5 pl-5 rounded-full border mb-8 max-w-full"
                style={{ background: "var(--bg-inset)", borderColor: "var(--line-strong)" }}
              >
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="font-mono-code text-sm font-semibold [overflow-wrap:anywhere]"
                  style={{ color: "var(--fg)" }}
                >
                  {PROFILE.email}
                </a>
                <button
                  type="button"
                  onClick={copyEmail}
                  className="inline-flex items-center justify-center gap-1.5 h-9 min-w-[116px] px-4 rounded-full text-xs font-semibold transition-transform active:scale-95 cursor-pointer shrink-0"
                  style={{ background: "var(--accent)", color: "var(--accent-text)" }}
                >
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.span
                      key={copied ? "copied" : "copy"}
                      initial={{ opacity: 0, scale: 0.88, filter: "blur(2px)" }}
                      animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                      exit={{ opacity: 0, scale: 0.88, filter: "blur(2px)" }}
                      transition={{ duration: 0.16, ease: [0.23, 1, 0.32, 1] }}
                      className="inline-flex items-center gap-1.5"
                    >
                      {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copied ? (lang === "en" ? "Copied" : "Disalin") : t.copyEmailBtn}</span>
                    </motion.span>
                  </AnimatePresence>
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 max-w-5xl mx-auto text-left">
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener me"
                  className="p-4 rounded-xl border transition-transform active:scale-[0.985] hover:border-[var(--line-strong)]"
                  style={{ background: "var(--bg-inset)", borderColor: "var(--line)" }}
                >
                  <div className="flex justify-between items-center text-xs font-mono-code mb-2" style={{ color: "var(--muted)" }}>
                    <span>LinkedIn</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </div>
                  <div className="text-sm font-semibold">/in/arsyadgrants</div>
                </a>

                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener me"
                  className="p-4 rounded-xl border transition-transform active:scale-[0.985] hover:border-[var(--line-strong)]"
                  style={{ background: "var(--bg-inset)", borderColor: "var(--line)" }}
                >
                  <div className="flex justify-between items-center text-xs font-mono-code mb-2" style={{ color: "var(--muted)" }}>
                    <span>GitHub</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </div>
                  <div className="text-sm font-semibold">@Syadgs</div>
                </a>

                <a
                  href={PROFILE.phoneHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 rounded-xl border transition-transform active:scale-[0.985] hover:border-[var(--line-strong)]"
                  style={{ background: "var(--bg-inset)", borderColor: "var(--line)" }}
                >
                  <div className="flex justify-between items-center text-xs font-mono-code mb-2" style={{ color: "var(--muted)" }}>
                    <span>{t.connectPhoneLabel}</span>
                    <Phone className="w-3.5 h-3.5" />
                  </div>
                  <div className="text-sm font-semibold">{PROFILE.phone}</div>
                </a>

                <div
                  className="p-4 rounded-xl border"
                  style={{ background: "var(--bg-inset)", borderColor: "var(--line)" }}
                >
                  <div className="flex justify-between items-center text-xs font-mono-code mb-2" style={{ color: "var(--muted)" }}>
                    <span>{t.connectLocLabel}</span>
                    <MapPin className="w-3.5 h-3.5" />
                  </div>
                  <div className="text-sm font-semibold">{PROFILE.location}</div>
                </div>
              </div>
            </div>
          </div>

          <footer
            className="mt-14 border-t py-6"
            style={{ background: "var(--bg-surface)", borderColor: "var(--line)" }}
          >
            <div
              className="site-container flex flex-wrap items-center justify-between gap-3 font-mono-code text-xs"
              style={{ color: "var(--muted)" }}
            >
              <span>© 2026 {PROFILE.name} · {PROFILE.location}.</span>
              <a href="#hero" className="hover:underline" style={{ color: "var(--fg-soft)" }}>
                {t.footerToTop}
              </a>
            </div>
          </footer>
        </section>
      </main>
    </>
  );
}
