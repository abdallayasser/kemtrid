"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "motion/react";
import { Plus, Minus } from "lucide-react";
import { SectionFrame } from "@/components/layout/GridShell";
import { SpotlightCard } from "@/components/motion/SpotlightCard";
import { TextEffect } from "@/components/motion/TextEffect";
import { PROCESS_COPY } from "@/content/site-copy";
import { acoustics } from "@/lib/acoustics";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

const ASSEMBLY_LAYERS = [
  {
    id: "01",
    code: "01 // BASE GRID",
    title: "Swiss Hairline Datum & Routing",
    spec: "Next.js App Router · 1px #232429 Matrix",
  },
  {
    id: "02",
    code: "02 // BRAND TOKENS",
    title: "Obsidian, Alabaster & Typography",
    spec: "CSS Custom Properties · Space Grotesk + Instrument Serif",
  },
  {
    id: "03",
    code: "03 // MOTION ENGINE",
    title: "Calibrated Spring & Optical Lighting",
    spec: "Lenis + GSAP ScrollTrigger · Reduced-Motion Safe",
  },
  {
    id: "04",
    code: "04 // EDGE DEPLOY",
    title: "Telemetry, SEO & DNS Cutover",
    spec: "95+ Lighthouse · JSON-LD · Full Repo Transfer",
  },
];

