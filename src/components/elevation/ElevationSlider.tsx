"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
} from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowLeftRight, GripVertical, Play, RotateCcw } from "lucide-react";
import { ELEVATION_CASES } from "@/components/elevation/ElevationPreviews";
import { acoustics } from "@/lib/acoustics";
import { cn } from "@/lib/utils";

const MIN_POS = 5;
const MAX_POS = 95;
const DETENT_CENTER = 50;
const DETENT_THRESHOLD = 0.9;

export function ElevationSlider() {
  const [activeCaseIndex, setActiveCaseIndex] = useState(0);
  const [position, setPosition] = useState(42);
  const [isDragging, setIsDragging] = useState(false);

  // Load Race simulation state
  const [raceRunning, setRaceRunning] = useState(false);
  const [raceDone, setRaceDone] = useState(false);
  const [raceElapsedMs, setRaceElapsedMs] = useState(0);

  const stageRef = useRef<HTMLDivElement>(null);
  const wasInDetentRef = useRef(false);
  const raceRafRef = useRef(0);
  const prefersReduced = useReducedMotion();

  const activeCase = ELEVATION_CASES[activeCaseIndex];
  const showingMostlyElevated = position < 50;
  const atDetent = Math.abs(position - DETENT_CENTER) < 0.25;

  const stopRace = useCallback(() => {
    if (raceRafRef.current) {
      window.cancelAnimationFrame(raceRafRef.current);
      raceRafRef.current = 0;
    }
    setRaceRunning(false);
    setRaceDone(false);
    setRaceElapsedMs(0);
  }, []);

  const startLoadRace = useCallback(() => {
    acoustics.playClick();
    if (raceRafRef.current) {
      window.cancelAnimationFrame(raceRafRef.current);
      raceRafRef.current = 0;
    }

    if (prefersReduced) {
      setRaceRunning(false);
      setRaceDone(true);
      setRaceElapsedMs(4600);
      return;
    }

    setRaceDone(false);
    setRaceRunning(true);
    setRaceElapsedMs(0);

    const start = performance.now();
    const totalMs = 4600;

    const tick = (now: number) => {
      const elapsed = Math.min(totalMs, now - start);
      setRaceElapsedMs(elapsed);
      if (elapsed < totalMs) {
        raceRafRef.current = window.requestAnimationFrame(tick);
      } else {
        setRaceRunning(false);
        setRaceDone(true);
        raceRafRef.current = 0;
        acoustics.playConfirm();
      }
    };

    raceRafRef.current = window.requestAnimationFrame(tick);
  }, [prefersReduced]);

  useEffect(() => {
    return () => {
      if (raceRafRef.current) window.cancelAnimationFrame(raceRafRef.current);
    };
  }, []);

  const updateFromClientX = useCallback((clientX: number) => {
    const stage = stageRef.current;
    if (!stage) return;
    const rect = stage.getBoundingClientRect();
    if (rect.width <= 0) return;
    const rawPercent = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.min(MAX_POS, Math.max(MIN_POS, rawPercent));
    const rounded = Math.round(clamped * 10) / 10;

    // Micro-detent at 50% center datum
    if (Math.abs(rounded - DETENT_CENTER) <= DETENT_THRESHOLD) {
      if (!wasInDetentRef.current) {
        wasInDetentRef.current = true;
        acoustics.playDetent();
      }
      setPosition(DETENT_CENTER);
    } else {
      wasInDetentRef.current = false;
      setPosition(rounded);
    }
  }, []);

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = (e: PointerEvent<HTMLDivElement>) => {
    if (isDragging) {
      e.currentTarget.releasePointerCapture(e.pointerId);
      setIsDragging(false);
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const step = e.shiftKey ? 15 : 5;
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      setPosition((prev) => Math.max(MIN_POS, prev - step));
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      setPosition((prev) => Math.min(MAX_POS, prev + step));
    } else if (e.key === "Home") {
      e.preventDefault();
      setPosition(MIN_POS);
    } else if (e.key === "End") {
      e.preventDefault();
      setPosition(MAX_POS);
    }
  };

  const raceActiveOrDone = raceRunning || raceDone;
  const kemtridReady = raceElapsedMs >= 700;
  const legacyReady = raceElapsedMs >= 4600;
  const legacySeconds = (raceElapsedMs / 1000).toFixed(2);
  const kemtridSeconds = Math.min(0.7, raceElapsedMs / 1000).toFixed(2);

  return (
    <div className="border border-[var(--border-grid)] bg-[var(--bg-silt)]">
      {/* Top Case Swap Selector Rail */}
      <div className="grid grid-cols-1 lg:grid-cols-3 border-b border-[var(--border-grid)]">
        {ELEVATION_CASES.map((item, idx) => {
          const active = idx === activeCaseIndex;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                acoustics.playClick();
                setActiveCaseIndex(idx);
                setPosition(42);
                stopRace();
              }}
              className={cn(
                "relative text-left px-5 py-4 transition-colors border-b lg:border-b-0 lg:border-r last:border-b-0 last:border-r-0 border-[var(--border-grid)] cursor-pointer",
                active
                  ? "bg-[var(--bg-silt-elevated)]"
                  : "bg-[var(--bg-obsidian)]/60 hover:bg-[var(--bg-silt)]"
              )}
            >
              {active ? (
                <motion.span
                  layoutId="elevation-case-bar"
                  transition={
                    prefersReduced
                      ? { duration: 0 }
                      : { type: "spring", stiffness: 420, damping: 36 }
                  }
                  className="absolute inset-x-0 top-0 h-[2px] bg-[var(--accent-brass)]"
                />
              ) : null}
              <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em]">
                <span
                  className={
                    active
                      ? "text-[var(--accent-brass)]"
                      : "text-[var(--text-limestone)]"
                  }
                >
                  {`${item.code} // ${item.sector}`}
                </span>
                <span className="text-[var(--text-limestone)]">
                  {active ? "ACTIVE" : "SWAP"}
                </span>
              </div>
              <div className="mt-1.5 font-display text-base font-semibold tracking-[-0.02em] text-[var(--text-alabaster)]">
                {item.client}
              </div>
              <div className="mt-0.5 font-mono text-[11px] text-[var(--text-limestone)]">
                {item.modelApplied}
              </div>
            </button>
          );
        })}
      </div>

      {/* Live Metric Badges + Simulate Load Race Action Bar */}
      <div className="grid grid-cols-1 md:grid-cols-12 border-b border-[var(--border-grid)] bg-[var(--bg-obsidian)]">
        <div
          data-metric-side="legacy"
          data-active={!showingMostlyElevated}
          className={cn(
            "md:col-span-5 px-5 py-3.5 border-b md:border-b-0 md:border-r border-[var(--border-grid)] transition-colors duration-200 flex items-center justify-between gap-4",
            !showingMostlyElevated
              ? "bg-[var(--status-legacy)]/10"
              : "opacity-65"
          )}
        >
          <div>
            <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em]">
              <span
                className={cn(
                  "h-2 w-2",
                  !showingMostlyElevated
                    ? "bg-[var(--status-legacy)]"
                    : "bg-[var(--border-grid-strong)]"
                )}
              />
              <span className="text-[var(--text-limestone)]">
                BEFORE // {activeCase.legacyMetric.label}
              </span>
            </div>
            <div className="mt-1 text-xs text-[var(--text-limestone)]">
              {activeCase.legacyMetric.detail}
            </div>
          </div>
          <div className="font-mono text-xs sm:text-sm font-semibold text-[var(--text-alabaster)] shrink-0 tabular-nums-strict">
            {activeCase.legacyMetric.value}
          </div>
        </div>

        <div
          data-metric-side="elevated"
          data-active={showingMostlyElevated}
          className={cn(
            "md:col-span-4 px-5 py-3.5 border-b md:border-b-0 md:border-r border-[var(--border-grid)] transition-colors duration-200 flex items-center justify-between gap-4",
            showingMostlyElevated
              ? "bg-[var(--accent-brass)]/10"
              : "opacity-65"
          )}
        >
          <div>
            <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em]">
              <span
                className={cn(
                  "h-2 w-2",
                  showingMostlyElevated
                    ? "bg-[var(--accent-brass)]"
                    : "bg-[var(--border-grid-strong)]"
                )}
              />
              <span
                className={
                  showingMostlyElevated
                    ? "text-[var(--accent-brass)]"
                    : "text-[var(--text-limestone)]"
                }
              >
                AFTER // {activeCase.elevatedMetric.label}
              </span>
            </div>
            <div className="mt-1 text-xs text-[var(--text-limestone)]">
              {activeCase.elevatedMetric.detail}
            </div>
          </div>
          <div className="font-mono text-xs sm:text-sm font-semibold text-[var(--accent-brass)] shrink-0 tabular-nums-strict">
            {activeCase.elevatedMetric.value}
          </div>
        </div>

        {/* Simulate Real Load Race Control */}
        <div className="md:col-span-3 px-4 py-3 flex items-center justify-between md:justify-center gap-2 bg-[var(--bg-silt)]/70">
          <button
            type="button"
            data-testid="simulate-load-race"
            onClick={raceActiveOrDone ? stopRace : startLoadRace}
            className={cn(
              "w-full inline-flex items-center justify-center gap-2 border px-3 py-2 font-mono text-[10px] uppercase tracking-[0.14em] transition-colors cursor-pointer",
              raceActiveOrDone
                ? "border-[var(--accent-brass)] bg-[var(--accent-brass)]/15 text-[var(--accent-brass)]"
                : "border-[var(--border-grid-strong)] bg-[var(--bg-obsidian)] text-[var(--text-alabaster)] hover:border-[var(--accent-brass)] hover:text-[var(--accent-brass)]"
            )}
          >
            {raceActiveOrDone ? (
              <>
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Reset Race</span>
              </>
            ) : (
              <>
                <Play className="h-3.5 w-3.5 text-[var(--accent-brass)]" />
                <span>Simulate Real Load Race</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Live Load Race Telemetry Strip (visible during/after simulation) */}
      {raceActiveOrDone ? (
        <div
          data-testid="load-race-telemetry"
          className="grid grid-cols-1 sm:grid-cols-2 border-b border-[var(--border-grid)] bg-[#0C0D10] px-4 sm:px-5 py-2.5 gap-3 font-mono text-[10px] uppercase tracking-[0.15em] tabular-nums-strict"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="text-[var(--status-legacy)]">
              {legacyReady
                ? "LEGACY // SETTLED (CLS 0.34)"
                : raceElapsedMs > 1800
                  ? "LEGACY // LAYOUT SHIFTING..."
                  : "LEGACY // BLOCKING RENDER..."}
            </span>
            <span className="text-[var(--text-alabaster)]">
              {legacySeconds}s / 4.60s
            </span>
          </div>
          <div className="flex items-center justify-between gap-2 sm:border-l sm:border-[var(--border-grid)] sm:pl-4">
            <span
              className={
                kemtridReady
                  ? "text-[#6B9E78]"
                  : "text-[var(--accent-brass)]"
              }
            >
              {kemtridReady
                ? "KEMTRID // INTERACTIVE (CLS 0.00)"
                : "KEMTRID // HYDRATING EDGE..."}
            </span>
            <span className="text-[var(--accent-brass)] font-semibold">
              {kemtridSeconds}s {kemtridReady ? "READY" : ""}
            </span>
          </div>
        </div>
      ) : null}

      {/* Live Split Percentage Rail (zero overlap with preview headers) */}
      <div className="flex items-center justify-between gap-3 border-b border-[var(--border-grid)] bg-[var(--bg-silt)] px-4 sm:px-5 py-2 font-mono text-[10px] uppercase tracking-[0.16em]">
        <span className="inline-flex items-center gap-2 text-[var(--text-alabaster)]">
          <span className="h-1.5 w-1.5 bg-[var(--status-legacy)]" />
          {`LEGACY // ${Math.round(position)}%`}
        </span>
        <span
          className={cn(
            "hidden sm:inline transition-colors",
            atDetent
              ? "text-[var(--accent-brass)] font-semibold"
              : "text-[var(--text-limestone)]"
          )}
        >
          {atDetent ? "50% DATUM LOCK" : "LIVE SPLIT RATIO"}
        </span>
        <span className="inline-flex items-center gap-2 text-[var(--accent-brass)]">
          {`KEMTRID ELEVATED // ${Math.round(100 - position)}%`}
          <span className="h-1.5 w-1.5 bg-[var(--accent-brass)]" />
        </span>
      </div>

      {/* Interactive Split-Screen Mini-DOM Stage */}
      <div
        ref={stageRef}
        data-cursor="drag"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className="relative h-[560px] sm:h-[420px] w-full overflow-hidden touch-none select-none cursor-ew-resize"
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCase.id}
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0.4 }}
            animate={{ opacity: 1 }}
            exit={prefersReduced ? { opacity: 1 } : { opacity: 0.4 }}
            transition={{ duration: prefersReduced ? 0 : 0.22 }}
            className="relative h-full w-full"
          >
            {/* Base Layer: Kemtrid Elevated (After) */}
            <div className="absolute inset-0">
              {activeCase.renderAfter()}
              {raceActiveOrDone && !kemtridReady ? (
                <div className="absolute inset-0 bg-[#08080A]/92 flex flex-col items-center justify-center gap-2 font-mono text-xs text-[#C8A464]">
                  <span>EDGE STREAMING... {kemtridSeconds}s</span>
                  <div className="h-px w-36 bg-[#232429] overflow-hidden">
                    <div
                      className="h-full bg-[#C8A464]"
                      style={{
                        width: `${Math.min(100, (raceElapsedMs / 700) * 100)}%`,
                      }}
                    />
                  </div>
                </div>
              ) : null}
            </div>

            {/* Overlay Layer: Legacy Site (Before), clipped from right */}
            <div
              className="absolute inset-0"
              style={{
                clipPath: `inset(0 ${100 - position}% 0 0)`,
              }}
            >
              <div
                className="h-full w-full transition-transform duration-150"
                style={
                  raceRunning && !legacyReady && raceElapsedMs > 1600 && raceElapsedMs < 3200
                    ? { transform: "translateY(14px)" }
                    : undefined
                }
              >
                {activeCase.renderBefore()}
              </div>
              {raceRunning && !legacyReady ? (
                <div className="absolute inset-0 bg-[#E8EEF5]/90 flex flex-col items-center justify-center gap-2.5 p-6 font-mono text-[11px] text-slate-700">
                  <span>
                    {raceElapsedMs < 1800
                      ? "BLOCKING: Loading 14 third-party scripts..."
                      : raceElapsedMs < 3400
                        ? "REFLOW: Hero image shifting layout (CLS 0.34)..."
                        : "FINALIZING: Main thread blocked (4.60s LCP)..."}
                  </span>
                  <div className="h-1.5 w-48 bg-slate-300 overflow-hidden">
                    <div
                      className="h-full bg-[#A85751]"
                      style={{
                        width: `${Math.min(100, (raceElapsedMs / 4600) * 100)}%`,
                      }}
                    />
                  </div>
                </div>
              ) : null}
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Vertical Brass Optical Blade & Keyboard-Accessible Thumb */}
        <div
          role="slider"
          tabIndex={0}
          aria-label={`Before and After elevation comparison divider for ${activeCase.client}`}
          aria-valuemin={MIN_POS}
          aria-valuemax={MAX_POS}
          aria-valuenow={Math.round(position)}
          onKeyDown={handleKeyDown}
          style={{ left: `${position}%` }}
          className="absolute inset-y-0 -translate-x-1/2 z-20 flex flex-col items-center justify-center focus-visible:outline-none group"
        >
          {/* Specular optical brass blade */}
          <div
            className={cn(
              "h-full w-[2px] transition-all",
              atDetent
                ? "bg-[#F3E2BC] shadow-[0_0_20px_rgba(200,164,100,0.75)]"
                : "bg-gradient-to-b from-[#C8A464]/70 via-[#F3E2BC] to-[#C8A464]/70 shadow-[0_0_16px_rgba(200,164,100,0.45)]"
            )}
          />
          <div
            className={cn(
              "absolute top-1/2 -translate-y-1/2 flex items-center gap-1.5 border px-2.5 py-2 transition-transform duration-150",
              "border-[var(--accent-brass)] bg-[var(--bg-obsidian)]/95 text-[var(--accent-brass)] shadow-[0_4px_20px_rgba(0,0,0,0.65)]",
              "group-focus-visible:ring-2 group-focus-visible:ring-[var(--accent-brass)]",
              isDragging ? "scale-105" : "group-hover:scale-105"
            )}
          >
            <GripVertical className="h-3.5 w-3.5" />
            <span className="font-mono text-[9px] tracking-[0.16em] hidden sm:inline">
              &lt; DRAG &gt;
            </span>
            <ArrowLeftRight className="h-3.5 w-3.5 sm:hidden" />
          </div>
        </div>
      </div>

      {/* Bottom control hints */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-grid)] bg-[var(--bg-obsidian)] px-5 py-3 font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--text-limestone)]">
        <span>DRAG BRASS BLADE OR USE ← / → KEYS (50% CENTER DETENT)</span>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              acoustics.playClick();
              setPosition(80);
            }}
            className="border border-[var(--border-grid)] px-2.5 py-1 hover:border-[var(--border-grid-strong)] hover:text-[var(--text-alabaster)] cursor-pointer"
          >
            Show Legacy (80%)
          </button>
          <button
            type="button"
            onClick={() => {
              acoustics.playClick();
              setPosition(18);
            }}
            className="border border-[var(--border-grid)] px-2.5 py-1 hover:border-[var(--accent-brass)] hover:text-[var(--accent-brass)] cursor-pointer"
          >
            Show Elevated (82%)
          </button>
        </div>
      </div>
    </div>
  );
}
