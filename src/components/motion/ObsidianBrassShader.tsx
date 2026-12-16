"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";

const VERTEX_SHADER = `
attribute vec2 aPosition;
void main() {
  gl_Position = vec4(aPosition, 0.0, 1.0);
}
`;

// Carved Obsidian Relief: ultra-dark fluted basalt waves + restrained raking brass specular (< 9%)
const FRAGMENT_SHADER = `
precision highp float;
uniform vec2 uResolution;
uniform float uTime;
uniform vec2 uMouse;

float ridgeHeight(vec2 uv, float t) {
  float flutes = sin(uv.x * 22.0 + uv.y * 4.5 + t * 0.45) * 0.5;
  float strata = cos(uv.y * 13.0 - uv.x * 3.2 - t * 0.25) * 0.35;
  float contour = sin((uv.x * 7.5 + uv.y * 9.0) + sin(uv.x * 3.0 + t * 0.2)) * 0.25;
  return flutes + strata + contour;
}

void main() {
  vec2 uv = gl_FragCoord.xy / uResolution.xy;
  vec2 aspectUv = vec2(uv.x * (uResolution.x / max(uResolution.y, 1.0)), uv.y);

  // Finite difference surface normal
  float eps = 0.004;
  float h0 = ridgeHeight(aspectUv, uTime);
  float hx = ridgeHeight(aspectUv + vec2(eps, 0.0), uTime);
  float hy = ridgeHeight(aspectUv + vec2(0.0, eps), uTime);
  vec3 normal = normalize(vec3((h0 - hx) * 18.0, (h0 - hy) * 18.0, 1.0));

  // Raking studio lamp driven by pointer coordinates
  vec2 lightPos = vec2(uMouse.x * (uResolution.x / max(uResolution.y, 1.0)), 1.0 - uMouse.y);
  vec3 lightDir = normalize(vec3(lightPos - aspectUv, 0.48));
  float dist = length(lightPos - aspectUv);
  float falloff = exp(-dist * 1.45);

  float diffuse = max(dot(normal, lightDir), 0.0);
  vec3 halfVec = normalize(lightDir + vec3(0.0, 0.0, 1.0));
  float spec = pow(max(dot(normal, halfVec), 0.0), 28.0);

  vec3 obsidian = vec3(0.024, 0.024, 0.031); // #060608
  vec3 silt = vec3(0.075, 0.078, 0.094);     // #131418
  vec3 brass = vec3(0.784, 0.643, 0.392);    // #C8A464

  vec3 color = mix(obsidian, silt, diffuse * 0.55 * falloff + (h0 * 0.08 + 0.08));
  color += brass * (spec * 0.085 * falloff + diffuse * 0.022 * falloff);

  // Subtle vignette into #08080A
  float edge = smoothstep(1.25, 0.25, length(uv - vec2(0.5)));
  color = mix(vec3(0.031, 0.031, 0.039), color, edge);

  gl_FragColor = vec4(color, 1.0);
}
`;

export function ObsidianBrassShader() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const prefersReduced = useReducedMotion();
  const [webglReady, setWebglReady] = useState(true);

  useEffect(() => {
    if (prefersReduced) return;
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const gl =
      canvas.getContext("webgl2", { antialias: false, alpha: false, powerPreference: "low-power" }) ||
      canvas.getContext("webgl", { antialias: false, alpha: false });

    if (!gl) {
      setWebglReady(false);
      return;
    }

    const compile = (type: number, src: string) => {
      const shader = gl.createShader(type);
      if (!shader) return null;
      gl.shaderSource(shader, src);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        gl.deleteShader(shader);
        return null;
      }
      return shader;
    };

    const vs = compile(gl.VERTEX_SHADER, VERTEX_SHADER);
    const fs = compile(gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    if (!vs || !fs) {
      setWebglReady(false);
      return;
    }

    const program = gl.createProgram();
    if (!program) {
      setWebglReady(false);
      return;
    }
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      setWebglReady(false);
      return;
    }

    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
      gl.STATIC_DRAW
    );

    const posLoc = gl.getAttribLocation(program, "aPosition");
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    const uRes = gl.getUniformLocation(program, "uResolution");
    const uTime = gl.getUniformLocation(program, "uTime");
    const uMouse = gl.getUniformLocation(program, "uMouse");

    let targetMouseX = 0.72;
    let targetMouseY = 0.3;
    let currMouseX = 0.72;
    let currMouseY = 0.3;
    let isVisible = true;
    let rafId = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const w = Math.max(1, Math.floor(container.clientWidth * dpr));
      const h = Math.max(1, Math.floor(container.clientHeight * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        gl.viewport(0, 0, w, h);
      }
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(container);

    const io = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible && !rafId) {
          rafId = window.requestAnimationFrame(render);
        }
      },
      { threshold: 0.02 }
    );
    io.observe(container);

    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      targetMouseX = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
      targetMouseY = Math.min(1, Math.max(0, (e.clientY - rect.top) / rect.height));
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    const startTime = performance.now();
    const render = (now: number) => {
      if (!isVisible) {
        rafId = 0;
        return;
      }

      currMouseX += (targetMouseX - currMouseX) * 0.06;
      currMouseY += (targetMouseY - currMouseY) * 0.06;

      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform1f(uTime, ((now - startTime) / 1000) * 0.12);
      gl.uniform2f(uMouse, currMouseX, currMouseY);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      io.disconnect();
      ro.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, [prefersReduced]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Static basalt/brass raking light fallback (also active under reduced-motion) */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 68% 54% at 74% 28%, rgba(200, 164, 100, 0.11) 0%, rgba(17, 18, 21, 0.45) 48%, rgba(8, 8, 10, 0) 78%)",
        }}
      />

      {!prefersReduced && webglReady ? (
        <canvas
          ref={canvasRef}
          data-testid="hero-webgl-canvas"
          className="absolute inset-0 h-full w-full opacity-90"
        />
      ) : null}

      {/* Bottom edge fade into #08080A */}
      <div
        className="absolute inset-x-0 bottom-0 h-36"
        style={{
          background:
            "linear-gradient(to bottom, rgba(8, 8, 10, 0), var(--bg-obsidian))",
        }}
      />
    </div>
  );
}