export function ArchitectureProcessSection() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [activeLayer, setActiveLayer] = useState<number>(1);
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const effectiveLayer = prefersReduced ? 4 : activeLayer;

  useEffect(() => {
    const container = containerRef.current;
    if (!container || prefersReduced) return;

    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px)", () => {
      const stepNodes = gsap.utils.toArray<HTMLElement>(
        "[data-assembly-step]",
        container
      );
      const triggers = stepNodes.map((node, idx) =>
        ScrollTrigger.create({
          trigger: node,
          start: "top 62%",
          end: "bottom 38%",
          onEnter: () => setActiveLayer(idx + 1),
          onEnterBack: () => setActiveLayer(idx + 1),
        })
      );

      return () => {
        triggers.forEach((t) => t.kill());
      };
    });

    return () => {
      mm.revert();
    };
  }, [prefersReduced]);

  return (
    <SectionFrame
      id="process"
      eyebrow={PROCESS_COPY.eyebrow}
      sectionIndex="05"
      blueprintSpec="GSAP ScrollTrigger · 4-Layer Monolith Assembly"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12 items-end">
        <div className="lg:col-span-7">
          <h2 className="font-display text-3xl sm:text-5xl lg:text-[54px] font-semibold tracking-[-0.035em] leading-[1.02] text-[var(--text-alabaster)]">
            <TextEffect as="span">{PROCESS_COPY.titleLead}</TextEffect>{" "}
            <span className="font-serif italic font-normal text-brass-sheen">
              {PROCESS_COPY.titleAccent}
            </span>
          </h2>
        </div>
        <div className="lg:col-span-5">
          <p className="text-sm sm:text-base leading-relaxed text-[var(--text-limestone)]">
            {PROCESS_COPY.subtitle}
          </p>
        </div>
      </div>

      {/* Desktop Pinned / Sticky 4-Layer Monolith Assembly (stacks cleanly < 1024px) */}
      <div
        ref={containerRef}
        className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
      >
        {/* Left: 4 Milestone Steps */}
        <div className="lg:col-span-6 space-y-4">
          {PROCESS_COPY.steps.map((item, idx) => {
            const stepNum = idx + 1;
            const isLocked = stepNum <= effectiveLayer;
            const isCurrent = stepNum === effectiveLayer;

            return (
              <div
                key={item.step}
                data-assembly-step={item.step}
                onClick={() => {
                  acoustics.playClick();
                  setActiveLayer(stepNum);
                }}
                className="cursor-pointer"
              >
                <SpotlightCard
                  active={isCurrent}
                  className={cn(
                    "p-6 transition-all duration-300",
                    isLocked ? "opacity-100" : "opacity-75"
                  )}
                >
                  <div className="flex items-center justify-between border-b border-[var(--border-grid)] pb-3">
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--accent-brass)]">
                      {item.phase}
                    </span>
                    <span
                      className={cn(
                        "font-mono text-xs font-semibold",
                        isCurrent
                          ? "text-[var(--accent-brass)]"
                          : "text-[var(--text-limestone)]"
                      )}
                    >
                      {item.step}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-xl font-semibold tracking-[-0.02em] text-[var(--text-alabaster)]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-limestone)]">
                    {item.description}
                  </p>
                  <div className="mt-4 border-t border-[var(--border-grid)] pt-3 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--text-alabaster)]">
                    {`GATE ARTIFACT // ${item.artifact}`}
                  </div>
                </SpotlightCard>
              </div>
            );
          })}
        </div>

        {/* Right: Sticky Isometric 4-Layer Assembly Schematic */}
        <aside
          data-testid="monolith-assembly-schematic"
          className="lg:col-span-6 lg:sticky lg:top-24 border border-[var(--border-grid)] bg-[var(--bg-silt)]"
        >
          <div className="flex items-center justify-between border-b border-[var(--border-grid)] bg-[var(--bg-obsidian)] px-5 py-3.5 font-mono text-[10px] uppercase tracking-[0.18em]">
            <span className="text-[var(--accent-brass)]">
              MODULAR STACK ASSEMBLY
            </span>
            <span className="text-[var(--text-limestone)] tabular-nums-strict">
              {`LAYER 0${effectiveLayer} / 04 LOCKED`}
            </span>
          </div>

          {/* Isometric Stacked Planes */}
          <div className="p-6 sm:p-8 bg-[var(--bg-obsidian)]/60">
            <div className="relative mx-auto max-w-md space-y-3 py-2">
              {ASSEMBLY_LAYERS.slice()
                .reverse()
                .map((layer, revIdx) => {
                  const layerIdx = 4 - revIdx;
                  const engaged = layerIdx <= effectiveLayer;
                  const focused = layerIdx === effectiveLayer;
                  // Exploded vertical offset closes smoothly as each layer locks
                  const offsetPx = engaged ? 0 : (layerIdx - effectiveLayer) * 10;

                  return (
                    <button
                      key={layer.id}
                      type="button"
                      onClick={() => {
                        acoustics.playDetent();
                        setActiveLayer(layerIdx);
                      }}
                      style={{
                        transform: `translateY(${offsetPx}px)`,
                      }}
                      className={cn(
                        "w-full text-left border px-5 py-4 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] cursor-pointer relative",
                        focused
                          ? "border-[var(--accent-brass)] bg-[#151410] shadow-[0_0_24px_rgba(200,164,100,0.12)]"
                          : engaged
                            ? "border-[var(--border-grid-strong)] bg-[var(--bg-silt)]"
                            : "border-[var(--border-grid)]/70 bg-[var(--bg-obsidian)] opacity-45"
                      )}
                    >
                      <div className="flex items-center justify-between gap-3">
                        <span
                          className={cn(
                            "font-mono text-[10px] uppercase tracking-[0.18em]",
                            engaged
                              ? "text-[var(--accent-brass)]"
                              : "text-[var(--text-limestone)]"
                          )}
                        >
                          {layer.code}
                        </span>
                        <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-[var(--text-limestone)]">
                          {engaged ? "LOCKED" : "QUEUED"}
                        </span>
                      </div>
                      <div className="mt-1 font-display text-sm sm:text-base font-semibold text-[var(--text-alabaster)]">
                        {layer.title}
                      </div>
                      <div className="mt-1 font-mono text-[10px] text-[var(--text-limestone)]">
                        {layer.spec}
                      </div>
                    </button>
                  );
                })}
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-[var(--border-grid)] pt-3 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--text-limestone)]">
              <span>SCROLL OR CLICK PLANE TO INSPECT</span>
              <span className="text-[var(--accent-brass)]">
                {`${Math.round((effectiveLayer / 4) * 100)}% ASSEMBLED`}
              </span>
            </div>
          </div>
        </aside>
      </div>

      {/* Commercial Terms & Operational FAQ */}
      <div className="mt-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-4">
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--accent-brass)]">
            OPERATIONAL CLARITY
          </span>
          <h3 className="mt-2 font-display text-2xl font-semibold tracking-[-0.02em] text-[var(--text-alabaster)]">
            Commercial Terms &amp; Handover Protocol
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-[var(--text-limestone)]">
            Every engagement runs on fixed milestone gates, clean async review
            cycles, and unambiguous intellectual property transfer.
          </p>
        </div>

        <div className="lg:col-span-8 border border-[var(--border-grid)] divide-y divide-[var(--border-grid)] bg-[var(--bg-silt)]">
          {PROCESS_COPY.faq.map((item, idx) => {
            const isOpen = openFaqIndex === idx;
            return (
              <div key={item.question}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => {
                    acoustics.playClick();
                    setOpenFaqIndex((prev) => (prev === idx ? null : idx));
                  }}
                  className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left hover:bg-[var(--bg-silt-elevated)] transition-colors cursor-pointer"
                >
                  <span className="font-display text-sm sm:text-base font-medium text-[var(--text-alabaster)]">
                    {item.question}
                  </span>
                  <span className="h-7 w-7 shrink-0 border border-[var(--border-grid)] flex items-center justify-center text-[var(--accent-brass)]">
                    {isOpen ? (
                      <Minus className="h-3.5 w-3.5" />
                    ) : (
                      <Plus className="h-3.5 w-3.5" />
                    )}
                  </span>
                </button>
                {isOpen ? (
                  <div className="px-5 pb-5 text-sm leading-relaxed text-[var(--text-limestone)] border-t border-[var(--border-grid)]/60 pt-3">
                    {item.answer}
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>
      </div>
    </SectionFrame>
  );
}
