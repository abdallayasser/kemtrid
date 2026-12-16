import type { SVGProps } from "react";

interface KemtridMarkProps extends SVGProps<SVGSVGElement> {
  monochrome?: boolean;
}

/**
 * Vector translation of Canva design DAHd7jM2c-E ("Timeless Architectural Logo for KEMTRID").
 * Renders with transparent negative space so it integrates cleanly onto #08080A / #111215 surfaces.
 */
export function KemtridMark({
  monochrome = false,
  className,
  ...props
}: KemtridMarkProps) {
  const accent = monochrome ? "#F3F0E8" : "#C8A464";

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 44"
      fill="none"
      role="img"
      aria-label="Kemtrid Mark"
      className={className}
      {...props}
    >
      <polygon points="4,40 30,4 28,40" fill="#F3F0E8" />
      <polygon points="33,4 46,19 33,27 38,16" fill="#F3F0E8" />
      <polygon points="47.5,21 56,30 37,29" fill={accent} />
      <polygon points="33,31 59.5,38 59.5,40 40,40" fill="#F3F0E8" />
    </svg>
  );
}

interface KemtridLockupProps {
  monochrome?: boolean;
  showDivider?: boolean;
  className?: string;
}

export function KemtridLockup({
  monochrome = false,
  showDivider = true,
  className = "",
}: KemtridLockupProps) {
  return (
    <span className={`inline-flex items-center gap-3 select-none ${className}`}>
      <KemtridMark monochrome={monochrome} className="h-6 w-auto shrink-0" />
      {showDivider ? (
        <span
          aria-hidden="true"
          className="h-5 w-px bg-[var(--border-grid)]"
        />
      ) : null}
      <span className="font-display text-[15px] font-semibold tracking-[0.26em] text-[var(--text-alabaster)]">
        KEMTRID
      </span>
    </span>
  );
}
