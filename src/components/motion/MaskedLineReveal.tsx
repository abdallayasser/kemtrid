"use client";

import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

interface MaskedLineRevealProps {
  lines: string[];
  className?: string;
  lineClassName?: string;
  delay?: number;
  stagger?: number;
  immediate?: boolean;
}

export function MaskedLineReveal({
  lines,
  className,
  lineClassName,
  delay = 0,
  stagger = 0.06,
  immediate = false,
}: MaskedLineRevealProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return (
      <span className={cn("inline-flex flex-col", className)}>
        {lines.map((line) => (
          <span key={line} className={lineClassName}>
            {line}
          </span>
        ))}
      </span>
    );
  }

  return (
    <span className={cn("inline-flex flex-col", className)}>
      {lines.map((line, index) => (
        <span key={`${line}-${index}`} className="overflow-hidden block">
          <motion.span
            initial={{ y: "110%" }}
            animate={immediate ? { y: "0%" } : undefined}
            whileInView={immediate ? undefined : { y: "0%" }}
            viewport={immediate ? undefined : { once: true, amount: 0.4 }}
            transition={{
              duration: 0.72,
              delay: delay + index * stagger,
              ease: [0.16, 1, 0.3, 1],
            }}
            className={cn("block will-change-transform", lineClassName)}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </span>
  );
}
