"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { SectionFrame } from "@/components/layout/GridShell";
import { RollingCounter } from "@/components/motion/RollingCounter";
import { SpotlightCard } from "@/components/motion/SpotlightCard";
import { TextEffect } from "@/components/motion/TextEffect";
import { ArcSegmentedToggle } from "@/components/ui/arc-primitives";
import { TELEMETRY_COPY } from "@/content/site-copy";
import { cn } from "@/lib/utils";

type TelemetryTab = "lcp" | "lighthouse" | "conversion";

interface LcpPoint {
  archetype: string;
  legacySec: number;
  kemtridSec: number;
}

const LCP_DATA: LcpPoint[] = [
  { archetype: "Hero / Landing", legacySec: 4.8, kemtridSec: 0.7 },
  { archetype: "Pricing Matrix", legacySec: 4.1, kemtridSec: 0.8 },
  { archetype: "Case Library", legacySec: 4.6, kemtridSec: 0.9 },
  { archetype: "Interactive Estimator", legacySec: 5.2, kemtridSec: 0.8 },
  { archetype: "App Dashboard", legacySec: 3.9, kemtridSec: 0.6 },
];

const LIGHTHOUSE_PILLARS = [
  { label: "Performance", legacy: 54, kemtrid: 99 },
  { label: "Accessibility", legacy: 71, kemtrid: 100 },
  { label: "Best Practices", legacy: 78, kemtrid: 100 },
  { label: "Technical SEO", legacy: 68, kemtrid: 100 },
];

const CONVERSION_SERIES = [
  { week: "W01", legacyRate: 1.1, kemtridRate: 1.4 },
  { week: "W03", legacyRate: 1.15, kemtridRate: 1.9 },
  { week: "W06", legacyRate: 1.2, kemtridRate: 2.35 },
  { week: "W09", legacyRate: 1.18, kemtridRate: 2.72 },
  { week: "W12", legacyRate: 1.22, kemtridRate: 2.95 },
];

