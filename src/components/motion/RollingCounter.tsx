"use client";

import { useEffect, useRef, useState } from "react";
import { animate, useInView, useReducedMotion } from "motion/react";

interface RollingCounterProps {
  value: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  formatLocale?: boolean;
  className?: string;
}

export function RollingCounter({
  value,
  decimals = 0,
  prefix = "",
  suffix = "",
  formatLocale = true,
  className = "",
}: RollingCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });
  const prefersReduced = useReducedMotion();
  const [animatedValue, setAnimatedValue] = useState(value);
  const prevValueRef = useRef(value);

  useEffect(() => {
    if (!inView || prefersReduced) {
      prevValueRef.current = value;
      return;
    }

    const from = prevValueRef.current === value ? 0 : prevValueRef.current;
    const controls = animate(from, value, {
      duration: 0.55,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => {
        setAnimatedValue(latest);
      },
      onComplete: () => {
        setAnimatedValue(value);
        prevValueRef.current = value;
      },
    });

    return () => controls.stop();
  }, [value, inView, prefersReduced]);

  const shownValue = prefersReduced ? value : animatedValue;

  const formatted =
    decimals > 0
      ? shownValue.toFixed(decimals)
      : formatLocale
        ? Math.round(shownValue).toLocaleString("en-US")
        : Math.round(shownValue).toString();

  return (
    <span ref={ref} className={`tabular-nums-strict ${className}`}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}
