"use client";

import { useCallback, useEffect, useRef } from "react";

const GLYPHS = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ//_";

interface ScrambleTextProps {
  text: string;
  className?: string;
  durationMs?: number;
}

export function ScrambleText({
  text,
  className,
  durationMs = 240,
}: ScrambleTextProps) {
  const spanRef = useRef<HTMLSpanElement>(null);
  const hasPlayedRef = useRef(false);
  const rafRef = useRef(0);

  const runScramble = useCallback(() => {
    const el = spanRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.textContent = text;
      return;
    }

    if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
    const start = performance.now();
    const chars = text.split("");

    const step = (now: number) => {
      const progress = Math.min(1, (now - start) / durationMs);
      const revealedCount = Math.floor(progress * chars.length);

      el.textContent = chars
        .map((ch, idx) => {
          if (ch === " " || ch === "/" || ch === "_") return ch;
          if (idx <= revealedCount) return ch;
          return GLYPHS[(idx + Math.floor(now / 28)) % GLYPHS.length];
        })
        .join("");

      if (progress < 1) {
        rafRef.current = window.requestAnimationFrame(step);
      } else {
        el.textContent = text;
        rafRef.current = 0;
      }
    };

    rafRef.current = window.requestAnimationFrame(step);
  }, [text, durationMs]);

  useEffect(() => {
    const el = spanRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasPlayedRef.current) {
          hasPlayedRef.current = true;
          runScramble();
          observer.disconnect();
        }
      },
      { threshold: 0.4 }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
    };
  }, [runScramble]);

  return (
    <span
      ref={spanRef}
      onMouseEnter={runScramble}
      className={className}
    >
      {text}
    </span>
  );
}
