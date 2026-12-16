"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";

interface MagneticButtonProps {
  children: ReactNode;
  className?: string;
  radius?: number;
}

export function MagneticButton({
  children,
  className,
  radius = 14,
}: MagneticButtonProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = wrapperRef.current;
    if (!el) return;

    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced) return;

    let rafId = 0;
    let dx = 0;
    let dy = 0;

    const apply = () => {
      rafId = 0;
      el.style.transform = `translate3d(${dx.toFixed(2)}px, ${dy.toFixed(2)}px, 0)`;
    };

    const onMove = (e: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      const relX = (e.clientX - (rect.left + rect.width * 0.5)) / (rect.width * 0.5);
      const relY = (e.clientY - (rect.top + rect.height * 0.5)) / (rect.height * 0.5);
      dx = Math.max(-1, Math.min(1, relX)) * radius;
      dy = Math.max(-1, Math.min(1, relY)) * (radius * 0.65);
      el.style.transition = "transform 80ms cubic-bezier(0.16, 1, 0.3, 1)";
      if (!rafId) rafId = window.requestAnimationFrame(apply);
    };

    const onLeave = () => {
      dx = 0;
      dy = 0;
      el.style.transition = "transform 360ms cubic-bezier(0.16, 1, 0.3, 1)";
      if (!rafId) rafId = window.requestAnimationFrame(apply);
    };

    el.addEventListener("pointermove", onMove, { passive: true });
    el.addEventListener("pointerleave", onLeave);
    return () => {
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [radius]);

  return (
    <div ref={wrapperRef} className={cn("inline-block will-change-transform", className)}>
      {children}
    </div>
  );
}
