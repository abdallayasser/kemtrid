"use client";

import { useEffect } from "react";

/**
 * Single fine-pointer rAF optical engine.
 * Updates CSS variables (--pointer-x/y, --card-x/y) and crosshair proximity
 * directly on DOM nodes without triggering React state re-renders.
 */
export function OpticalGridEngine() {
  useEffect(() => {
    const finePointer = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    ).matches;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (!finePointer || reducedMotion) return;

    let rafId = 0;
    let latestX = -999;
    let latestY = -999;

    const flush = () => {
      rafId = 0;
      const root = document.documentElement;
      root.style.setProperty("--pointer-x", `${latestX}px`);
      root.style.setProperty("--pointer-y", `${latestY}px`);

      const cards = document.querySelectorAll<HTMLElement>(".optical-border-card");
      for (const card of cards) {
        const rect = card.getBoundingClientRect();
        if (
          rect.bottom < -220 ||
          rect.top > window.innerHeight + 220
        ) {
          continue;
        }
        card.style.setProperty("--card-x", `${latestX - rect.left}px`);
        card.style.setProperty("--card-y", `${latestY - rect.top}px`);
      }

      const crosshairs = document.querySelectorAll<HTMLElement>(".optical-crosshair");
      for (const ch of crosshairs) {
        const rect = ch.getBoundingClientRect();
        const cx = rect.left + rect.width * 0.5;
        const cy = rect.top + rect.height * 0.5;
        const dist = Math.hypot(latestX - cx, latestY - cy);
        if (dist <= 220) {
          ch.setAttribute("data-lit", "true");
        } else if (ch.hasAttribute("data-lit")) {
          ch.removeAttribute("data-lit");
        }
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      latestX = e.clientX;
      latestY = e.clientY;
      if (!rafId) {
        rafId = window.requestAnimationFrame(flush);
      }
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return null;
}
