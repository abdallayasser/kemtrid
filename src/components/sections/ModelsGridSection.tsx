"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Layers } from "lucide-react";
import { SectionFrame } from "@/components/layout/GridShell";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { SpotlightCard } from "@/components/motion/SpotlightCard";
import { TextEffect } from "@/components/motion/TextEffect";
import { useConfigurator } from "@/components/providers/ConfiguratorProvider";
import {
  ArcSegmentedToggle,
  ArcSpecDrawer,
  ArcSplitButton,
} from "@/components/ui/arc-primitives";
import { MODELS_COPY } from "@/content/site-copy";
import { acoustics } from "@/lib/acoustics";
import {
  PRODUCT_MODELS,
  type ModelId,
  type ProductModelSpec,
} from "@/lib/configurator-math";
import { cn } from "@/lib/utils";

const SPRINT_TIMELINES: Record<
  ModelId,
  Array<{ days: string; phase: string; outcome: string }>
> = {
  "model-01": [
    {
      days: "DAYS 01–02",
      phase: "Telemetry Audit & Token Lock",
      outcome: "Baseline CWV diagnostics, copy hierarchy, color/type tokens",
    },
    {
      days: "DAYS 03–05",
      phase: "UI Rebuild & Review 01",
      outcome: "Up to 4 core pages in Next.js + Tailwind v4 + Design Sign-Off",
    },
    {
      days: "DAYS 06–08",
      phase: "Motion, SEO & Optimization",
      outcome: "Signature motion, JSON-LD, analytics & 95+ Lighthouse pass",
    },
    {
      days: "DAYS 09–10",
      phase: "Staging QA & DNS Cutover",
      outcome: "Structured Review 02, final 50% settlement, repo transfer",
    },
  ],
  "model-02": [
    {
      days: "DAYS 01–04",
      phase: "Identity & Design System",
      outcome: "Monogram, wordmark, Figma/Canva brand kit, OG social templates",
    },
    {
      days: "DAYS 05–10",
      phase: "Flagship Pages & Review 01",
      outcome: "Up to 7 editorial pages, conversion copywriting, Design Sign-Off",
    },
    {
      days: "DAYS 11–17",
      phase: "Interactive Proof & Headless CMS",
      outcome: "Custom proof/configurator module + MDX/Sanity CMS wiring",
    },
    {
      days: "DAYS 18–21",
      phase: "Staging QA & Production Launch",
      outcome: "Full Lighthouse/SEO verification, Review 02, DNS cutover",
    },
  ],
  "model-03": [
    {
      days: "DAYS 01–05",
      phase: "Product Architecture & Schema",
      outcome: "UI/UX design system, Postgres/Supabase schema & RLS policies",
    },
    {
      days: "DAYS 06–12",
      phase: "Auth, RBAC & Review 01",
      outcome: "Protected workspaces, role gates, core layout Design Sign-Off",
    },
    {
      days: "DAYS 13–22",
      phase: "3 Core Workflows & Stripe",
      outcome: "End-to-end workflows, payment webhooks, CI/CD staging build",
    },
    {
      days: "DAYS 23–30",
      phase: "Staging QA + 14-Day Stabilization",
      outcome: "Review 02, production launch, repo handover + stabilization window",
    },
  ],
};

