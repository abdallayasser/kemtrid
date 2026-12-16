import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  active?: boolean;
  cursorMode?: "inspect" | "configure" | "action";
}

export function SpotlightCard({
  children,
  className,
  active = false,
  cursorMode,
}: SpotlightCardProps) {
  return (
    <div
      data-cursor={cursorMode}
      className={cn(
        "optical-border-card group relative overflow-hidden bg-[var(--bg-silt)] border transition-colors duration-200",
        active
          ? "border-[var(--accent-brass)]"
          : "border-[var(--border-grid)] hover:border-[var(--border-grid-strong)]",
        className
      )}
    >
      {/* Subtle raking brass radial fill driven by global OpticalGridEngine CSS vars */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(280px circle at var(--card-x) var(--card-y), rgba(200, 164, 100, 0.06), transparent 68%)",
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
