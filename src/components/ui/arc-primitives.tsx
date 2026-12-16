"use client";

import { useEffect, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, Check, X } from "lucide-react";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { acoustics } from "@/lib/acoustics";
import { cn } from "@/lib/utils";

export interface SegmentedOption<T extends string> {
  value: T;
  label: string;
  badge?: string;
}

interface ArcSegmentedToggleProps<T extends string> {
  options: SegmentedOption<T>[];
  value: T;
  onChange: (value: T) => void;
  layoutId: string;
  ariaLabel: string;
  className?: string;
}

export function ArcSegmentedToggle<T extends string>({
  options,
  value,
  onChange,
  layoutId,
  ariaLabel,
  className,
}: ArcSegmentedToggleProps<T>) {
  const prefersReduced = useReducedMotion();

  return (
    <div
      role="radiogroup"
      aria-label={ariaLabel}
      className={cn(
        "inline-flex flex-wrap items-center border border-[var(--border-grid)] bg-[var(--bg-obsidian)] p-1",
        className
      )}
    >
      {options.map((option) => {
        const active = option.value === value;
        return (
          <button
            key={option.value}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => {
              if (option.value !== value) {
                acoustics.playClick();
                onChange(option.value);
              }
            }}
            className={cn(
              "relative px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors cursor-pointer",
              active
                ? "text-[var(--bg-obsidian)]"
                : "text-[var(--text-limestone)] hover:text-[var(--text-alabaster)]"
            )}
          >
            {active ? (
              <motion.span
                layoutId={layoutId}
                transition={
                  prefersReduced
                    ? { duration: 0 }
                    : { type: "spring", stiffness: 420, damping: 34 }
                }
                className="absolute inset-0 bg-[var(--accent-brass)]"
              />
            ) : null}
            <span className="relative z-10 inline-flex items-center gap-2">
              <span>{option.label}</span>
              {option.badge ? (
                <span
                  className={cn(
                    "text-[9px] px-1.5 py-0.5 border",
                    active
                      ? "border-[var(--bg-obsidian)]/30 bg-[var(--bg-obsidian)]/10 text-[var(--bg-obsidian)]"
                      : "border-[var(--border-grid)] text-[var(--accent-brass)]"
                  )}
                >
                  {option.badge}
                </span>
              ) : null}
            </span>
          </button>
        );
      })}
    </div>
  );
}

interface ArcSplitButtonProps {
  children: ReactNode;
  onClick?: () => void;
  href?: string;
  variant?: "primary" | "secondary";
  type?: "button" | "submit";
  disabled?: boolean;
  magnetic?: boolean;
  cursorMode?: "action" | "configure" | "inspect";
  className?: string;
}

export function ArcSplitButton({
  children,
  onClick,
  href,
  variant = "primary",
  type = "button",
  disabled = false,
  magnetic = true,
  cursorMode = "action",
  className,
}: ArcSplitButtonProps) {
  const baseClass = cn(
    "group inline-flex items-stretch border font-mono text-xs uppercase tracking-[0.16em] transition-colors duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed",
    variant === "primary"
      ? "border-[var(--accent-brass)] bg-[var(--accent-brass)] text-[var(--bg-obsidian)] hover:bg-[var(--text-alabaster)] hover:border-[var(--text-alabaster)]"
      : "border-[var(--border-grid-strong)] bg-[var(--bg-silt)] text-[var(--text-alabaster)] hover:border-[var(--accent-brass)]",
    className
  );

  const inner = (
    <>
      <span className="px-5 py-3.5 font-medium flex items-center">
        {children}
      </span>
      <span
        aria-hidden="true"
        className={cn(
          "w-11 flex items-center justify-center border-l transition-transform duration-200",
          variant === "primary"
            ? "border-[var(--bg-obsidian)]/20"
            : "border-[var(--border-grid-strong)] group-hover:border-[var(--accent-brass)]"
        )}
      >
        <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </span>
    </>
  );

  const control = href ? (
    <a href={href} data-cursor={cursorMode} className={baseClass}>
      {inner}
    </a>
  ) : (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      data-cursor={cursorMode}
      className={baseClass}
    >
      {inner}
    </button>
  );

  if (magnetic && !disabled) {
    return (
      <MagneticButton className={className?.includes("w-full") ? "w-full" : undefined}>
        {control}
      </MagneticButton>
    );
  }

  return control;
}

