"use client";

import { useEffect, useState } from "react";
import { useBlueprint } from "@/components/providers/BlueprintProvider";

interface TelemetrySnapshot {
  fps: number;
  scrollPct: number;
  viewport: string;
  fcpMs: string;
  domInteractiveMs: string;
}

export function BlueprintOverlay() {
  const { mode, toggleMode } = useBlueprint();
  const [stats, setStats] = useState<TelemetrySnapshot>({
    fps: 60,
    scrollPct: 0,
    viewport: "1440×900",
    fcpMs: "—",
    domInteractiveMs: "—",
  });

  useEffect(() => {
    if (mode !== "blueprint") return;

    let frames = 0;
    let lastSample = performance.now();
    let currentFps = 60;
    let rafId = 0;

    const readNavTimings = () => {
      let fcp = "—";
      let domInt = "—";
      const paints = performance.getEntriesByType("paint");
      const fcpEntry = paints.find((p) => p.name === "first-contentful-paint");
      if (fcpEntry) {
        fcp = `${Math.round(fcpEntry.startTime)}ms`;
      }
      const navEntries = performance.getEntriesByType("navigation") as PerformanceNavigationTiming[];
      if (navEntries[0]) {
        domInt = `${Math.round(navEntries[0].domInteractive)}ms`;
      }
      return { fcp, domInt };
    };

    const computeScroll = () => {
      const doc = document.documentElement;
      const max = Math.max(1, doc.scrollHeight - window.innerHeight);
      return Math.round(Math.min(100, Math.max(0, (window.scrollY / max) * 100)));
    };

    const loop = (now: number) => {
      frames += 1;
      if (now - lastSample >= 450) {
        currentFps = Math.min(120, Math.round((frames * 1000) / (now - lastSample)));
        frames = 0;
        lastSample = now;
        const timings = readNavTimings();
        setStats({
          fps: currentFps,
          scrollPct: computeScroll(),
          viewport: `${window.innerWidth}×${window.innerHeight}`,
          fcpMs: timings.fcp,
          domInteractiveMs: timings.domInt,
        });
      }
      rafId = window.requestAnimationFrame(loop);
    };

    rafId = window.requestAnimationFrame(() => {
      const { fcp, domInt } = readNavTimings();
      setStats({
        fps: 60,
        scrollPct: computeScroll(),
        viewport: `${window.innerWidth}×${window.innerHeight}`,
        fcpMs: fcp,
        domInteractiveMs: domInt,
      });
      rafId = window.requestAnimationFrame(loop);
    });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [mode]);

  if (mode !== "blueprint") return null;

  return (
    <>
      {/* 12-Column Architectural Grid Guide Overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-30 flex justify-center"
      >
        <div className="w-full max-w-[1440px] h-full border-x border-[#C8A464]/20 px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-4 md:grid-cols-8 lg:grid-cols-12 gap-4 h-full">
            {Array.from({ length: 12 }).map((_, idx) => (
              <div
                key={idx}
                className={`h-full border-x border-[#C8A464]/12 bg-[#C8A464]/[0.018] ${
                  idx >= 4 ? "hidden md:block" : ""
                } ${idx >= 8 ? "md:hidden lg:block" : ""}`}
              >
                <span className="inline-block mt-20 px-1 font-mono text-[9px] text-[#C8A464]/55">
                  C{String(idx + 1).padStart(2, "0")}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Live Floating Performance & Engineering HUD */}
      <aside
        data-testid="blueprint-hud"
        aria-label="Architectural Blueprint Telemetry HUD"
        className="fixed bottom-4 right-4 z-50 w-72 border border-[#C8A464]/65 bg-[#08080A]/94 backdrop-blur-md p-4 font-mono text-[10px] text-[#F3F0E8] shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-[#232429] pb-2 mb-2.5">
          <span className="uppercase tracking-[0.18em] text-[#C8A464]">
            BLUEPRINT // X-RAY HUD
          </span>
          <button
            type="button"
            onClick={toggleMode}
            className="border border-[#232429] px-1.5 py-0.5 text-[9px] uppercase tracking-[0.14em] text-[#8E8D8A] hover:text-[#F3F0E8] hover:border-[#C8A464] cursor-pointer"
          >
            [B] EXIT
          </button>
        </div>

        <div className="grid grid-cols-2 gap-y-2 gap-x-3 tabular-nums-strict">
          <div>
            <span className="text-[#8E8D8A] block">CLIENT FPS</span>
            <span className="text-xs font-semibold text-[#6B9E78]">
              {stats.fps} FPS
            </span>
          </div>
          <div>
            <span className="text-[#8E8D8A] block">SCROLL POS</span>
            <span className="text-xs font-semibold text-[#C8A464]">
              {String(stats.scrollPct).padStart(3, "0")}%
            </span>
          </div>
          <div>
            <span className="text-[#8E8D8A] block">VIEWPORT</span>
            <span className="text-xs text-[#F3F0E8]">{stats.viewport}</span>
          </div>
          <div>
            <span className="text-[#8E8D8A] block">FCP / DOM</span>
            <span className="text-xs text-[#F3F0E8]">
              {stats.fcpMs} / {stats.domInteractiveMs}
            </span>
          </div>
        </div>
      </aside>
    </>
  );
}
