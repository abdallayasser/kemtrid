"use client";

import { useEffect, useRef } from "react";
import { ArrowDownRight } from "lucide-react";
import { KemtridMark } from "@/components/brand/KemtridBrand";
import { SectionFrame } from "@/components/layout/GridShell";
import { MaskedLineReveal } from "@/components/motion/MaskedLineReveal";
import { ObsidianBrassShader } from "@/components/motion/ObsidianBrassShader";
import { ScrambleText } from "@/components/motion/ScrambleText";
import { ArcSplitButton } from "@/components/ui/arc-primitives";
import { HERO_COPY, SITE_META } from "@/content/site-copy";
import { PRODUCT_MODELS } from "@/lib/configurator-math";

export function HeroSection() {
  const coordRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!fine) return;

    let rafId = 0;
    let x = 412;
    let y = 188;

    const flush = () => {
      rafId = 0;
      if (coordRef.current) {
        coordRef.current.textContent = `X:${String(x).padStart(4, "0")} Y:${String(y).padStart(4, "0")}`;
      }
    };

    const onMove = (e: PointerEvent) => {
      x = Math.max(0, Math.round(e.clientX));
      y = Math.max(0, Math.round(e.clientY));
      if (!rafId) rafId = window.requestAnimationFrame(flush);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <SectionFrame
      id="overview"
      eyebrow={HERO_COPY.eyebrow}
      sectionIndex="01"
      noTopPadding
      className="relative overflow-hidden pt-8 sm:pt-12 lg:pt-16 pb-0 sm:pb-0"
    >
      <ObsidianBrassShader />

      <div className="relative z-10">
        {/* Top Architectural HUD Corner Rail */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border-grid)] pb-5 mb-10 lg:mb-14">
          <div className="flex flex-wrap items-center gap-3 font-mono text-[10px] uppercase tracking-[0.2em]">
            <span className="h-2 w-2 bg-[var(--accent-brass)]" />
            <span className="text-[var(--accent-brass)]">
              <ScrambleText text="KEMTRID // ARCH.V2" />
            </span>
            <span className="blueprint-only items-center border border-[#C8A464]/45 bg-[#C8A464]/10 px-2 py-0.5 font-mono text-[9px] tracking-[0.12em] text-[#C8A464]">
              &lt;HeroCanvas /&gt; · WebGL2 · Space Grotesk -0.045em
            </span>
          </div>

          <div className="border border-[var(--accent-brass)]/50 bg-[var(--bg-silt)]/90 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--accent-brass)]">
            {`STATUS: ${SITE_META.foundingBadge}`}
          </div>
        </div>

        {/* Asymmetric Editorial Grid with Dramatic Scale Contrast */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-end pb-10 lg:pb-14">
          <div className="lg:col-span-8">
            <h1 className="font-display text-[clamp(2.85rem,6.2vw,6.25rem)] font-semibold tracking-[-0.045em] leading-[0.94] text-[var(--text-alabaster)]">
              <MaskedLineReveal
                immediate
                lines={["Precision Web", "Elevation &"]}
              />
              <span className="block mt-1">
                <span className="font-serif italic font-normal text-brass-sheen tracking-[-0.02em]">
                  {HERO_COPY.headlineAccent}
                </span>{" "}
                <span className="inline-block">{HERO_COPY.headlineTail}</span>
              </span>
            </h1>

            <p className="mt-7 max-w-2xl text-base sm:text-lg leading-relaxed text-[var(--text-limestone)]">
              {HERO_COPY.subheadline}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <ArcSplitButton href="#scope" variant="primary" cursorMode="configure">
                {HERO_COPY.primaryCta}
              </ArcSplitButton>
              <a
                href="#elevation"
                data-cursor="inspect"
                className="inline-flex items-center gap-2.5 border border-[var(--border-grid-strong)] bg-[var(--bg-silt)]/85 px-5 py-3.5 font-mono text-xs uppercase tracking-[0.16em] text-[var(--text-alabaster)] transition-colors hover:border-[var(--accent-brass)] hover:text-[var(--accent-brass)]"
              >
                <span>{HERO_COPY.secondaryCta}</span>
                <ArrowDownRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Right Architectural Index Card */}
          <div className="optical-border-card lg:col-span-4 border border-[var(--border-grid)] bg-[var(--bg-silt)]/92 backdrop-blur-sm">
            <div className="flex items-center justify-between border-b border-[var(--border-grid)] px-5 py-3.5">
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--text-limestone)]">
                ARCHITECTURAL LEDGER
              </span>
              <KemtridMark className="h-4 w-auto" />
            </div>

            <div className="divide-y divide-[var(--border-grid)]">
              {PRODUCT_MODELS.map((model) => (
                <a
                  key={model.id}
                  href="#models"
                  data-cursor="inspect"
                  className="flex items-center justify-between px-5 py-3.5 transition-colors hover:bg-[var(--bg-silt-elevated)] group"
                >
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--accent-brass)]">
                      {model.code} · {model.sprintLabel}
                    </div>
                    <div className="mt-0.5 font-display text-sm font-medium text-[var(--text-alabaster)] group-hover:text-[var(--accent-brass)] transition-colors">
                      {model.name}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-mono text-xs font-semibold text-[var(--text-alabaster)] tabular-nums-strict">
                      {model.foundingLabel}
                    </div>
                    <div className="font-mono text-[10px] text-[var(--text-limestone)] tabular-nums-strict">
                      STD {model.baseRangeLabel}
                    </div>
                  </div>
                </a>
              ))}
            </div>

            <div className="border-t border-[var(--border-grid)] bg-[var(--bg-obsidian)] px-5 py-3 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--text-limestone)]">
              50% DEPOSIT // 50% STAGING SIGN-OFF
            </div>
          </div>
        </div>

        {/* Bottom HUD Coordinate + Scroll Cue Strip */}
        <div className="flex items-center justify-between py-3 border-t border-[var(--border-grid)]/70 font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--text-limestone)]">
          <span ref={coordRef} className="tabular-nums-strict">
            X:0412 Y:0188
          </span>
          <a
            href="#elevation"
            className="inline-flex items-center gap-2.5 text-[var(--text-limestone)] hover:text-[var(--accent-brass)] transition-colors"
          >
            <span>SCROLL TO INSPECT</span>
            <span
              aria-hidden="true"
              className="relative h-5 w-px bg-[var(--border-grid-strong)] overflow-hidden"
            >
              <span className="absolute inset-x-0 top-0 h-2.5 bg-[var(--accent-brass)] animate-pulse" />
            </span>
          </a>
        </div>

        {/* Bottom 4-Column Telemetry Strip */}
        <div className="-mx-5 sm:-mx-8 lg:-mx-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-[var(--border-grid)] bg-[var(--bg-silt)]/80">
          {HERO_COPY.telemetryStrip.map((item, idx) => (
            <div
              key={item.label}
              className={`px-5 sm:px-8 py-4 ${
                idx < 3
                  ? "border-b lg:border-b-0 lg:border-r border-[var(--border-grid)]"
                  : ""
              }`}
            >
              <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--text-limestone)]">
                {item.label}
              </div>
              <div className="mt-1 font-mono text-xs font-medium uppercase tracking-[0.08em] text-[var(--text-alabaster)]">
                {item.value}
              </div>
            </div>
          ))}
        </div>
      </div>
    </SectionFrame>
  );
}