export function PerformanceTelemetrySection() {
  const [activeTab, setActiveTab] = useState<TelemetryTab>("lcp");
  const [hoveredIndex, setHoveredIndex] = useState<number>(0);
  const prefersReduced = useReducedMotion();

  return (
    <SectionFrame
      id="telemetry"
      eyebrow={TELEMETRY_COPY.eyebrow}
      sectionIndex="04"
      blueprintSpec="Tabular Mono · SVG Trajectory · RollingCounter"
    >
      {/* Header Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12 items-end">
        <div className="lg:col-span-7">
          <h2 className="font-display text-3xl sm:text-5xl lg:text-[54px] font-semibold tracking-[-0.035em] leading-[1.02] text-[var(--text-alabaster)]">
            <TextEffect as="span">{TELEMETRY_COPY.titleLead}</TextEffect>{" "}
            <span className="font-serif italic font-normal text-brass-sheen">
              {TELEMETRY_COPY.titleAccent}
            </span>{" "}
            <TextEffect as="span" delay={0.14}>
              {TELEMETRY_COPY.titleTail}
            </TextEffect>
          </h2>
        </div>
        <div className="lg:col-span-5">
          <p className="text-sm sm:text-base leading-relaxed text-[var(--text-limestone)]">
            {TELEMETRY_COPY.subtitle}
          </p>
        </div>
      </div>

      {/* Top Rolling Counter KPI Strip */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-[var(--border-grid)] border border-[var(--border-grid)] mb-8">
        {TELEMETRY_COPY.headlineMetrics.map((metric) => (
          <SpotlightCard key={metric.id} className="border-0 p-6">
            <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--text-limestone)]">
              {metric.label}
            </div>
            <div className="mt-3 font-display text-4xl sm:text-5xl font-semibold tracking-[-0.03em] text-[var(--accent-brass)]">
              <RollingCounter
                value={metric.numericValue}
                decimals={"decimals" in metric ? metric.decimals : 0}
                prefix={metric.prefix}
                suffix={metric.suffix}
              />
            </div>
            <p className="mt-2.5 text-xs leading-relaxed text-[var(--text-limestone)]">
              {metric.detail}
            </p>
          </SpotlightCard>
        ))}
      </div>

      {/* Interactive Telemetry Console (EvilCharts / BoardUI aesthetic) */}
      <div className="border border-[var(--border-grid)] bg-[var(--bg-silt)]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[var(--border-grid)] px-5 py-4 bg-[var(--bg-obsidian)]">
          <div className="flex items-center gap-4 font-mono text-[10px] uppercase tracking-[0.16em]">
            <span className="inline-flex items-center gap-2 text-[var(--text-limestone)]">
              <span className="h-2 w-2 bg-[var(--status-legacy)]" />
              Legacy Baseline
            </span>
            <span className="inline-flex items-center gap-2 text-[var(--accent-brass)]">
              <span className="h-2 w-2 bg-[var(--accent-brass)]" />
              Kemtrid Elevated
            </span>
          </div>

          <ArcSegmentedToggle
            layoutId="telemetry-view-toggle"
            ariaLabel="Telemetry benchmark view"
            value={activeTab}
            onChange={(next) => {
              setActiveTab(next);
              setHoveredIndex(0);
            }}
            options={[
              { value: "lcp", label: "LCP Speed (s)" },
              { value: "lighthouse", label: "Lighthouse" },
              { value: "conversion", label: "Conversion %" },
            ]}
          />
        </div>

        <div className="p-5 sm:p-8">
          {activeTab === "lcp" ? (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8">
                <div className="space-y-4">
                  {LCP_DATA.map((row, idx) => {
                    const legacyWidth = Math.min(100, (row.legacySec / 6) * 100);
                    const kemtridWidth = Math.min(100, (row.kemtridSec / 6) * 100);
                    const isFocused = hoveredIndex === idx;

                    return (
                      <div
                        key={row.archetype}
                        onMouseEnter={() => setHoveredIndex(idx)}
                        onFocus={() => setHoveredIndex(idx)}
                        tabIndex={0}
                        className={cn(
                          "border p-4 transition-colors cursor-pointer",
                          isFocused
                            ? "border-[var(--accent-brass)] bg-[var(--bg-obsidian)]"
                            : "border-[var(--border-grid)] bg-[var(--bg-obsidian)]/50"
                        )}
                      >
                        <div className="flex items-center justify-between gap-4 mb-2.5">
                          <span className="font-mono text-xs uppercase tracking-[0.12em] text-[var(--text-alabaster)]">
                            {row.archetype}
                          </span>
                          <span className="font-mono text-xs text-[var(--text-limestone)] tabular-nums-strict">
                            {row.legacySec.toFixed(1)}s →{" "}
                            <span className="text-[var(--accent-brass)] font-semibold">
                              {row.kemtridSec.toFixed(1)}s
                            </span>
                          </span>
                        </div>

                        <div className="space-y-1.5">
                          <div className="h-2 w-full bg-[#1B1C22] overflow-hidden">
                            <motion.div
                              initial={prefersReduced ? false : { width: 0 }}
                              whileInView={{ width: `${legacyWidth}%` }}
                              viewport={{ once: true }}
                              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                              className="h-full bg-[var(--status-legacy)]/80"
                            />
                          </div>
                          <div className="h-2 w-full bg-[#1B1C22] overflow-hidden">
                            <motion.div
                              initial={prefersReduced ? false : { width: 0 }}
                              whileInView={{ width: `${kemtridWidth}%` }}
                              viewport={{ once: true }}
                              transition={{
                                duration: 0.65,
                                delay: 0.08,
                                ease: [0.22, 1, 0.36, 1],
                              }}
                              className="h-full bg-[var(--accent-brass)]"
                            />
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="lg:col-span-4 border border-[var(--border-grid)] bg-[var(--bg-obsidian)] p-6 space-y-5">
                <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--accent-brass)]">
                  INSPECTED ARCHETYPE
                </div>
                <div className="font-display text-2xl font-semibold text-[var(--text-alabaster)]">
                  {LCP_DATA[hoveredIndex]?.archetype}
                </div>
                <div className="grid grid-cols-2 gap-px bg-[var(--border-grid)] border border-[var(--border-grid)]">
                  <div className="bg-[var(--bg-silt)] p-3.5">
                    <div className="font-mono text-[10px] text-[var(--text-limestone)]">
                      LEGACY
                    </div>
                    <div className="mt-1 font-mono text-xl font-semibold text-[var(--status-legacy)] tabular-nums-strict">
                      {LCP_DATA[hoveredIndex]?.legacySec.toFixed(1)}s
                    </div>
                  </div>
                  <div className="bg-[var(--bg-silt)] p-3.5">
                    <div className="font-mono text-[10px] text-[var(--text-limestone)]">
                      KEMTRID
                    </div>
                    <div className="mt-1 font-mono text-xl font-semibold text-[var(--accent-brass)] tabular-nums-strict">
                      {LCP_DATA[hoveredIndex]?.kemtridSec.toFixed(1)}s
                    </div>
                  </div>
                </div>
                <p className="text-xs leading-relaxed text-[var(--text-limestone)]">
                  Eliminating third-party tag bloat, layout shifts, and
                  unoptimized hero assets brings Largest Contentful Paint under
                  Google&apos;s 1.0s threshold on 4G mobile throttling.
                </p>
              </div>
            </div>
          ) : null}

          {activeTab === "lighthouse" ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-[var(--border-grid)] border border-[var(--border-grid)]">
              {LIGHTHOUSE_PILLARS.map((pillar) => {
                const delta = pillar.kemtrid - pillar.legacy;
                return (
                  <div
                    key={pillar.label}
                    className="bg-[var(--bg-obsidian)] p-6 flex flex-col justify-between gap-6"
                  >
                    <div>
                      <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--text-limestone)]">
                        {pillar.label}
                      </div>
                      <div className="mt-4 flex items-baseline gap-2">
                        <span className="font-display text-4xl font-semibold text-[var(--text-alabaster)] tabular-nums-strict">
                          {pillar.kemtrid}
                        </span>
                        <span className="font-mono text-xs text-[var(--accent-brass)]">
                          +{delta} PTS
                        </span>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="flex justify-between font-mono text-[10px] text-[var(--text-limestone)]">
                        <span>LEGACY: {pillar.legacy}</span>
                        <span>TARGET: {pillar.kemtrid}</span>
                      </div>
                      <div className="h-2 w-full bg-[#1B1C22]">
                        <div
                          className="h-full bg-[var(--accent-brass)]"
                          style={{ width: `${pillar.kemtrid}%` }}
                        />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : null}

          {activeTab === "conversion" ? (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8 border border-[var(--border-grid)] bg-[var(--bg-obsidian)] p-5">
                <div className="flex items-center justify-between mb-4 font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--text-limestone)]">
                  <span>90-DAY QUALIFIED DEMO / BRIEF CONVERSION (%)</span>
                  <span className="text-[var(--accent-brass)]">
                    PEAK: 2.95% (+142% RELATIVE)
                  </span>
                </div>

                {/* Precision SVG Line Comparison */}
                <svg
                  viewBox="0 0 640 220"
                  className="w-full h-52 overflow-visible"
                  role="img"
                  aria-label="90-day conversion rate delta chart comparing legacy 1.22% vs Kemtrid 2.95%"
                >
                  {[40, 90, 140, 190].map((y) => (
                    <line
                      key={y}
                      x1="40"
                      y1={y}
                      x2="610"
                      y2={y}
                      stroke="#232429"
                      strokeDasharray="4 4"
                      strokeWidth="1"
                    />
                  ))}

                  {/* Legacy flat line */}
                  <polyline
                    fill="none"
                    stroke="#A85751"
                    strokeWidth="2"
                    points={CONVERSION_SERIES.map((pt, i) => {
                      const x = 60 + i * 130;
                      const y = 190 - (pt.legacyRate / 3.2) * 145;
                      return `${x},${y}`;
                    }).join(" ")}
                  />

                  {/* Kemtrid elevated curve */}
                  <polyline
                    fill="none"
                    stroke="#C8A464"
                    strokeWidth="2.5"
                    points={CONVERSION_SERIES.map((pt, i) => {
                      const x = 60 + i * 130;
                      const y = 190 - (pt.kemtridRate / 3.2) * 145;
                      return `${x},${y}`;
                    }).join(" ")}
                  />

                  {CONVERSION_SERIES.map((pt, i) => {
                    const x = 60 + i * 130;
                    const yKemtrid = 190 - (pt.kemtridRate / 3.2) * 145;
                    return (
                      <g key={pt.week}>
                        <circle
                          cx={x}
                          cy={yKemtrid}
                          r={hoveredIndex === i ? 6 : 4}
                          fill="#C8A464"
                          stroke="#08080A"
                          strokeWidth="2"
                          className="cursor-pointer"
                          onMouseEnter={() => setHoveredIndex(i)}
                        />
                        <text
                          x={x}
                          y={212}
                          textAnchor="middle"
                          fill="#8E8D8A"
                          fontSize="10"
                          fontFamily="monospace"
                        >
                          {pt.week}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>

              <div className="lg:col-span-4 border border-[var(--border-grid)] bg-[var(--bg-obsidian)] p-6 space-y-4">
                <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--accent-brass)]">
                  CHECKPOINT // {CONVERSION_SERIES[hoveredIndex]?.week ?? "W12"}
                </div>
                <div className="flex items-baseline justify-between border-b border-[var(--border-grid)] pb-3">
                  <span className="font-mono text-xs text-[var(--text-limestone)]">
                    LEGACY RATE
                  </span>
                  <span className="font-mono text-lg text-[var(--status-legacy)] tabular-nums-strict">
                    {(CONVERSION_SERIES[hoveredIndex]?.legacyRate ?? 1.22).toFixed(2)}%
                  </span>
                </div>
                <div className="flex items-baseline justify-between border-b border-[var(--border-grid)] pb-3">
                  <span className="font-mono text-xs text-[var(--text-limestone)]">
                    KEMTRID RATE
                  </span>
                  <span className="font-mono text-lg font-semibold text-[var(--accent-brass)] tabular-nums-strict">
                    {(CONVERSION_SERIES[hoveredIndex]?.kemtridRate ?? 2.95).toFixed(2)}%
                  </span>
                </div>
                <p className="text-xs leading-relaxed text-[var(--text-limestone)]">
                  Interactive proof, transparent scope pricing, and sub-second
                  navigation remove buyer friction before the first call.
                </p>
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </SectionFrame>
  );
}
