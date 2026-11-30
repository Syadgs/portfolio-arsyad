"use client";

import { useEffect, useRef } from "react";

interface FluidEngine {
  resize: () => void;
  splat: (
    x: number,
    y: number,
    dx: number,
    dy: number,
    primaryAmt: number,
    accentAmt: number,
    radius?: number
  ) => void;
  step: (dt: number) => void;
  render: () => void;
  seed: () => void;
}

export function FluidHeroCanvas({ heroId = "hero" }: { heroId?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const hero = document.getElementById(heroId);
    const canvas = canvasRef.current;
    if (!hero || !canvas) return;

    const isMotionDisabled = () =>
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      document.documentElement.classList.contains("reduce-motion");

    const isLightTheme = () =>
      document.documentElement.getAttribute("data-theme") === "light";

    function createWebGLFluid(): FluidEngine | null {
      if (!canvas || !hero) return null;
      const params: WebGLContextAttributes = {
        alpha: true,
        depth: false,
        stencil: false,
        antialias: false,
        preserveDrawingBuffer: false,
      };
      const gl2 = canvas.getContext("webgl2", params);
      const isWebGL2 = Boolean(gl2);
      const gl: WebGLRenderingContext | WebGL2RenderingContext | null =
        gl2 ||
        canvas.getContext("webgl", params) ||
        (canvas.getContext("experimental-webgl", params) as WebGLRenderingContext | null);
      if (!gl) return null;

      let halfFloatTexType: number;
      let rgbaFormat: { internalFormat: number; format: number };
      let rgFormat: { internalFormat: number; format: number };
      let rFormat: { internalFormat: number; format: number };
      let linearSupport: boolean;

      if (isWebGL2 && gl2) {
        gl2.getExtension("EXT_color_buffer_float");
        linearSupport = Boolean(gl2.getExtension("OES_texture_float_linear"));
        halfFloatTexType = gl2.HALF_FLOAT;
        rgbaFormat = { internalFormat: gl2.RGBA16F, format: gl2.RGBA };
        rgFormat = { internalFormat: gl2.RG16F, format: gl2.RG };
        rFormat = { internalFormat: gl2.R16F, format: gl2.RED };
      } else {
        const halfFloat = gl.getExtension("OES_texture_half_float");
        linearSupport = Boolean(gl.getExtension("OES_texture_half_float_linear"));
        if (!halfFloat) return null;
        halfFloatTexType = halfFloat.HALF_FLOAT_OES;
        rgbaFormat = { internalFormat: gl.RGBA, format: gl.RGBA };
        rgFormat = { internalFormat: gl.RGBA, format: gl.RGBA };
        rFormat = { internalFormat: gl.RGBA, format: gl.RGBA };
      }

      const filtering = linearSupport ? gl.LINEAR : gl.NEAREST;

      function compileShader(type: number, source: string) {
        if (!gl) return null;
        const s = gl.createShader(type);
        if (!s) return null;
        gl.shaderSource(s, source);
        gl.compileShader(s);
        if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
          gl.deleteShader(s);
          return null;
        }
        return s;
      }

      const baseVert = compileShader(
        gl.VERTEX_SHADER,
        `
        precision highp float;
        attribute vec2 aPosition;
        varying vec2 vUv;
        varying vec2 vL;
        varying vec2 vR;
        varying vec2 vT;
        varying vec2 vB;
        uniform vec2 texelSize;
        void main () {
          vUv = aPosition * 0.5 + 0.5;
          vL = vUv - vec2(texelSize.x, 0.0);
          vR = vUv + vec2(texelSize.x, 0.0);
          vT = vUv + vec2(0.0, texelSize.y);
          vB = vUv - vec2(0.0, texelSize.y);
          gl_Position = vec4(aPosition, 0.0, 1.0);
        }
      `
      );
      if (!baseVert) return null;

      function createProgram(fragSrc: string) {
        if (!gl || !baseVert) return null;
        const frag = compileShader(gl.FRAGMENT_SHADER, fragSrc);
        if (!frag) return null;
        const prog = gl.createProgram();
        if (!prog) return null;
        gl.attachShader(prog, baseVert);
        gl.attachShader(prog, frag);
        gl.linkProgram(prog);
        if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
          gl.deleteProgram(prog);
          return null;
        }
        const uniforms: Record<string, WebGLUniformLocation | null> = {};
        const count = gl.getProgramParameter(prog, gl.ACTIVE_UNIFORMS);
        for (let i = 0; i < count; i++) {
          const info = gl.getActiveUniform(prog, i);
          if (info) uniforms[info.name] = gl.getUniformLocation(prog, info.name);
        }
        return { program: prog, uniforms };
      }

      const splatProg = createProgram(`
        precision highp float;
        precision highp sampler2D;
        varying vec2 vUv;
        uniform sampler2D uTarget;
        uniform float aspectRatio;
        uniform vec3 color;
        uniform vec2 point;
        uniform float radius;
        void main () {
          vec2 p = vUv - point;
          p.x *= aspectRatio;
          vec3 splat = exp(-dot(p, p) / radius) * color;
          vec3 base = texture2D(uTarget, vUv).xyz;
          gl_FragColor = vec4(base + splat, 1.0);
        }
      `);

      const advectionProg = createProgram(`
        precision highp float;
        precision highp sampler2D;
        varying vec2 vUv;
        uniform sampler2D uVelocity;
        uniform sampler2D uSource;
        uniform vec2 texelSize;
        uniform float dt;
        uniform float dissipation;
        void main () {
          vec2 coord = vUv - dt * texture2D(uVelocity, vUv).xy * texelSize;
          vec4 result = texture2D(uSource, coord);
          float decay = 1.0 + dissipation * dt;
          gl_FragColor = result / decay;
        }
      `);

      const divergenceProg = createProgram(`
        precision mediump float;
        precision mediump sampler2D;
        varying highp vec2 vUv;
        varying highp vec2 vL;
        varying highp vec2 vR;
        varying highp vec2 vT;
        varying highp vec2 vB;
        uniform sampler2D uVelocity;
        void main () {
          float L = texture2D(uVelocity, vL).x;
          float R = texture2D(uVelocity, vR).x;
          float T = texture2D(uVelocity, vT).y;
          float B = texture2D(uVelocity, vB).y;
          vec2 C = texture2D(uVelocity, vUv).xy;
          if (vL.x < 0.0) L = -C.x;
          if (vR.x > 1.0) R = -C.x;
          if (vT.y > 1.0) T = -C.y;
          if (vB.y < 0.0) B = -C.y;
          float div = 0.5 * (R - L + T - B);
          gl_FragColor = vec4(div, 0.0, 0.0, 1.0);
        }
      `);

      const curlProg = createProgram(`
        precision mediump float;
        precision mediump sampler2D;
        varying highp vec2 vUv;
        varying highp vec2 vL;
        varying highp vec2 vR;
        varying highp vec2 vT;
        varying highp vec2 vB;
        uniform sampler2D uVelocity;
        void main () {
          float L = texture2D(uVelocity, vL).y;
          float R = texture2D(uVelocity, vR).y;
          float T = texture2D(uVelocity, vT).x;
          float B = texture2D(uVelocity, vB).x;
          float vorticity = R - L - T + B;
          gl_FragColor = vec4(0.5 * vorticity, 0.0, 0.0, 1.0);
        }
      `);

      const vorticityProg = createProgram(`
        precision highp float;
        precision highp sampler2D;
        varying vec2 vUv;
        varying vec2 vL;
        varying vec2 vR;
        varying vec2 vT;
        varying vec2 vB;
        uniform sampler2D uVelocity;
        uniform sampler2D uCurl;
        uniform float curl;
        uniform float dt;
        void main () {
          float L = texture2D(uCurl, vL).x;
          float R = texture2D(uCurl, vR).x;
          float T = texture2D(uCurl, vT).x;
          float B = texture2D(uCurl, vB).x;
          float C = texture2D(uCurl, vUv).x;
          vec2 force = 0.5 * vec2(abs(T) - abs(B), abs(R) - abs(L));
          force /= length(force) + 0.0001;
          force *= curl * C;
          force.y *= -1.0;
          vec2 velocity = texture2D(uVelocity, vUv).xy + force * dt;
          velocity = clamp(velocity, vec2(-1000.0), vec2(1000.0));
          gl_FragColor = vec4(velocity, 0.0, 1.0);
        }
      `);

      const pressureProg = createProgram(`
        precision mediump float;
        precision mediump sampler2D;
        varying highp vec2 vUv;
        varying highp vec2 vL;
        varying highp vec2 vR;
        varying highp vec2 vT;
        varying highp vec2 vB;
        uniform sampler2D uPressure;
        uniform sampler2D uDivergence;
        void main () {
          float L = texture2D(uPressure, vL).x;
          float R = texture2D(uPressure, vR).x;
          float T = texture2D(uPressure, vT).x;
          float B = texture2D(uPressure, vB).x;
          float divergence = texture2D(uDivergence, vUv).x;
          float pressure = (L + R + B + T - divergence) * 0.25;
          gl_FragColor = vec4(pressure, 0.0, 0.0, 1.0);
        }
      `);

      const gradSubProg = createProgram(`
        precision mediump float;
        precision mediump sampler2D;
        varying highp vec2 vUv;
        varying highp vec2 vL;
        varying highp vec2 vR;
        varying highp vec2 vT;
        varying highp vec2 vB;
        uniform sampler2D uPressure;
        uniform sampler2D uVelocity;
        void main () {
          float L = texture2D(uPressure, vL).x;
          float R = texture2D(uPressure, vR).x;
          float T = texture2D(uPressure, vT).x;
          float B = texture2D(uPressure, vB).x;
          vec2 velocity = texture2D(uVelocity, vUv).xy - vec2(R - L, T - B);
          gl_FragColor = vec4(velocity, 0.0, 1.0);
        }
      `);

      const clearProg = createProgram(`
        precision mediump float;
        precision mediump sampler2D;
        varying highp vec2 vUv;
        uniform sampler2D uTexture;
        uniform float value;
        void main () {
          gl_FragColor = value * texture2D(uTexture, vUv);
        }
      `);

      const displayProg = createProgram(`
        precision highp float;
        precision highp sampler2D;
        varying vec2 vUv;
        uniform sampler2D uTexture;
        uniform vec3 uInkPrimary;
        uniform vec3 uInkAccent;
        uniform float uStrength;
        void main () {
          vec3 d = texture2D(uTexture, vUv).rgb;
          float mainDensity = clamp(d.r, 0.0, 1.8);
          float accentDensity = clamp(d.g, 0.0, 1.5);
          float raw = (mainDensity * 0.92 + accentDensity * 0.70) * uStrength;
          float alpha = clamp(smoothstep(0.015, 0.90, raw) * 0.88, 0.0, 0.84);
          float mixRatio = clamp(accentDensity / (mainDensity + accentDensity + 0.001), 0.0, 0.78);
          vec3 col = mix(uInkPrimary, uInkAccent, mixRatio);
          col = mix(col, uInkPrimary * 0.78, clamp(mainDensity * 0.35, 0.0, 0.42));
          gl_FragColor = vec4(col * alpha, alpha);
        }
      `);

      if (
        !splatProg ||
        !advectionProg ||
        !divergenceProg ||
        !curlProg ||
        !vorticityProg ||
        !pressureProg ||
        !gradSubProg ||
        !clearProg ||
        !displayProg
      ) {
        return null;
      }

      const vbo = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, vbo);
      gl.bufferData(
        gl.ARRAY_BUFFER,
        new Float32Array([-1, -1, -1, 1, 1, 1, 1, -1]),
        gl.STATIC_DRAW
      );
      const ibo = gl.createBuffer();
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ibo);
      gl.bufferData(
        gl.ELEMENT_ARRAY_BUFFER,
        new Uint16Array([0, 1, 2, 0, 2, 3]),
        gl.STATIC_DRAW
      );
      gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
      gl.enableVertexAttribArray(0);

      interface FBO {
        texture: WebGLTexture;
        fbo: WebGLFramebuffer;
        width: number;
        height: number;
        texelSizeX: number;
        texelSizeY: number;
        attach: (id: number) => number;
      }

      function createFBO(
        w: number,
        h: number,
        fmt: { internalFormat: number; format: number },
        filter: number
      ): FBO | null {
        if (!gl) return null;
        gl.activeTexture(gl.TEXTURE0);
        const tex = gl.createTexture();
        if (!tex) return null;
        gl.bindTexture(gl.TEXTURE_2D, tex);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, filter);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, filter);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        gl.texImage2D(
          gl.TEXTURE_2D,
          0,
          fmt.internalFormat,
          w,
          h,
          0,
          fmt.format,
          halfFloatTexType,
          null
        );

        const fbo = gl.createFramebuffer();
        if (!fbo) return null;
        gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
        gl.framebufferTexture2D(
          gl.FRAMEBUFFER,
          gl.COLOR_ATTACHMENT0,
          gl.TEXTURE_2D,
          tex,
          0
        );
        if (gl.checkFramebufferStatus(gl.FRAMEBUFFER) !== gl.FRAMEBUFFER_COMPLETE) {
          return null;
        }

        gl.viewport(0, 0, w, h);
        gl.clearColor(0, 0, 0, 0);
        gl.clear(gl.COLOR_BUFFER_BIT);

        return {
          texture: tex,
          fbo,
          width: w,
          height: h,
          texelSizeX: 1 / w,
          texelSizeY: 1 / h,
          attach(id: number) {
            gl.activeTexture(gl.TEXTURE0 + id);
            gl.bindTexture(gl.TEXTURE_2D, tex);
            return id;
          },
        };
      }

      function createDoubleFBO(
        w: number,
        h: number,
        fmt: { internalFormat: number; format: number },
        filter: number
      ) {
        const f1 = createFBO(w, h, fmt, filter);
        const f2 = createFBO(w, h, fmt, filter);
        if (!f1 || !f2) return null;
        return {
          width: w,
          height: h,
          texelSizeX: f1.texelSizeX,
          texelSizeY: f1.texelSizeY,
          read: f1,
          write: f2,
          swap() {
            const tmp = this.read;
            this.read = this.write;
            this.write = tmp;
          },
        };
      }

      const initSize = () => {
        const rect = hero.getBoundingClientRect();
        const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
        canvas.width = Math.max(Math.round(rect.width * dpr), 2);
        canvas.height = Math.max(Math.round(rect.height * dpr), 2);
      };
      initSize();

      const getRes = (res: number) => {
        const aspect = Math.max(canvas.width, 1) / Math.max(canvas.height, 1);
        if (aspect >= 1) return { w: Math.round(res * aspect), h: res };
        return { w: res, h: Math.round(res / aspect) };
      };

      const simSize = getRes(128);
      const dyeSize = getRes(512);
      const velocity = createDoubleFBO(simSize.w, simSize.h, rgFormat, filtering);
      const dye = createDoubleFBO(dyeSize.w, dyeSize.h, rgbaFormat, filtering);
      const divergence = createFBO(simSize.w, simSize.h, rFormat, gl.NEAREST);
      const curl = createFBO(simSize.w, simSize.h, rFormat, gl.NEAREST);
      const pressure = createDoubleFBO(simSize.w, simSize.h, rFormat, gl.NEAREST);

      if (!velocity || !dye || !divergence || !curl || !pressure) return null;

      function blit(target: FBO | null) {
        if (!gl) return;
        if (!target) {
          gl.viewport(0, 0, gl.drawingBufferWidth, gl.drawingBufferHeight);
          gl.bindFramebuffer(gl.FRAMEBUFFER, null);
        } else {
          gl.viewport(0, 0, target.width, target.height);
          gl.bindFramebuffer(gl.FRAMEBUFFER, target.fbo);
        }
        gl.drawElements(gl.TRIANGLES, 6, gl.UNSIGNED_SHORT, 0);
      }

      function splat(
        x: number,
        y: number,
        dx: number,
        dy: number,
        primaryAmt: number,
        accentAmt: number,
        radius = 0.0024
      ) {
        if (!gl || !canvas || !splatProg || !velocity || !dye) return;
        const aspect = canvas.width / Math.max(canvas.height, 1);
        gl.useProgram(splatProg.program);
        gl.uniform1i(splatProg.uniforms.uTarget, velocity.read.attach(0));
        gl.uniform1f(splatProg.uniforms.aspectRatio, aspect);
        gl.uniform2f(splatProg.uniforms.point, x, y);
        gl.uniform3f(splatProg.uniforms.color, dx, dy, 0.0);
        gl.uniform1f(splatProg.uniforms.radius, radius);
        blit(velocity.write);
        velocity.swap();

        gl.uniform1i(splatProg.uniforms.uTarget, dye.read.attach(0));
        gl.uniform3f(splatProg.uniforms.color, primaryAmt, accentAmt, 0.0);
        gl.uniform1f(splatProg.uniforms.radius, radius * 1.45);
        blit(dye.write);
        dye.swap();
      }

      function step(dt: number) {
        if (
          !gl ||
          !curlProg ||
          !vorticityProg ||
          !divergenceProg ||
          !clearProg ||
          !pressureProg ||
          !gradSubProg ||
          !advectionProg ||
          !velocity ||
          !dye ||
          !divergence ||
          !curl ||
          !pressure
        ) {
          return;
        }
        gl.disable(gl.BLEND);

        gl.useProgram(curlProg.program);
        gl.uniform2f(curlProg.uniforms.texelSize, velocity.texelSizeX, velocity.texelSizeY);
        gl.uniform1i(curlProg.uniforms.uVelocity, velocity.read.attach(0));
        blit(curl);

        gl.useProgram(vorticityProg.program);
        gl.uniform2f(vorticityProg.uniforms.texelSize, velocity.texelSizeX, velocity.texelSizeY);
        gl.uniform1i(vorticityProg.uniforms.uVelocity, velocity.read.attach(0));
        gl.uniform1i(vorticityProg.uniforms.uCurl, curl.attach(1));
        gl.uniform1f(vorticityProg.uniforms.curl, 30.0);
        gl.uniform1f(vorticityProg.uniforms.dt, dt);
        blit(velocity.write);
        velocity.swap();

        gl.useProgram(divergenceProg.program);
        gl.uniform2f(divergenceProg.uniforms.texelSize, velocity.texelSizeX, velocity.texelSizeY);
        gl.uniform1i(divergenceProg.uniforms.uVelocity, velocity.read.attach(0));
        blit(divergence);

        gl.useProgram(clearProg.program);
        gl.uniform1i(clearProg.uniforms.uTexture, pressure.read.attach(0));
        gl.uniform1f(clearProg.uniforms.value, 0.8);
        blit(pressure.write);
        pressure.swap();

        gl.useProgram(pressureProg.program);
        gl.uniform2f(pressureProg.uniforms.texelSize, velocity.texelSizeX, velocity.texelSizeY);
        gl.uniform1i(pressureProg.uniforms.uDivergence, divergence.attach(0));
        for (let i = 0; i < 16; i++) {
          gl.uniform1i(pressureProg.uniforms.uPressure, pressure.read.attach(1));
          blit(pressure.write);
          pressure.swap();
        }

        gl.useProgram(gradSubProg.program);
        gl.uniform2f(gradSubProg.uniforms.texelSize, velocity.texelSizeX, velocity.texelSizeY);
        gl.uniform1i(gradSubProg.uniforms.uPressure, pressure.read.attach(0));
        gl.uniform1i(gradSubProg.uniforms.uVelocity, velocity.read.attach(1));
        blit(velocity.write);
        velocity.swap();

        gl.useProgram(advectionProg.program);
        gl.uniform2f(advectionProg.uniforms.texelSize, velocity.texelSizeX, velocity.texelSizeY);
        gl.uniform1i(advectionProg.uniforms.uVelocity, velocity.read.attach(0));
        gl.uniform1i(advectionProg.uniforms.uSource, velocity.read.attach(0));
        gl.uniform1f(advectionProg.uniforms.dt, dt);
        gl.uniform1f(advectionProg.uniforms.dissipation, 0.24);
        blit(velocity.write);
        velocity.swap();

        gl.uniform2f(advectionProg.uniforms.texelSize, dye.texelSizeX, dye.texelSizeY);
        gl.uniform1i(advectionProg.uniforms.uVelocity, velocity.read.attach(0));
        gl.uniform1i(advectionProg.uniforms.uSource, dye.read.attach(1));
        gl.uniform1f(advectionProg.uniforms.dissipation, 0.13);
        blit(dye.write);
        dye.swap();
      }

      function render() {
        if (!gl || !displayProg || !dye) return;
        gl.enable(gl.BLEND);
        gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
        gl.viewport(0, 0, gl.drawingBufferWidth, gl.drawingBufferHeight);
        gl.bindFramebuffer(gl.FRAMEBUFFER, null);
        gl.clearColor(0, 0, 0, 0);
        gl.clear(gl.COLOR_BUFFER_BIT);

        const light = isLightTheme();
        gl.useProgram(displayProg.program);
        gl.uniform1i(displayProg.uniforms.uTexture, dye.read.attach(0));
        if (light) {
          gl.uniform3f(displayProg.uniforms.uInkPrimary, 0.06, 0.06, 0.07);
          gl.uniform3f(displayProg.uniforms.uInkAccent, 0.66, 0.48, 0.16);
          gl.uniform1f(displayProg.uniforms.uStrength, 0.78);
        } else {
          gl.uniform3f(displayProg.uniforms.uInkPrimary, 0.38, 0.36, 0.32);
          gl.uniform3f(displayProg.uniforms.uInkAccent, 0.8, 0.62, 0.26);
          gl.uniform1f(displayProg.uniforms.uStrength, 0.64);
        }
        blit(null);
      }

      function seed() {
        const strokes = [
          { x: 0.26, y: 0.56, dx: 520, dy: 160, p: 1.05, a: 0.45, r: 0.0058 },
          { x: 0.48, y: 0.44, dx: -440, dy: 260, p: 0.95, a: 0.65, r: 0.0052 },
          { x: 0.64, y: 0.6, dx: 390, dy: -290, p: 0.92, a: 0.52, r: 0.005 },
          { x: 0.38, y: 0.36, dx: 340, dy: 240, p: 0.85, a: 0.42, r: 0.0046 },
        ];
        strokes.forEach((s) => splat(s.x, s.y, s.dx, s.dy, s.p, s.a, s.r));
        for (let i = 0; i < 16; i++) step(0.016);
        render();
      }

      return { resize: initSize, splat, step, render, seed };
    }

    function createCanvas2DFluid(): FluidEngine | null {
      if (!canvas || !hero) return null;
      const ctx = canvas.getContext("2d");
      if (!ctx) return null;

      let w = 1;
      let h = 1;
      const blobs: Array<{
        x: number;
        y: number;
        vx: number;
        vy: number;
        r: number;
        alpha: number;
        isAccent: boolean;
      }> = [];

      const resize = () => {
        const rect = hero.getBoundingClientRect();
        const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
        w = Math.max(rect.width, 1);
        h = Math.max(rect.height, 1);
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      };

      const splat = (
        nx: number,
        ny: number,
        dx: number,
        dy: number,
        primaryAmt: number,
        accentAmt: number
      ) => {
        blobs.push({
          x: nx * w,
          y: (1 - ny) * h,
          vx: dx * 0.004,
          vy: -dy * 0.004,
          r: Math.min(w, h) * (0.14 + Math.random() * 0.12),
          alpha: Math.min(0.42, (primaryAmt + accentAmt) * 0.35),
          isAccent: accentAmt > primaryAmt * 0.35,
        });
        if (blobs.length > 36) blobs.shift();
      };

      const step = () => {
        for (let i = blobs.length - 1; i >= 0; i--) {
          const b = blobs[i];
          b.x += b.vx;
          b.y += b.vy;
          b.vx *= 0.96;
          b.vy *= 0.96;
          b.r += 0.35;
          b.alpha *= 0.992;
          if (b.alpha < 0.015) blobs.splice(i, 1);
        }
      };

      const render = () => {
        ctx.clearRect(0, 0, w, h);
        const light = isLightTheme();
        blobs.forEach((b) => {
          const grad = ctx.createRadialGradient(b.x, b.y, b.r * 0.08, b.x, b.y, b.r);
          const rgb = light
            ? b.isAccent
              ? "168, 126, 46"
              : "17, 17, 19"
            : b.isAccent
              ? "204, 158, 66"
              : "120, 116, 108";
          grad.addColorStop(0, `rgba(${rgb}, ${b.alpha.toFixed(3)})`);
          grad.addColorStop(1, `rgba(${rgb}, 0)`);
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
          ctx.fill();
        });
      };

      const seed = () => {
        resize();
        splat(0.35, 0.56, 360, 140, 0.7, 0.15);
        splat(0.58, 0.44, -280, 180, 0.65, 0.25);
        splat(0.68, 0.62, 240, -180, 0.6, 0.15);
        render();
      };

      resize();
      return { resize, splat, step, render, seed };
    }

    const engine = createWebGLFluid() || createCanvas2DFluid();
    if (!engine) return;

    let visible = true;
    let rafId: number | null = null;
    let lastTime = performance.now();
    let ambientTimer = 0;
    let lastPointer: { x: number; y: number } | null = null;

    engine.seed();

    const frame = (now: number) => {
      if (!visible || isMotionDisabled()) {
        rafId = null;
        return;
      }
      const dt = Math.min((now - lastTime) / 1000, 0.033);
      lastTime = now;
      ambientTimer += dt;

      if (ambientTimer > 3.4) {
        ambientTimer = 0;
        const angle = (now * 0.00055) % (Math.PI * 2);
        const ax = 0.24 + Math.random() * 0.52;
        const ay = 0.3 + Math.random() * 0.42;
        engine.splat(
          ax,
          ay,
          Math.cos(angle) * 340,
          Math.sin(angle) * 260,
          0.58,
          Math.random() > 0.45 ? 0.36 : 0.16,
          0.0048
        );
      }

      engine.step(dt);
      engine.render();
      rafId = requestAnimationFrame(frame);
    };

    const syncLoop = () => {
      if (visible && !isMotionDisabled()) {
        lastTime = performance.now();
        if (!rafId) rafId = requestAnimationFrame(frame);
      } else if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (isMotionDisabled() || !visible) return;
      const rect = hero.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / Math.max(rect.width, 1);
      const ny = 1.0 - (e.clientY - rect.top) / Math.max(rect.height, 1);
      if (lastPointer) {
        const dx = (nx - lastPointer.x) * 7600;
        const dy = (ny - lastPointer.y) * 7600;
        if (Math.hypot(dx, dy) > 10) {
          engine.splat(nx, ny, dx, dy, 0.68, 0.34, 0.0036);
        }
      }
      lastPointer = { x: nx, y: ny };
    };

    const onPointerDown = (e: PointerEvent) => {
      if ((e.target as HTMLElement)?.closest?.("a, button")) return;
      const rect = hero.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / Math.max(rect.width, 1);
      const ny = 1.0 - (e.clientY - rect.top) / Math.max(rect.height, 1);
      const angle = Math.random() * Math.PI * 2;
      engine.splat(
        nx,
        ny,
        Math.cos(angle) * 620,
        Math.sin(angle) * 620,
        0.98,
        0.56,
        0.0056
      );
      if (isMotionDisabled()) {
        engine.step(0.016);
        engine.render();
      }
    };

    const onPointerLeave = () => {
      lastPointer = null;
    };

    const onWordSplat = (e: Event) => {
      const detail = (e as CustomEvent<{ x: number; y: number }>).detail;
      if (isMotionDisabled() || !visible || !detail) return;
      const rect = hero.getBoundingClientRect();
      const nx = (detail.x - rect.left) / Math.max(rect.width, 1);
      const ny = 1.0 - (detail.y - rect.top) / Math.max(rect.height, 1);
      const angle = Math.random() * Math.PI * 2;
      engine.splat(
        nx,
        ny,
        Math.cos(angle) * 280,
        Math.sin(angle) * 220,
        0.52,
        0.42,
        0.0042
      );
    };

    const onResize = () => {
      engine.resize();
      engine.render();
    };

    const io = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? true;
        syncLoop();
      },
      { threshold: 0.02 }
    );
    io.observe(hero);

    const onVisChange = () => {
      visible = !document.hidden;
      syncLoop();
    };

    hero.addEventListener("pointermove", onPointerMove, { passive: true });
    hero.addEventListener("pointerdown", onPointerDown, { passive: true });
    hero.addEventListener("pointerleave", onPointerLeave);
    document.addEventListener("hero-word-splat", onWordSplat);
    document.addEventListener("motionchange", syncLoop);
    document.addEventListener("visibilitychange", onVisChange);
    window.addEventListener("resize", onResize, { passive: true });

    syncLoop();

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      io.disconnect();
      hero.removeEventListener("pointermove", onPointerMove);
      hero.removeEventListener("pointerdown", onPointerDown);
      hero.removeEventListener("pointerleave", onPointerLeave);
      document.removeEventListener("hero-word-splat", onWordSplat);
      document.removeEventListener("motionchange", syncLoop);
      document.removeEventListener("visibilitychange", onVisChange);
      window.removeEventListener("resize", onResize);
    };
  }, [heroId]);

  return (
    <canvas
      ref={canvasRef}
      id="heroFluidCanvas"
      className="hero__fluid"
      aria-hidden="true"
    />
  );
}
