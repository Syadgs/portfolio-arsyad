"use client";

import React, { useEffect, useRef } from "react";
import { useTheme } from "next-themes";
import { usePortfolio } from "@/components/PortfolioProvider";

export function FluidHeroCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { resolvedTheme } = useTheme();
  const { reducedMotion } = usePortfolio();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || reducedMotion) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const gl = canvas.getContext("webgl", { alpha: true, antialias: false, depth: false });
    if (!gl) return;

    const vertSrc = `
      attribute vec2 aPos;
      varying vec2 vUv;
      void main() {
        vUv = aPos * 0.5 + 0.5;
        gl_Position = vec4(aPos, 0.0, 1.0);
      }
    `;

    const fragSrc = `
      precision mediump float;
      varying vec2 vUv;
      uniform vec2 uRes;
      uniform float uTime;
      uniform vec2 uMouse;
      uniform float uLight;

      float hash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
      }
      float noise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
          mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
          f.y
        );
      }
      float fbm(vec2 p) {
        float v = 0.0;
        float a = 0.5;
        for (int i = 0; i < 4; i++) {
          v += a * noise(p);
          p = p * 2.02 + vec2(1.4, -1.1);
          a *= 0.5;
        }
        return v;
      }

      void main() {
        vec2 aspect = vec2(uRes.x / max(uRes.y, 1.0), 1.0);
        vec2 p = vUv * aspect * 2.2;
        vec2 m = uMouse * aspect * 2.2;

        float d = length(p - m);
        vec2 warp = vec2(
          fbm(p + vec2(uTime * 0.08, -uTime * 0.06)),
          fbm(p + vec2(-uTime * 0.07, uTime * 0.09) + 3.1)
        );
        float n = fbm(p + warp * 1.45 - normalize(p - m + 0.001) * exp(-d * 1.6) * 0.45);
        float ribbon = smoothstep(0.32, 0.78, n);
        float goldGlow = smoothstep(0.56, 0.86, n) * (0.45 + 0.55 * exp(-d * 1.4));

        vec3 darkBg = vec3(0.047, 0.047, 0.055);
        vec3 darkSlate = vec3(0.24, 0.23, 0.21);
        vec3 darkGold = vec3(0.82, 0.66, 0.34);

        vec3 lightBg = vec3(0.925, 0.922, 0.906);
        vec3 lightInk = vec3(0.76, 0.74, 0.70);
        vec3 lightGold = vec3(0.68, 0.54, 0.24);

        vec3 bg = mix(darkBg, lightBg, uLight);
        vec3 ink = mix(darkSlate, lightInk, uLight);
        vec3 acc = mix(darkGold, lightGold, uLight);

        vec3 col = mix(bg, ink, ribbon * 0.42);
        col = mix(col, acc, goldGlow * mix(0.26, 0.16, uLight));
        gl_FragColor = vec4(col, 1.0);
      }
    `;

    const compile = (type: number, src: string) => {
      const s = gl.createShader(type);
      if (!s) return null;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) return null;
      return s;
    };

    const vs = compile(gl.VERTEX_SHADER, vertSrc);
    const fs = compile(gl.FRAGMENT_SHADER, fragSrc);
    if (!vs || !fs) return;

    const prog = gl.createProgram();
    if (!prog) return;
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "aPos");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    const uRes = gl.getUniformLocation(prog, "uRes");
    const uTime = gl.getUniformLocation(prog, "uTime");
    const uMouse = gl.getUniformLocation(prog, "uMouse");
    const uLight = gl.getUniformLocation(prog, "uLight");

    let mx = 0.55;
    let my = 0.45;
    let tx = 0.55;
    let ty = 0.45;
    let inView = true;
    let rafId = 0;
    const start = performance.now();

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.max(1, Math.round(r.width * dpr));
      canvas.height = Math.max(1, Math.round(r.height * dpr));
      gl.viewport(0, 0, canvas.width, canvas.height);
    };
    resize();

    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      if (!r.width || !r.height) return;
      tx = (e.clientX - r.left) / r.width;
      ty = 1.0 - (e.clientY - r.top) / r.height;
    };

    const parent = canvas.parentElement;
    parent?.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("resize", resize, { passive: true });

    const io = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
      },
      { rootMargin: "100px 0px" }
    );
    io.observe(canvas);

    const tick = (now: number) => {
      if (inView && !document.hidden) {
        mx += (tx - mx) * 0.08;
        my += (ty - my) * 0.08;
        gl.uniform2f(uRes, canvas.width, canvas.height);
        gl.uniform1f(uTime, (now - start) * 0.001);
        gl.uniform2f(uMouse, mx, my);
        gl.uniform1f(uLight, resolvedTheme === "light" ? 1.0 : 0.0);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      }
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      io.disconnect();
      parent?.removeEventListener("pointermove", onMove);
      window.removeEventListener("resize", resize);
    };
  }, [reducedMotion, resolvedTheme]);

  if (reducedMotion) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 w-full h-full pointer-events-none z-0"
    />
  );
}
