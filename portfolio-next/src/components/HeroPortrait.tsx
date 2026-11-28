"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { motion, useMotionValue, useSpring, useMotionTemplate } from "motion/react";
import { useTheme } from "next-themes";
import { usePortfolio } from "@/components/PortfolioProvider";
import { PROFILE } from "@/data/portfolio";

const SPRING = { stiffness: 150, damping: 20, mass: 0.9 };

export function HeroPortrait() {
  const { lang, reducedMotion } = usePortfolio();
  const { resolvedTheme } = useTheme();
  const cardRef = useRef<HTMLDivElement | null>(null);
  const isLight = resolvedTheme === "light";

  const rawRx = useMotionValue(0);
  const rawRy = useMotionValue(0);
  const rawPx = useMotionValue(50);
  const rawPy = useMotionValue(35);
  const rawFgX = useMotionValue(0);
  const rawFgY = useMotionValue(0);
  const rawBgX = useMotionValue(0);
  const rawBgY = useMotionValue(0);

  const rotateX = useSpring(rawRx, SPRING);
  const rotateY = useSpring(rawRy, SPRING);
  const px = useSpring(rawPx, SPRING);
  const py = useSpring(rawPy, SPRING);
  const fgX = useSpring(rawFgX, SPRING);
  const fgY = useSpring(rawFgY, SPRING);
  const bgX = useSpring(rawBgX, SPRING);
  const bgY = useSpring(rawBgY, SPRING);

  const spotlightBg = useMotionTemplate`radial-gradient(240px circle at ${px}% ${py}%, ${
    isLight ? "rgba(122, 92, 28, 0.16)" : "rgba(212, 175, 99, 0.28)"
  }, transparent 72%)`;

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || !cardRef.current) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const r = cardRef.current.getBoundingClientRect();
    const nx = (e.clientX - r.left) / Math.max(r.width, 1);
    const ny = (e.clientY - r.top) / Math.max(r.height, 1);
    const cx = (nx - 0.5) * 2; // -1..1
    const cy = (ny - 0.5) * 2; // -1..1

    rawRx.set(-cy * 8);
    rawRy.set(cx * 9);
    rawPx.set(nx * 100);
    rawPy.set(ny * 100);
    rawFgX.set(cx * 10);
    rawFgY.set(cy * 7);
    rawBgX.set(-cx * 8);
    rawBgY.set(-cy * 6);
  };

  const onLeave = () => {
    rawRx.set(0);
    rawRy.set(0);
    rawPx.set(50);
    rawPy.set(35);
    rawFgX.set(0);
    rawFgY.set(0);
    rawBgX.set(0);
    rawBgY.set(0);
  };

  return (
    <div
      ref={cardRef}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className="relative w-[240px] sm:w-[270px] lg:w-[295px] pt-8 select-none"
    >
      {/* 3D Interactive Stage */}
      <motion.div
        style={{
          transformPerspective: 950,
          rotateX: reducedMotion ? 0 : rotateX,
          rotateY: reducedMotion ? 0 : rotateY,
          transformStyle: "preserve-3d",
        }}
        className="relative w-full aspect-[4/5]"
      >
        {/* LAYER 1 (BACK): Obsidian Studio Plinth + Coordinate Grid + Brass Orbital Ring */}
        <div
          className="absolute inset-0 rounded-2xl border overflow-hidden"
          style={{
            borderColor: isLight ? "rgba(17,17,19,0.22)" : "rgba(212,175,99,0.28)",
            background: isLight
              ? "linear-gradient(160deg, #f6f4ee 0%, #e4e1d8 100%)"
              : "linear-gradient(160deg, #17171c 0%, #0d0d10 60%, #09090b 100%)",
            boxShadow: isLight
              ? "0 24px 54px rgba(17,17,19,0.12)"
              : "0 28px 64px rgba(0,0,0,0.58)",
          }}
        >
          {/* Subtle architectural dot grid */}
          <div
            aria-hidden="true"
            className="absolute inset-0 opacity-35"
            style={{
              backgroundImage: isLight
                ? "radial-gradient(rgba(17,17,19,0.28) 1px, transparent 1px)"
                : "radial-gradient(rgba(212,175,99,0.32) 1px, transparent 1px)",
              backgroundSize: "18px 18px",
            }}
          />

          {/* Cursor-following studio rim spotlight */}
          <motion.div
            aria-hidden="true"
            style={{ background: spotlightBg }}
            className="absolute inset-0 pointer-events-none"
          />

          {/* Fine Orbital Brass Ring + Coordinate Hairlines */}
          <motion.svg
            aria-hidden="true"
            viewBox="0 0 260 320"
            style={{ x: reducedMotion ? 0 : bgX, y: reducedMotion ? 0 : bgY }}
            className="absolute inset-0 w-full h-full pointer-events-none"
          >
            <circle
              cx="130"
              cy="145"
              r="98"
              fill="none"
              stroke={isLight ? "rgba(122,92,28,0.28)" : "rgba(212,175,99,0.28)"}
              strokeWidth="0.9"
              strokeDasharray="3 5"
            />
            <circle
              cx="130"
              cy="145"
              r="76"
              fill="none"
              stroke={isLight ? "rgba(17,17,19,0.14)" : "rgba(255,255,255,0.12)"}
              strokeWidth="0.75"
            />
            <line
              x1="14"
              y1="145"
              x2="246"
              y2="145"
              stroke={isLight ? "rgba(17,17,19,0.08)" : "rgba(255,255,255,0.07)"}
              strokeWidth="0.75"
            />
            <line
              x1="130"
              y1="20"
              x2="130"
              y2="290"
              stroke={isLight ? "rgba(17,17,19,0.08)" : "rgba(255,255,255,0.07)"}
              strokeWidth="0.75"
            />
          </motion.svg>

          {/* Subtle corner coordinates */}
          <span
            aria-hidden="true"
            className="absolute top-3 left-3.5 font-mono-code text-[10px] tracking-widest uppercase"
            style={{ color: isLight ? "rgba(17,17,19,0.5)" : "rgba(243,242,238,0.45)" }}
          >
            6.96°S · 110.42°E
          </span>

          {/* Bottom gradient blend inside plinth */}
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-28 pointer-events-none"
            style={{
              background: isLight
                ? "linear-gradient(180deg, transparent, rgba(228,225,216,0.92))"
                : "linear-gradient(180deg, transparent, rgba(9,9,11,0.94))",
            }}
          />
        </div>

        {/* LAYER 2 (MID): Pop-Out Transparent Cutout Portrait rising cleanly above the top edge */}
        <motion.div
          style={{
            x: reducedMotion ? 0 : bgX,
            y: reducedMotion ? 0 : bgY,
            transform: "translateZ(20px)",
          }}
          className="absolute -top-9 inset-x-0 bottom-0 rounded-b-2xl overflow-hidden pointer-events-none"
        >
          <Image
            src={PROFILE.portraitPng}
            alt={`Foto ${PROFILE.name}`}
            fill
            priority
            sizes="(min-width: 1024px) 300px, 260px"
            className="object-contain object-bottom drop-shadow-[0_18px_24px_rgba(0,0,0,0.45)]"
          />
        </motion.div>

        {/* LAYER 3 (FRONT): Floating Frosted Glass Status & Credential Chips (Z-depth separation) */}
        <motion.div
          style={{
            x: reducedMotion ? 0 : fgX,
            y: reducedMotion ? 0 : fgY,
            transform: "translateZ(42px)",
          }}
          className="absolute top-3 right-3 px-2.5 py-1 rounded-full border backdrop-blur-md flex items-center gap-1.5"
          aria-hidden="true"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
          <span
            className="font-mono-code text-[10.5px] font-semibold tracking-wide"
            style={{ color: isLight ? "#111113" : "#f3f2ee" }}
          >
            {lang === "en" ? "AVAILABLE" : "SIAP KERJA"}
          </span>
        </motion.div>

        <motion.div
          style={{
            x: reducedMotion ? 0 : fgX,
            y: reducedMotion ? 0 : fgY,
            transform: "translateZ(46px)",
            background: isLight ? "rgba(245,244,240,0.86)" : "rgba(18,18,22,0.82)",
            borderColor: isLight ? "rgba(17,17,19,0.16)" : "rgba(212,175,99,0.35)",
          }}
          className="absolute -left-3 bottom-4 px-3.5 py-2 rounded-xl border backdrop-blur-md shadow-lg"
        >
          <div
            className="font-mono-code text-[10px] uppercase tracking-wider"
            style={{ color: "var(--accent)" }}
          >
            S.Kom. UNDIP · Cum Laude
          </div>
          <div
            className="font-display text-xs font-semibold mt-0.5 tabular-nums"
            style={{ color: "var(--fg)" }}
          >
            GPA 3.55 · iCoMB 2026
          </div>
        </motion.div>
      </motion.div>

      {/* Social Links Row */}
      <div
        className="flex items-center justify-between gap-2 mt-4 px-1 font-mono-code text-xs"
        style={{ color: "var(--muted)" }}
      >
        <a href={PROFILE.linkedin} target="_blank" rel="noopener me" className="hover:text-[var(--accent)] transition-colors">
          LinkedIn ↗
        </a>
        <span>·</span>
        <a href={PROFILE.github} target="_blank" rel="noopener me" className="hover:text-[var(--accent)] transition-colors">
          GitHub ↗
        </a>
        <span>·</span>
        <a href={`mailto:${PROFILE.email}`} className="hover:text-[var(--accent)] transition-colors">
          Email ↗
        </a>
      </div>
    </div>
  );
}
