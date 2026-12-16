import { NextResponse } from "next/server";
import { randomBytes } from "node:crypto";
import {
  calculateScopeEstimate,
  formatEur,
  inquirySchema,
} from "@/lib/configurator-math";

export async function POST(request: Request) {
  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  const parsed = inquirySchema.safeParse(rawBody);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: "Validation failed. Check highlighted brief fields.",
        fieldErrors: parsed.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  const data = parsed.data;
  const estimate = calculateScopeEstimate(
    data.modelId,
    data.pricingTier,
    data.addonIds
  );

  const year = new Date().getUTCFullYear();
  const suffix = randomBytes(2).toString("hex").toUpperCase();
  const referenceId = `KMT-${year}-${suffix}`;
  const receivedAt = new Date().toISOString();

  let deliveryMode = "logged";
  const resendKey = process.env.RESEND_API_KEY?.trim();
  const toEmail =
    process.env.INQUIRY_TO_EMAIL?.trim() || "abdallayasser2210@gmail.com";
  const fromEmail =
    process.env.RESEND_FROM_EMAIL?.trim() ||
    "Kemtrid Intake <onboarding@resend.dev>";

  if (resendKey && toEmail) {
    try {
      const totalLabel = estimate.isRange
        ? `${formatEur(estimate.totalMinEur)}–${formatEur(estimate.totalMaxEur)}`
        : formatEur(estimate.totalMinEur);

      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [toEmail],
          reply_to: data.email,
          subject: `[${referenceId}] ${estimate.model.name} (${totalLabel}) — ${data.company}`,
          text: [
            `Reference: ${referenceId}`,
            `Client: ${data.name} (${data.email})`,
            `Company: ${data.company}`,
            `Website: ${data.websiteUrl || "N/A"}`,
            `Timeline: ${data.targetTimeline}`,
            `Model: ${estimate.model.code} — ${estimate.model.name} (${data.pricingTier})`,
            `Add-ons: ${estimate.selectedAddons.map((a) => a.name).join(", ") || "None"}`,
            `Sprint Window: ${estimate.minDays}–${estimate.maxDays} Days`,
            `Estimated Total: ${totalLabel}`,
            `Continuity Retainer (€850/mo): ${data.includeContinuity ? "Yes" : "No"}`,
            "",
            "Project Summary:",
            data.projectSummary,
          ].join("\n"),
        }),
      });

      if (res.ok) {
        deliveryMode = "resend-dispatched";
      }
    } catch (err) {
      console.error("[Kemtrid Inquiry] Resend dispatch error:", err);
    }
  }

  console.info("[Kemtrid Inquiry Logged]", {
    referenceId,
    receivedAt,
    company: data.company,
    modelId: data.modelId,
    pricingTier: data.pricingTier,
    addonIds: data.addonIds,
    totalMinEur: estimate.totalMinEur,
    totalMaxEur: estimate.totalMaxEur,
    minDays: estimate.minDays,
    maxDays: estimate.maxDays,
    deliveryMode,
  });

  return NextResponse.json(
    {
      referenceId,
      deliveryMode,
      receivedAt,
      estimate: {
        modelName: estimate.model.name,
        pricingTier: estimate.pricingTier,
        minDays: estimate.minDays,
        maxDays: estimate.maxDays,
        totalMinEur: estimate.totalMinEur,
        totalMaxEur: estimate.totalMaxEur,
        depositMinEur: estimate.depositMinEur,
        depositMaxEur: estimate.depositMaxEur,
        finalMinEur: estimate.finalMinEur,
        finalMaxEur: estimate.finalMaxEur,
      },
    },
    { status: 201 }
  );
}
