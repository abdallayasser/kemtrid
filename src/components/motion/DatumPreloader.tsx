"use client";

import { useEffect, useRef, useState } from "react";
import { KemtridMark } from "@/components/brand/KemtridBrand";

const SESSION_KEY = "kemtrid_datum_calibrated";

export function DatumPreloader() {
  const [phase, setPhase] = useState<"idle" | "active" | "exiting" | "done">("idle");
  const counterRef = useRef<HTMLSpanElement>(null);
  const hLineRef = useRef<HTMLDivElement>(null);
  const vLineRef = useRef<HTMLDivElement>(null);
  const markWrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let alreadyCalibrated = false;
    try {
      alreadyCalibrated = window.sessionStorage.getItem(SESSION_KEY) === "1";
    } catch {
      alreadyCalibrated = false;
    }

    if (reduced || alreadyCalibrated) {
      return;
    }

    try {
      window.sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      // ignore storage errors
    }

    let rafId = 0;
    let timerId = 0;
    const start = performance.now();
    const calibrateMs = 720;

    const tick = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(1, elapsed / calibrateMs);
      // Cubic ease-out
      const eased = 1 - Math.pow(1 - t, 3);

      if (counterRef.current) {
        const val = Math.round(eased * 100);
        counterRef.current.textContent = String(val).padStart(3, "0");
      }
      if (hLineRef.current) {
        hLineRef.current.style.transform = `scaleX(${eased})`;
      }
      if (vLineRef.current) {
        vLineRef.current.style.transform = `scaleY(${eased})`;
      }
      if (markWrapRef.current) {
        const insetTop = Math.max(0, 100 - eased * 100);
        markWrapRef.current.style.clipPath = `inset(${insetTop}% 0% 0% 0%)`;
      }

      if (t < 1) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        setPhase("exiting");
        timerId = window.setTimeout(() => setPhase("done"), 430);
      }
    };

    rafId = window.requestAnimationFrame((now) => {
      setPhase("active");
      tick(now);
    });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      if (timerId) window.clearTimeout(timerId);
    };
  }, []);

  if (phase === "idle" || phase === "done") return null;

  return (
    <div
      data-testid="datum-preloader"
      aria-hidden="true"
      className="fixed inset-0 z-[80] bg-[#08080A] flex items-center justify-center overflow-hidden pointer-events-none"
      style={{
        transform: phase === "exiting" ? "translateY(-100%)" : "translateY(0%)",
        transition: "transform 420ms cubic-bezier(0.16, 1, 0.3, 1)",
      }}
    >
      {/* Center sweeping 1px architectural calibration hairlines */}
      <div
        ref={hLineRef}
        className="absolute inset-x-0 top-1/2 h-px bg-[#232429] origin-center"
        style={{ transform: "scaleX(0)" }}
      />
      <div
        ref={vLineRef}
        className="absolute inset-y-0 left-1/2 w-px bg-[#232429] origin-center"
        style={{ transform: "scaleY(0)" }}
      />

      {/* Center Monolith Mark + Telemetry Counter */}
      <div className="relative z-10 flex flex-col items-center gap-5 bg-[#08080A] px-8 py-6 border border-[#232429]">
        <div
          ref={markWrapRef}
          style={{ clipPath: "inset(100% 0% 0% 0%)" }}
        >
          <KemtridMark className="h-10 w-auto" />
        </div>

        <div className="flex items-center gap-4 font-mono text-[11px] uppercase tracking-[0.22em]">
          <span className="text-[#8E8D8A]">DATUM // CALIBRATION</span>
          <span
            ref={counterRef}
            className="text-[#C8A464] font-semibold tabular-nums-strict"
          >
            000
          </span>
        </div>
      </div>
    </div>
  );
}
