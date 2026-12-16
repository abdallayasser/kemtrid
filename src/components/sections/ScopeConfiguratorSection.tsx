"use client";

import { useEffect, useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Check, CheckCircle2, Plus, RotateCcw } from "lucide-react";
import { SectionFrame } from "@/components/layout/GridShell";
import { RollingCounter } from "@/components/motion/RollingCounter";
import { TextEffect } from "@/components/motion/TextEffect";
import { useConfigurator } from "@/components/providers/ConfiguratorProvider";
import {
  ArcRadioCard,
  ArcSegmentedToggle,
  ArcSplitButton,
} from "@/components/ui/arc-primitives";
import { CONFIGURATOR_COPY, SITE_META } from "@/content/site-copy";
import { acoustics } from "@/lib/acoustics";
import {
  formatEur,
  inquirySchema,
  MODULAR_ADDONS,
  PRODUCT_MODELS,
  type InquiryPayload,
} from "@/lib/configurator-math";
import { cn } from "@/lib/utils";

interface SubmissionSuccess {
  referenceId: string;
  deliveryMode: string;
  receivedAt: string;
  estimate: {
    modelName: string;
    pricingTier: string;
    minDays: number;
    maxDays: number;
    totalMinEur: number;
    totalMaxEur: number;
    depositMinEur: number;
    depositMaxEur: number;
    finalMinEur: number;
    finalMaxEur: number;
  };
}