export function ModelsGridSection() {
  const {
    modelId,
    pricingTier,
    setPricingTier,
    selectModelAndJump,
  } = useConfigurator();
  const [inspectedModel, setInspectedModel] =
    useState<ProductModelSpec | null>(null);

  return (
    <SectionFrame
      id="models"
      eyebrow={MODELS_COPY.eyebrow}
      sectionIndex="03"
      blueprintSpec="Grid: 3-Col / 1px Hairline · Arc Spring Drawer"
    >
      {/* Header Row + Founding Cohort Toggle */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12 items-end">
        <div className="lg:col-span-7">
          <div className="mb-4 inline-flex items-center gap-2 border border-[var(--accent-brass)]/50 bg-[var(--bg-silt)] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--accent-brass)]">
            <span className="h-1.5 w-1.5 bg-[var(--accent-brass)]" />
            <span>{MODELS_COPY.foundingBadge}</span>
          </div>
          <h2 className="font-display text-3xl sm:text-5xl lg:text-[54px] font-semibold tracking-[-0.035em] leading-[1.02] text-[var(--text-alabaster)]">
            <TextEffect as="span">{MODELS_COPY.titleLead}</TextEffect>{" "}
            <span className="font-serif italic font-normal text-brass-sheen">
              {MODELS_COPY.titleAccent}
            </span>
          </h2>
          <p className="mt-4 max-w-2xl text-sm sm:text-base leading-relaxed text-[var(--text-limestone)]">
            {MODELS_COPY.subtitle}
          </p>
        </div>

        <div className="lg:col-span-5 flex lg:justify-end">
          <ArcSegmentedToggle
            layoutId="models-pricing-tier"
            ariaLabel="Select pricing tier"
            value={pricingTier}
            onChange={setPricingTier}
            options={[
              {
                value: "founding",
                label: "Founding Cohort",
                badge: "3 SLOTS",
              },
              {
                value: "standard",
                label: "Standard Range",
              },
            ]}
          />
        </div>
      </div>

      {/* 3 Productized Model Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-px bg-[var(--border-grid)] border border-[var(--border-grid)]">
        {PRODUCT_MODELS.map((model) => {
          const isSelected = model.id === modelId;
          const activePrice =
            pricingTier === "founding"
              ? model.foundingLabel
              : model.baseRangeLabel;
          const secondaryPrice =
            pricingTier === "founding"
              ? `Standard ${model.baseRangeLabel}`
              : `Founding Cohort ${model.foundingLabel}`;

          return (
            <SpotlightCard
              key={model.id}
              active={isSelected || model.featured}
              cursorMode="inspect"
              className="border-0 flex flex-col justify-between p-6 sm:p-8"
            >
              {/* Metallic specular top-edge highlight on hover */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-[#C8A464] to-transparent opacity-0 group-hover:opacity-90 transition-opacity duration-300"
              />

              <div className="flex flex-col h-full justify-between gap-8">
                <div>
                  {/* Top Metadata Rail */}
                  <div className="flex items-center justify-between gap-2 pb-4 border-b border-[var(--border-grid)]">
                    <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--accent-brass)]">
                      {model.code}
                    </span>
                    <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--text-limestone)]">
                      SPRINT: {model.sprintLabel}
                    </span>
                  </div>

                  {/* Title & Price */}
                  <div className="mt-6">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-display text-2xl font-semibold tracking-[-0.03em] text-[var(--text-alabaster)]">
                        {model.name}
                      </h3>
                      {model.featured ? (
                        <span className="border border-[var(--accent-brass)]/50 px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.16em] text-[var(--accent-brass)]">
                          FLAGSHIP
                        </span>
                      ) : null}
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--text-limestone)]">
                      {model.tagline}
                    </p>
                  </div>

                  {/* Pricing Readout */}
                  <div className="mt-6 border border-[var(--border-grid)] bg-[var(--bg-obsidian)] p-4">
                    <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--text-limestone)]">
                      {pricingTier === "founding"
                        ? "FOUNDING COHORT FIXED RATE"
                        : "STANDARD INVESTMENT RANGE"}
                    </div>
                    <div className="mt-1.5 font-display text-3xl font-semibold tracking-[-0.03em] text-[var(--text-alabaster)] tabular-nums-strict">
                      {activePrice}
                    </div>
                    <div className="mt-1 font-mono text-[11px] text-[var(--text-limestone)] tabular-nums-strict">
                      {secondaryPrice}
                    </div>
                  </div>

                  {/* Ideal Client */}
                  <div className="mt-6">
                    <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--text-limestone)]">
                      IDEAL CLIENT
                    </div>
                    <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-alabaster)]/90">
                      {model.idealClient}
                    </p>
                  </div>

                  {/* Core Deliverables Preview */}
                  <ul className="mt-6 space-y-2.5 border-t border-[var(--border-grid)] pt-5">
                    {model.deliverables.slice(0, 4).map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-xs leading-relaxed text-[var(--text-limestone)]"
                      >
                        <Check className="h-3.5 w-3.5 shrink-0 mt-0.5 text-[var(--accent-brass)]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Card Actions */}
                <div className="flex flex-col gap-2.5 pt-4 border-t border-[var(--border-grid)]">
                  <MagneticButton className="w-full" radius={8}>
                    <button
                      type="button"
                      data-cursor="configure"
                      onClick={() => {
                        acoustics.playClick();
                        selectModelAndJump(model.id);
                      }}
                      className={cn(
                        "w-full flex items-center justify-between px-4 py-3 border font-mono text-xs uppercase tracking-[0.15em] transition-colors cursor-pointer",
                        isSelected
                          ? "border-[var(--accent-brass)] bg-[var(--accent-brass)] text-[var(--bg-obsidian)] font-medium"
                          : "border-[var(--border-grid-strong)] bg-[var(--bg-obsidian)] text-[var(--text-alabaster)] hover:border-[var(--accent-brass)] hover:text-[var(--accent-brass)]"
                      )}
                    >
                      <span>
                        {isSelected
                          ? "Selected — Configure Scope"
                          : `Select ${model.name}`}
                      </span>
                      <ArrowUpRight className="h-4 w-4" />
                    </button>
                  </MagneticButton>

                  <button
                    type="button"
                    data-cursor="inspect"
                    onClick={() => {
                      acoustics.playClick();
                      setInspectedModel(model);
                    }}
                    className="w-full flex items-center justify-between px-4 py-2.5 border border-[var(--border-grid)] bg-transparent font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--text-limestone)] hover:text-[var(--text-alabaster)] hover:border-[var(--border-grid-strong)] transition-colors cursor-pointer"
                  >
                    <span className="inline-flex items-center gap-2">
                      <Layers className="h-3.5 w-3.5 text-[var(--accent-brass)]" />
                      Inspect Modular Architecture ({model.deliverables.length})
                    </span>
                    <span>→</span>
                  </button>
                </div>
              </div>
            </SpotlightCard>
          );
        })}
      </div>

      {/* Verbatim Commercial Terms Strip */}
      <div className="mt-6 border border-[var(--border-grid)] bg-[var(--bg-silt)] px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--accent-brass)] shrink-0">
          COMMERCIAL TERMS
        </span>
        <p className="text-xs leading-relaxed text-[var(--text-limestone)]">
          {MODELS_COPY.commercialNote}
        </p>
      </div>

      {/* Architectural Specification & Day-by-Day Sprint Drawer */}
      <ArcSpecDrawer
        open={inspectedModel !== null}
        onClose={() => setInspectedModel(null)}
        eyebrow={
          inspectedModel
            ? `${inspectedModel.code} // ${inspectedModel.sprintLabel}`
            : ""
        }
        title={inspectedModel ? inspectedModel.name : ""}
      >
        {inspectedModel ? (
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-px bg-[var(--border-grid)] border border-[var(--border-grid)]">
              <div className="bg-[var(--bg-silt)] p-4">
                <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--text-limestone)]">
                  FOUNDING COHORT
                </div>
                <div className="mt-1 font-display text-2xl font-semibold text-[var(--accent-brass)]">
                  {inspectedModel.foundingLabel}
                </div>
              </div>
              <div className="bg-[var(--bg-silt)] p-4">
                <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--text-limestone)]">
                  STANDARD RANGE
                </div>
                <div className="mt-1 font-display text-2xl font-semibold text-[var(--text-alabaster)]">
                  {inspectedModel.baseRangeLabel}
                </div>
              </div>
            </div>

            <div>
              <h4 className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--text-limestone)]">
                IDEAL FIT
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-alabaster)]">
                {inspectedModel.idealClient}
              </p>
            </div>

            {/* Day-by-Day Sprint Execution Timeline */}
            <div>
              <h4 className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--accent-brass)]">
                SPRINT EXECUTION TIMELINE ({inspectedModel.sprintLabel})
              </h4>
              <div className="mt-3 border border-[var(--border-grid)] divide-y divide-[var(--border-grid)] bg-[var(--bg-silt)]">
                {SPRINT_TIMELINES[inspectedModel.id].map((slot) => (
                  <div key={slot.days} className="px-4 py-3">
                    <div className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.14em]">
                      <span className="text-[var(--accent-brass)]">
                        {slot.days}
                      </span>
                      <span className="text-[var(--text-alabaster)]">
                        {slot.phase}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-[var(--text-limestone)]">
                      {slot.outcome}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h4 className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--text-limestone)]">
                LOCKED DELIVERABLES
              </h4>
              <ul className="mt-3 divide-y divide-[var(--border-grid)] border border-[var(--border-grid)] bg-[var(--bg-silt)]">
                {inspectedModel.deliverables.map((item, idx) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 px-4 py-3 text-xs leading-relaxed text-[var(--text-alabaster)]"
                  >
                    <span className="font-mono text-[10px] text-[var(--accent-brass)] mt-0.5">
                      0{idx + 1}
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border border-[var(--border-grid)] bg-[var(--bg-silt)] p-4 text-xs leading-relaxed text-[var(--text-limestone)]">
              {MODELS_COPY.commercialNote}
            </div>

            <ArcSplitButton
              onClick={() => {
                acoustics.playClick();
                const targetId = inspectedModel.id;
                setInspectedModel(null);
                selectModelAndJump(targetId);
              }}
              className="w-full justify-between"
            >
              Load {inspectedModel.name} in Configurator
            </ArcSplitButton>
          </div>
        ) : null}
      </ArcSpecDrawer>
    </SectionFrame>
  );
}
