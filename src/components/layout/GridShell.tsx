import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { HairlineReveal } from "@/components/motion/HairlineReveal";
import { ScrambleText } from "@/components/motion/ScrambleText";

export function Crosshair({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "optical-crosshair pointer-events-none select-none font-mono text-[13px] leading-none text-[var(--border-grid-strong)]",
        className
      )}
    >
      +
    </span>
  );
}

export function GridShell({ children }: { children: ReactNode }) {
  return (
    <div className="relative mx-auto w-full max-w-[1440px] border-x border-[var(--border-grid)] bg-[var(--bg-obsidian)]">
      {children}
    </div>
  );
}

interface SectionFrameProps {
  id: string;
  eyebrow: string;
  sectionIndex: string;
  blueprintSpec?: string;
  children: ReactNode;
  className?: string;
  noTopPadding?: boolean;
}

export function SectionFrame({
  id,
  eyebrow,
  sectionIndex,
  blueprintSpec,
  children,
  className,
  noTopPadding = false,
}: SectionFrameProps) {
  return (
    <section
      id={id}
      data-section-index={sectionIndex}
      className={cn(
        "blueprint-outline relative border-b border-[var(--border-grid)] scroll-mt-16",
        noTopPadding ? "pb-20 sm:pb-24" : "py-20 sm:py-28",
        className
      )}
    >
      <Crosshair className="absolute -top-[7px] -left-[5px]" />
      <Crosshair className="absolute -top-[7px] -right-[5px]" />

      <div className="px-5 sm:px-8 lg:px-12">
        {!noTopPadding ? (
          <div className="mb-10 sm:mb-12">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-3">
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--accent-brass)]">
                  <ScrambleText text={eyebrow} />
                </span>
                {blueprintSpec ? (
                  <span className="blueprint-only items-center border border-[#C8A464]/45 bg-[#C8A464]/10 px-2 py-0.5 font-mono text-[9px] tracking-[0.12em] text-[#C8A464]">
                    {blueprintSpec}
                  </span>
                ) : null}
              </div>
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--text-limestone)] tabular-nums-strict">
                {sectionIndex} / 07
              </span>
            </div>
            <HairlineReveal />
          </div>
        ) : null}
        {children}
      </div>
    </section>
  );
}
