"use client";

import { useEffect, useRef } from "react";

const CURSOR_LABELS: Record<string, string> = {
  drag: "DRAG",
  inspect: "INSPECT",
  configure: "CONFIGURE",
  action: "ACTION",
};

export function PrecisionCursor() {
  const reticleRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced) return;

    const el = reticleRef.current;
    const labelEl = labelRef.current;
    if (!el || !labelEl) return;

    let targetX = -100;
    let targetY = -100;
    let currX = -100;
    let currY = -100;
    let visible = false;
    let rafId = 0;

    const tick = () => {
      currX += (targetX - currX) * 0.22;
      currY += (targetY - currY) * 0.22;
      el.style.transform = `translate3d(${currX}px, ${currY}px, 0)`;

      if (Math.abs(targetX - currX) > 0.1 || Math.abs(targetY - currY) > 0.1) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    };

    const onMove = (e: PointerEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      if (!visible) {
        visible = true;
        currX = targetX;
        currY = targetY;
        el.style.opacity = "1";
      }

      const target = e.target as HTMLElement | null;
      const isNativeInput = Boolean(
        target?.closest("input, textarea, select, [contenteditable]")
      );

      if (isNativeInput) {
        el.dataset.state = "hidden";
      } else {
        const cursorHost = target?.closest<HTMLElement>("[data-cursor]");
        const mode = cursorHost?.dataset.cursor;
        if (mode && CURSOR_LABELS[mode]) {
          el.dataset.state = "badge";
          if (labelEl.textContent !== CURSOR_LABELS[mode]) {
            labelEl.textContent = CURSOR_LABELS[mode];
          }
        } else {
          el.dataset.state = "idle";
          if (labelEl.textContent !== "") {
            labelEl.textContent = "";
          }
        }
      }

      if (!rafId) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const onLeave = () => {
      visible = false;
      el.style.opacity = "0";
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      ref={reticleRef}
      aria-hidden="true"
      data-state="idle"
      className="pointer-events-none fixed top-0 left-0 z-[70] opacity-0 transition-opacity duration-200 hidden md:block [&[data-state='hidden']]:!opacity-0 group"
      style={{ willChange: "transform" }}
    >
      <div className="-translate-x-1/2 -translate-y-1/2 flex items-center justify-center">
        {/* Default 16px architectural hairline ring + center dot */}
        <div className="h-4 w-4 rounded-full border border-[#C8A464]/75 flex items-center justify-center transition-all duration-150 [[data-state='badge']_&]:opacity-0 [[data-state='badge']_&]:scale-50">
          <span className="h-[2px] w-[2px] bg-[#F3F0E8]" />
        </div>

        {/* Morphing micro pill badge for [data-cursor] zones */}
        <span
          ref={labelRef}
          className="absolute border border-[#C8A464] bg-[#08080A]/92 px-2 py-0.5 font-mono text-[9px] font-medium uppercase tracking-[0.18em] text-[#C8A464] opacity-0 scale-90 transition-all duration-150 [[data-state='badge']_&]:opacity-100 [[data-state='badge']_&]:scale-100 whitespace-nowrap"
        />
      </div>
    </div>
  );
}