interface ArcRadioCardProps {
  selected: boolean;
  onSelect: () => void;
  code: string;
  title: string;
  meta: string;
  priceLabel: string;
  description: string;
}

export function ArcRadioCard({
  selected,
  onSelect,
  code,
  title,
  meta,
  priceLabel,
  description,
}: ArcRadioCardProps) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={selected}
      onClick={() => {
        acoustics.playClick();
        onSelect();
      }}
      className={cn(
        "optical-border-card w-full text-left border p-4 transition-all duration-200 cursor-pointer relative",
        selected
          ? "border-[var(--accent-brass)] bg-[var(--bg-silt-elevated)]"
          : "border-[var(--border-grid)] bg-[var(--bg-silt)] hover:border-[var(--border-grid-strong)]"
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-2.5 font-mono text-[10px] uppercase tracking-[0.16em]">
            <span className="text-[var(--accent-brass)]">{code}</span>
            <span className="text-[var(--text-limestone)]">· {meta}</span>
          </div>
          <div className="mt-1 font-display text-lg font-semibold tracking-[-0.02em] text-[var(--text-alabaster)]">
            {title}
          </div>
        </div>
        <div className="flex items-center gap-3 shrink-0">
          <span className="font-mono text-sm font-semibold text-[var(--text-alabaster)] tabular-nums-strict">
            {priceLabel}
          </span>
          <span
            aria-hidden="true"
            className={cn(
              "h-5 w-5 border flex items-center justify-center transition-colors",
              selected
                ? "border-[var(--accent-brass)] bg-[var(--accent-brass)] text-[var(--bg-obsidian)]"
                : "border-[var(--border-grid-strong)]"
            )}
          >
            {selected ? <Check className="h-3.5 w-3.5 stroke-[2.5]" /> : null}
          </span>
        </div>
      </div>
      <p className="mt-2 text-xs leading-relaxed text-[var(--text-limestone)]">
        {description}
      </p>
    </button>
  );
}

interface ArcSpecDrawerProps {
  open: boolean;
  onClose: () => void;
  eyebrow: string;
  title: string;
  children: ReactNode;
}

export function ArcSpecDrawer({
  open,
  onClose,
  eyebrow,
  title,
  children,
}: ArcSpecDrawerProps) {
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open ? (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label={title}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReduced ? 0 : 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/75 backdrop-blur-xs"
          />
          <motion.aside
            initial={prefersReduced ? { opacity: 0 } : { x: "100%" }}
            animate={prefersReduced ? { opacity: 1 } : { x: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { x: "100%" }}
            transition={
              prefersReduced
                ? { duration: 0 }
                : { type: "spring", stiffness: 360, damping: 36 }
            }
            className="relative z-10 h-full w-full max-w-lg border-l border-[var(--border-grid)] bg-[var(--bg-obsidian)] flex flex-col overflow-y-auto"
          >
            <div className="flex items-center justify-between border-b border-[var(--border-grid)] px-6 py-5">
              <div>
                <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--accent-brass)]">
                  {eyebrow}
                </div>
                <h3 className="mt-1 font-display text-xl font-semibold tracking-[-0.02em] text-[var(--text-alabaster)]">
                  {title}
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close specification drawer"
                className="h-9 w-9 border border-[var(--border-grid)] bg-[var(--bg-silt)] flex items-center justify-center text-[var(--text-limestone)] hover:text-[var(--text-alabaster)] hover:border-[var(--accent-brass)] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="p-6 flex-1">{children}</div>
          </motion.aside>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