export function ScopeConfiguratorSection() {
  const {
    modelId,
    setModelId,
    pricingTier,
    setPricingTier,
    selectedAddonIds,
    toggleAddon,
    setSelectedAddonIds,
    estimate,
  } = useConfigurator();

  const [submitError, setSubmitError] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<SubmissionSuccess | null>(
    null
  );

  const {
    register,
    handleSubmit,
    setValue,
    control,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<InquiryPayload>({
    resolver: zodResolver(inquirySchema),
    defaultValues: {
      modelId,
      pricingTier,
      addonIds: selectedAddonIds,
      includeContinuity: false,
      name: "",
      email: "",
      company: "",
      websiteUrl: "",
      targetTimeline: "immediate-sprint",
      projectSummary: "",
    },
  });

  // Sync context state into react-hook-form payload
  useEffect(() => {
    setValue("modelId", modelId);
  }, [modelId, setValue]);

  useEffect(() => {
    setValue("pricingTier", pricingTier);
  }, [pricingTier, setValue]);

  useEffect(() => {
    setValue("addonIds", selectedAddonIds);
  }, [selectedAddonIds, setValue]);

  const includeContinuity = useWatch({ control, name: "includeContinuity" });

  const onSubmit = async (values: InquiryPayload) => {
    setSubmitError(null);
    try {
      const response = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const json = await response.json();
      if (!response.ok) {
        setSubmitError(
          json?.error || "Unable to submit brief. Verify your fields and retry."
        );
        return;
      }
      acoustics.playConfirm();
      setConfirmation(json as SubmissionSuccess);
    } catch {
      setSubmitError("Network error submitting your brief. Please try again.");
    }
  };

  const resetConfigurator = () => {
    setConfirmation(null);
    setSubmitError(null);
    setSelectedAddonIds([]);
    reset({
      modelId,
      pricingTier,
      addonIds: [],
      includeContinuity: false,
      name: "",
      email: "",
      company: "",
      websiteUrl: "",
      targetTimeline: "immediate-sprint",
      projectSummary: "",
    });
  };

  return (
    <SectionFrame
      id="scope"
      eyebrow={CONFIGURATOR_COPY.eyebrow}
      sectionIndex="06"
      blueprintSpec="Zod + RHF · Live EUR State Machine"
    >
      {/* Header Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12 items-end">
        <div className="lg:col-span-7">
          <h2 className="font-display text-3xl sm:text-5xl lg:text-[54px] font-semibold tracking-[-0.035em] leading-[1.02] text-[var(--text-alabaster)]">
            <TextEffect as="span">{CONFIGURATOR_COPY.titleLead}</TextEffect>{" "}
            <span className="font-serif italic font-normal text-brass-sheen">
              {CONFIGURATOR_COPY.titleAccent}
            </span>
          </h2>
        </div>
        <div className="lg:col-span-5">
          <p className="text-sm sm:text-base leading-relaxed text-[var(--text-limestone)]">
            {CONFIGURATOR_COPY.subtitle}
          </p>
        </div>
      </div>

      {/* Main Two-Column Configurator Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* LEFT COLUMN: Step 1 (Base Model) + Step 2 (Add-ons) + Step 3 (Brief Form) */}
        <div className="lg:col-span-7 space-y-10">
          {/* STEP 1: BASE MODEL & PRICING TIER */}
          <div className="optical-border-card border border-[var(--border-grid)] bg-[var(--bg-silt)] p-5 sm:p-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[var(--border-grid)]">
              <div>
                <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--accent-brass)]">
                  STEP 01 // BASE ARCHITECTURAL MODEL
                </div>
                <h3 className="mt-1 font-display text-xl font-semibold text-[var(--text-alabaster)]">
                  Choose Engineering Foundation
                </h3>
              </div>

              <ArcSegmentedToggle
                layoutId="configurator-pricing-tier"
                ariaLabel="Configurator pricing tier"
                value={pricingTier}
                onChange={setPricingTier}
                options={[
                  { value: "founding", label: "Founding Cohort" },
                  { value: "standard", label: "Standard Range" },
                ]}
              />
            </div>

            <div
              role="radiogroup"
              aria-label="Select Kemtrid base model"
              className="mt-5 space-y-3"
            >
              {PRODUCT_MODELS.map((model) => (
                <ArcRadioCard
                  key={model.id}
                  selected={modelId === model.id}
                  onSelect={() => setModelId(model.id)}
                  code={model.code}
                  title={model.name}
                  meta={model.sprintLabel}
                  priceLabel={
                    pricingTier === "founding"
                      ? model.foundingLabel
                      : model.baseRangeLabel
                  }
                  description={model.idealClient}
                />
              ))}
            </div>
          </div>

          {/* STEP 2: MODULAR ADD-ONS */}
          <div className="optical-border-card border border-[var(--border-grid)] bg-[var(--bg-silt)] p-5 sm:p-6">
            <div className="flex items-center justify-between gap-4 pb-5 border-b border-[var(--border-grid)]">
              <div>
                <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--accent-brass)]">
                  STEP 02 // MODULAR CAPABILITIES
                </div>
                <h3 className="mt-1 font-display text-xl font-semibold text-[var(--text-alabaster)]">
                  Attach Optional Modules ({selectedAddonIds.length}/6)
                </h3>
              </div>
              {selectedAddonIds.length > 0 ? (
                <button
                  type="button"
                  onClick={() => setSelectedAddonIds([])}
                  className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--text-limestone)] hover:text-[var(--accent-brass)] cursor-pointer"
                >
                  Clear All
                </button>
              ) : null}
            </div>

            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {MODULAR_ADDONS.map((addon) => {
                const active = selectedAddonIds.includes(addon.id);
                return (
                  <button
                    key={addon.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => {
                      acoustics.playClick();
                      toggleAddon(addon.id);
                    }}
                    className={cn(
                      "optical-border-card text-left border p-4 transition-colors duration-150 cursor-pointer flex flex-col justify-between gap-3",
                      active
                        ? "border-[var(--accent-brass)] bg-[var(--bg-silt-elevated)]"
                        : "border-[var(--border-grid)] bg-[var(--bg-obsidian)] hover:border-[var(--border-grid-strong)]"
                    )}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--text-limestone)]">
                          {addon.code}
                        </span>
                        <div className="mt-1 font-display text-sm font-semibold text-[var(--text-alabaster)]">
                          {addon.name}
                        </div>
                      </div>
                      <span
                        aria-hidden="true"
                        className={cn(
                          "h-5 w-5 shrink-0 border flex items-center justify-center",
                          active
                            ? "border-[var(--accent-brass)] bg-[var(--accent-brass)] text-[var(--bg-obsidian)]"
                            : "border-[var(--border-grid-strong)] text-[var(--text-limestone)]"
                        )}
                      >
                        {active ? (
                          <Check className="h-3.5 w-3.5 stroke-[2.5]" />
                        ) : (
                          <Plus className="h-3.5 w-3.5" />
                        )}
                      </span>
                    </div>

                    <p className="text-xs leading-relaxed text-[var(--text-limestone)]">
                      {addon.scopeNote}
                    </p>

                    <div className="flex items-center justify-between border-t border-[var(--border-grid)] pt-2.5 font-mono text-[11px] tabular-nums-strict">
                      <span className="text-[var(--text-limestone)]">
                        +{addon.addedDays} days
                      </span>
                      <span className="text-[var(--accent-brass)] font-semibold">
                        +{formatEur(addon.addedEur)}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* STEP 3: PROJECT BRIEF & SUBMISSION */}
          <div className="border border-[var(--border-grid)] bg-[var(--bg-silt)] p-5 sm:p-6">
            <div className="pb-5 border-b border-[var(--border-grid)]">
              <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--accent-brass)]">
                STEP 03 // SPRINT BRIEF INTAKE
              </div>
              <h3 className="mt-1 font-display text-xl font-semibold text-[var(--text-alabaster)]">
                Lock Your Sprint Window
              </h3>
            </div>

            {confirmation ? (
              <div
                data-testid="inquiry-confirmation"
                className="mt-6 border border-[var(--accent-brass)] bg-[var(--bg-obsidian)] p-6 space-y-5"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="h-6 w-6 text-[var(--accent-brass)] shrink-0" />
                    <div>
                      <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--accent-brass)]">
                        DOSSIER LOGGED // {confirmation.referenceId}
                      </div>
                      <h4 className="mt-1 font-display text-xl font-semibold text-[var(--text-alabaster)]">
                        Scope Brief Received
                      </h4>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={resetConfigurator}
                    className="inline-flex items-center gap-1.5 border border-[var(--border-grid)] px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--text-limestone)] hover:text-[var(--text-alabaster)] cursor-pointer"
                  >
                    <RotateCcw className="h-3 w-3" />
                    New Brief
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-px bg-[var(--border-grid)] border border-[var(--border-grid)]">
                  <div className="bg-[var(--bg-silt)] p-3.5">
                    <div className="font-mono text-[10px] text-[var(--text-limestone)]">
                      MODEL
                    </div>
                    <div className="mt-1 font-mono text-xs text-[var(--text-alabaster)]">
                      {confirmation.estimate.modelName}
                    </div>
                  </div>
                  <div className="bg-[var(--bg-silt)] p-3.5">
                    <div className="font-mono text-[10px] text-[var(--text-limestone)]">
                      SPRINT WINDOW
                    </div>
                    <div className="mt-1 font-mono text-xs text-[var(--text-alabaster)]">
                      {confirmation.estimate.minDays}–
                      {confirmation.estimate.maxDays} Days
                    </div>
                  </div>
                  <div className="bg-[var(--bg-silt)] p-3.5">
                    <div className="font-mono text-[10px] text-[var(--text-limestone)]">
                      VERIFIED INVESTMENT
                    </div>
                    <div className="mt-1 font-mono text-xs font-semibold text-[var(--accent-brass)]">
                      {confirmation.estimate.totalMinEur ===
                      confirmation.estimate.totalMaxEur
                        ? formatEur(confirmation.estimate.totalMinEur)
                        : `${formatEur(confirmation.estimate.totalMinEur)}–${formatEur(confirmation.estimate.totalMaxEur)}`}
                    </div>
                  </div>
                </div>

                <p className="text-xs leading-relaxed text-[var(--text-limestone)]">
                  Your architectural configuration has been locked under{" "}
                  <span className="text-[var(--text-alabaster)] font-mono">
                    {confirmation.referenceId}
                  </span>
                  . Expect a written technical diagnostic and sprint start-date
                  confirmation within 24 business hours.
                </p>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit(onSubmit)}
                noValidate
                className="mt-6 space-y-5"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="brief-name"
                      className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--text-limestone)] mb-2"
                    >
                      Full Name *
                    </label>
                    <input
                      id="brief-name"
                      type="text"
                      placeholder="Nadia Mansour"
                      {...register("name")}
                      className="w-full border border-[var(--border-grid)] bg-[var(--bg-obsidian)] px-3.5 py-2.5 text-sm text-[var(--text-alabaster)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-brass)] focus:outline-none"
                    />
                    {errors.name ? (
                      <p className="mt-1.5 font-mono text-[11px] text-[var(--status-legacy)]">
                        {errors.name.message}
                      </p>
                    ) : null}
                  </div>

                  <div>
                    <label
                      htmlFor="brief-email"
                      className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--text-limestone)] mb-2"
                    >
                      Work Email *
                    </label>
                    <input
                      id="brief-email"
                      type="email"
                      placeholder="nadia@meridianfreight.eu"
                      {...register("email")}
                      className="w-full border border-[var(--border-grid)] bg-[var(--bg-obsidian)] px-3.5 py-2.5 text-sm text-[var(--text-alabaster)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-brass)] focus:outline-none"
                    />
                    {errors.email ? (
                      <p className="mt-1.5 font-mono text-[11px] text-[var(--status-legacy)]">
                        {errors.email.message}
                      </p>
                    ) : null}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="brief-company"
                      className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--text-limestone)] mb-2"
                    >
                      Company / Venture *
                    </label>
                    <input
                      id="brief-company"
                      type="text"
                      placeholder="Meridian Freight GmbH"
                      {...register("company")}
                      className="w-full border border-[var(--border-grid)] bg-[var(--bg-obsidian)] px-3.5 py-2.5 text-sm text-[var(--text-alabaster)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-brass)] focus:outline-none"
                    />
                    {errors.company ? (
                      <p className="mt-1.5 font-mono text-[11px] text-[var(--status-legacy)]">
                        {errors.company.message}
                      </p>
                    ) : null}
                  </div>

                  <div>
                    <label
                      htmlFor="brief-url"
                      className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--text-limestone)] mb-2"
                    >
                      Current Website (Optional)
                    </label>
                    <input
                      id="brief-url"
                      type="url"
                      placeholder="https://meridianfreight.eu"
                      {...register("websiteUrl")}
                      className="w-full border border-[var(--border-grid)] bg-[var(--bg-obsidian)] px-3.5 py-2.5 text-sm text-[var(--text-alabaster)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-brass)] focus:outline-none"
                    />
                    {errors.websiteUrl ? (
                      <p className="mt-1.5 font-mono text-[11px] text-[var(--status-legacy)]">
                        {errors.websiteUrl.message}
                      </p>
                    ) : null}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="brief-timeline"
                    className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--text-limestone)] mb-2"
                  >
                    Target Sprint Start
                  </label>
                  <select
                    id="brief-timeline"
                    {...register("targetTimeline")}
                    className="w-full border border-[var(--border-grid)] bg-[var(--bg-obsidian)] px-3.5 py-2.5 text-sm text-[var(--text-alabaster)] focus:border-[var(--accent-brass)] focus:outline-none"
                  >
                    <option value="immediate-sprint">
                      Immediate (Next available Founding Cohort slot)
                    </option>
                    <option value="this-month">Within 30 days</option>
                    <option value="next-quarter">Next quarter planning</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="brief-summary"
                    className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--text-limestone)] mb-2"
                  >
                    Scope Context &amp; Core Bottleneck *
                  </label>
                  <textarea
                    id="brief-summary"
                    rows={4}
                    placeholder="Outline your current conversion/speed bottlenecks, target product workflows, or launch deadline..."
                    {...register("projectSummary")}
                    className="w-full border border-[var(--border-grid)] bg-[var(--bg-obsidian)] px-3.5 py-2.5 text-sm text-[var(--text-alabaster)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-brass)] focus:outline-none"
                  />
                  {errors.projectSummary ? (
                    <p className="mt-1.5 font-mono text-[11px] text-[var(--status-legacy)]">
                      {errors.projectSummary.message}
                    </p>
                  ) : null}
                </div>

                {/* Optional Continuity Retainer Toggle */}
                <label className="flex items-start gap-3 border border-[var(--border-grid)] bg-[var(--bg-obsidian)] p-4 cursor-pointer">
                  <input
                    type="checkbox"
                    {...register("includeContinuity")}
                    className="mt-1 h-4 w-4 accent-[#C8A464]"
                  />
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-xs font-medium uppercase tracking-[0.12em] text-[var(--text-alabaster)]">
                        Include {SITE_META.continuity.name}
                      </span>
                      <span className="font-mono text-xs font-semibold text-[var(--accent-brass)]">
                        {SITE_META.continuity.priceLabel}
                      </span>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--text-limestone)]">
                      {SITE_META.continuity.description}
                    </p>
                  </div>
                </label>

                {submitError ? (
                  <div
                    role="alert"
                    className="border border-[var(--status-legacy)] bg-[var(--status-legacy)]/10 px-4 py-3 font-mono text-xs text-[var(--text-alabaster)]"
                  >
                    {submitError}
                  </div>
                ) : null}

                <ArcSplitButton
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full justify-between"
                >
                  {isSubmitting
                    ? "Validating & Logging Dossier..."
                    : "Submit Scope Brief & Lock Start Date"}
                </ArcSplitButton>
              </form>
            )}
          </div>
        </div>

        {/* RIGHT COLUMN: Sticky Live Investment Ledger */}
        <aside className="optical-border-card lg:col-span-5 lg:sticky lg:top-24 border border-[var(--border-grid)] bg-[var(--bg-silt)]">
          <div className="flex items-center justify-between border-b border-[var(--border-grid)] bg-[var(--bg-obsidian)] px-5 py-4">
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--accent-brass)]">
              LIVE INVESTMENT LEDGER
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--text-limestone)]">
              {estimate.pricingTier === "founding"
                ? "FOUNDING COHORT"
                : "STANDARD RANGE"}
            </span>
          </div>

          <div className="p-5 sm:p-6 space-y-6">
            {/* Total Investment + Sprint Window */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-[var(--border-grid)] border border-[var(--border-grid)]">
              <div className="bg-[var(--bg-obsidian)] p-4">
                <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--text-limestone)]">
                  ESTIMATED INVESTMENT
                </div>
                <div
                  data-testid="ledger-total-eur"
                  className="mt-2 font-display text-2xl sm:text-3xl font-semibold tracking-[-0.03em] text-[var(--text-alabaster)] tabular-nums-strict"
                >
                  <RollingCounter value={estimate.totalMinEur} prefix="€" />
                  {estimate.isRange ? (
                    <>
                      –
                      <RollingCounter value={estimate.totalMaxEur} prefix="€" />
                    </>
                  ) : null}
                </div>
                {includeContinuity ? (
                  <div className="mt-1 font-mono text-[10px] text-[var(--accent-brass)]">
                    + €850/mo post-launch Continuity
                  </div>
                ) : null}
              </div>

              <div className="bg-[var(--bg-obsidian)] p-4">
                <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--text-limestone)]">
                  SPRINT WINDOW
                </div>
                <div
                  data-testid="ledger-total-days"
                  className="mt-2 font-display text-2xl sm:text-3xl font-semibold tracking-[-0.03em] text-[var(--accent-brass)] tabular-nums-strict"
                >
                  <RollingCounter value={estimate.minDays} />–
                  <RollingCounter value={estimate.maxDays} suffix=" Days" />
                </div>
                <div className="mt-1 font-mono text-[10px] text-[var(--text-limestone)]">
                  +{estimate.addonsDays}d from {estimate.selectedAddons.length}{" "}
                  add-on{estimate.selectedAddons.length === 1 ? "" : "s"}
                </div>
              </div>
            </div>

            {/* 50/50 Payment Schedule */}
            <div className="border border-[var(--border-grid)] bg-[var(--bg-obsidian)] p-4 space-y-3">
              <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--text-limestone)]">
                50 / 50 MILESTONE SCHEDULE
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-[var(--text-limestone)]">
                  50% Deposit (Locks Sprint Start)
                </span>
                <span
                  data-testid="ledger-deposit-eur"
                  className="font-mono font-semibold text-[var(--text-alabaster)] tabular-nums-strict"
                >
                  {estimate.isRange
                    ? `${formatEur(estimate.depositMinEur)}–${formatEur(estimate.depositMaxEur)}`
                    : formatEur(estimate.depositMinEur)}
                </span>
              </div>
              <div className="h-px bg-[var(--border-grid)]" />
              <div className="flex items-center justify-between text-xs">
                <span className="text-[var(--text-limestone)]">
                  50% Staging Sign-Off (Repo + DNS)
                </span>
                <span
                  data-testid="ledger-final-eur"
                  className="font-mono font-semibold text-[var(--accent-brass)] tabular-nums-strict"
                >
                  {estimate.isRange
                    ? `${formatEur(estimate.finalMinEur)}–${formatEur(estimate.finalMaxEur)}`
                    : formatEur(estimate.finalMinEur)}
                </span>
              </div>
            </div>

            {/* Selected Base + Add-On Line Items */}
            <div>
              <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--text-limestone)] mb-3">
                ITEMIZED CONFIGURATION ({estimate.model.code})
              </div>
              <div className="border border-[var(--border-grid)] divide-y divide-[var(--border-grid)] bg-[var(--bg-obsidian)]">
                <div className="flex items-center justify-between px-4 py-3 text-xs">
                  <div>
                    <div className="font-medium text-[var(--text-alabaster)]">
                      {estimate.model.name}
                    </div>
                    <div className="font-mono text-[10px] text-[var(--text-limestone)]">
                      Base Sprint: {estimate.model.sprintLabel}
                    </div>
                  </div>
                  <span className="font-mono text-[var(--text-alabaster)] tabular-nums-strict">
                    {estimate.isRange
                      ? `${formatEur(estimate.baseMinEur)}–${formatEur(estimate.baseMaxEur)}`
                      : formatEur(estimate.baseMinEur)}
                  </span>
                </div>

                {estimate.selectedAddons.map((addon) => (
                  <div
                    key={addon.id}
                    className="flex items-center justify-between px-4 py-2.5 text-xs"
                  >
                    <div>
                      <div className="text-[var(--text-alabaster)]">
                        + {addon.name}
                      </div>
                      <div className="font-mono text-[10px] text-[var(--text-limestone)]">
                        +{addon.addedDays} days
                      </div>
                    </div>
                    <span className="font-mono text-[var(--accent-brass)] tabular-nums-strict">
                      +{formatEur(addon.addedEur)}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Deliverable Checklist */}
            <div>
              <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--text-limestone)] mb-2.5">
                INCLUDED DELIVERABLES ({estimate.itemizedDeliverables.length})
              </div>
              <ul className="space-y-2 max-h-52 overflow-y-auto pr-1">
                {estimate.itemizedDeliverables.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-xs leading-relaxed text-[var(--text-limestone)]"
                  >
                    <Check className="h-3.5 w-3.5 shrink-0 mt-0.5 text-[var(--accent-brass)]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-[var(--border-grid)] pt-4 font-mono text-[10px] leading-relaxed text-[var(--text-limestone)]">
              {SITE_META.commercialTerms}
            </div>
          </div>
        </aside>
      </div>
    </SectionFrame>
  );
}
