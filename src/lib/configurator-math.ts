import { z } from "zod";

export type ModelId = "model-01" | "model-02" | "model-03";
export type PricingTier = "founding" | "standard";
export type AddonId =
  | "brand-mini-kit"
  | "motion-shader-pack"
  | "headless-cms"
  | "multi-lang-i18n"
  | "auth-db-admin"
  | "ai-workflow";

export interface ProductModelSpec {
  id: ModelId;
  code: string;
  name: string;
  tagline: string;
  sprintMinDays: number;
  sprintMaxDays: number;
  sprintLabel: string;
  baseMinEur: number;
  baseMaxEur: number;
  baseRangeLabel: string;
  foundingEur: number;
  foundingLabel: string;
  idealClient: string;
  deliverablesSummary: string;
  deliverables: string[];
  featured?: boolean;
}

export interface ModularAddonSpec {
  id: AddonId;
  code: string;
  name: string;
  scopeNote: string;
  addedDays: number;
  addedEur: number;
}

export const PRODUCT_MODELS: ProductModelSpec[] = [
  {
    id: "model-01",
    code: "MODEL_01",
    name: "Web Elevation",
    tagline: "High-speed conversion rebuild for existing commercial sites.",
    sprintMinDays: 7,
    sprintMaxDays: 10,
    sprintLabel: "7–10 Days",
    baseMinEur: 2400,
    baseMaxEur: 3800,
    baseRangeLabel: "€2,400–€3,800",
    foundingEur: 1800,
    foundingLabel: "€1,800",
    idealClient:
      "B2B SaaS, agencies, or SMBs with dated, slow, or low-converting websites.",
    deliverablesSummary:
      "Full UX/UI redesign (up to 4 pages), Next.js + Tailwind rebuild, restrained signature motion, Core Web Vitals optimization (95+ Lighthouse target), technical SEO & JSON-LD, analytics setup.",
    deliverables: [
      "Full UX/UI architectural redesign (up to 4 core pages)",
      "Next.js App Router + TypeScript + Tailwind v4 rebuild",
      "Restrained signature motion with reduced-motion fallback",
      "Core Web Vitals optimization (95+ Lighthouse target)",
      "Technical SEO, OpenGraph & JSON-LD schema setup",
      "Privacy-first conversion analytics & event tracking",
    ],
  },
  {
    id: "model-02",
    code: "MODEL_02",
    name: "Brand + Flagship",
    tagline: "Complete visual identity paired with a flagship web system.",
    sprintMinDays: 14,
    sprintMaxDays: 21,
    sprintLabel: "14–21 Days",
    baseMinEur: 4800,
    baseMaxEur: 7500,
    baseRangeLabel: "€4,800–€7,500",
    foundingEur: 3500,
    foundingLabel: "€3,500",
    idealClient:
      "Seed startups, new ventures, or companies rebranding from scratch.",
    deliverablesSummary:
      "Everything in Model 01 + complete visual identity (monogram, wordmark, color/type tokens, Figma/Canva brand kit, OG social assets), up to 7 pages, interactive proof/configurator section, headless CMS, conversion copywriting.",
    deliverables: [
      "Everything included in Model 01 — Web Elevation",
      "Complete visual identity (monogram, wordmark, color & type tokens)",
      "Figma / Canva reusable brand kit & OG social asset suite",
      "Up to 7 bespoke editorial & product pages",
      "Interactive proof, telemetry, or scope configurator module",
      "Headless CMS setup + zero-fluff conversion copywriting",
    ],
    featured: true,
  },
  {
    id: "model-03",
    code: "MODEL_03",
    name: "Modular App / MVP",
    tagline: "Production-grade SaaS or internal operations product built to ship.",
    sprintMinDays: 21,
    sprintMaxDays: 30,
    sprintLabel: "21–30 Days",
    baseMinEur: 7500,
    baseMaxEur: 12500,
    baseRangeLabel: "€7,500–€12,500",
    foundingEur: 5500,
    foundingLabel: "€5,500",
    idealClient:
      "Founders & ops teams launching a shippable SaaS or internal web product.",
    deliverablesSummary:
      "Product UI/UX design system, full-stack Next.js/TypeScript architecture, auth & role-based access, PostgreSQL/Supabase schema, up to 3 core workflows, Stripe/payment integration, CI/CD deployment + 14-day stabilization.",
    deliverables: [
      "Product UI/UX design system & strict component library",
      "Full-stack Next.js + TypeScript App Router architecture",
      "Authentication & role-based access control (RBAC)",
      "PostgreSQL / Supabase schema with row-level security",
      "Up to 3 end-to-end core product workflows",
      "Stripe billing / payment webhooks + CI/CD + 14-day stabilization",
    ],
  },
];

export const MODULAR_ADDONS: ModularAddonSpec[] = [
  {
    id: "brand-mini-kit",
    code: "ADD_01",
    name: "Brand Identity Mini-Kit",
    scopeNote: "Mark, palette, typography, Canva templates",
    addedDays: 4,
    addedEur: 900,
  },
  {
    id: "motion-shader-pack",
    code: "ADD_02",
    name: "Signature Motion & Shader Pack",
    scopeNote: "WebGL backdrop, scroll choreography",
    addedDays: 3,
    addedEur: 750,
  },
  {
    id: "headless-cms",
    code: "ADD_03",
    name: "Headless CMS & Editorial Engine",
    scopeNote: "Sanity / Payload / MDX blog + case studies",
    addedDays: 3,
    addedEur: 650,
  },
  {
    id: "multi-lang-i18n",
    code: "ADD_04",
    name: "Multi-Language i18n",
    scopeNote: "EN/DE or EN/AR with full RTL layout support",
    addedDays: 4,
    addedEur: 900,
  },
  {
    id: "auth-db-admin",
    code: "ADD_05",
    name: "Auth, Database & Admin Portal",
    scopeNote: "Supabase/Postgres + protected dashboards",
    addedDays: 6,
    addedEur: 1500,
  },
  {
    id: "ai-workflow",
    code: "ADD_06",
    name: "AI Workflow Integration",
    scopeNote: "Automated lead triage, RAG search, or LLM APIs",
    addedDays: 5,
    addedEur: 1400,
  },
];

export interface ScopeEstimate {
  model: ProductModelSpec;
  pricingTier: PricingTier;
  selectedAddons: ModularAddonSpec[];
  minDays: number;
  maxDays: number;
  baseMinEur: number;
  baseMaxEur: number;
  addonsDays: number;
  addonsEur: number;
  totalMinEur: number;
  totalMaxEur: number;
  depositMinEur: number;
  depositMaxEur: number;
  finalMinEur: number;
  finalMaxEur: number;
  isRange: boolean;
  itemizedDeliverables: string[];
}

export function getModelById(modelId: ModelId): ProductModelSpec {
  return (
    PRODUCT_MODELS.find((m) => m.id === modelId) ?? PRODUCT_MODELS[0]
  );
}

export function calculateScopeEstimate(
  modelId: ModelId,
  pricingTier: PricingTier,
  selectedAddonIds: AddonId[]
): ScopeEstimate {
  const model = getModelById(modelId);
  const uniqueIds = Array.from(new Set(selectedAddonIds));
  const selectedAddons = MODULAR_ADDONS.filter((addon) =>
    uniqueIds.includes(addon.id)
  );

  const addonsDays = selectedAddons.reduce(
    (sum, item) => sum + item.addedDays,
    0
  );
  const addonsEur = selectedAddons.reduce(
    (sum, item) => sum + item.addedEur,
    0
  );

  const baseMinEur =
    pricingTier === "founding" ? model.foundingEur : model.baseMinEur;
  const baseMaxEur =
    pricingTier === "founding" ? model.foundingEur : model.baseMaxEur;

  const totalMinEur = baseMinEur + addonsEur;
  const totalMaxEur = baseMaxEur + addonsEur;

  const depositMinEur = Math.round(totalMinEur * 0.5);
  const depositMaxEur = Math.round(totalMaxEur * 0.5);
  const finalMinEur = totalMinEur - depositMinEur;
  const finalMaxEur = totalMaxEur - depositMaxEur;

  const itemizedDeliverables = [
    ...model.deliverables,
    ...selectedAddons.map(
      (addon) => `${addon.name} (${addon.scopeNote})`
    ),
  ];

  return {
    model,
    pricingTier,
    selectedAddons,
    minDays: model.sprintMinDays + addonsDays,
    maxDays: model.sprintMaxDays + addonsDays,
    baseMinEur,
    baseMaxEur,
    addonsDays,
    addonsEur,
    totalMinEur,
    totalMaxEur,
    depositMinEur,
    depositMaxEur,
    finalMinEur,
    finalMaxEur,
    isRange: pricingTier === "standard" && totalMinEur !== totalMaxEur,
    itemizedDeliverables,
  };
}

export function formatEur(amount: number): string {
  return `€${amount.toLocaleString("en-US")}`;
}

export const inquirySchema = z.object({
  modelId: z.enum(["model-01", "model-02", "model-03"]),
  pricingTier: z.enum(["founding", "standard"]),
  addonIds: z.array(
    z.enum([
      "brand-mini-kit",
      "motion-shader-pack",
      "headless-cms",
      "multi-lang-i18n",
      "auth-db-admin",
      "ai-workflow",
    ])
  ),
  includeContinuity: z.boolean(),
  name: z
    .string()
    .trim()
    .min(2, "Enter your full name (minimum 2 characters).")
    .max(80, "Name must be 80 characters or fewer."),
  email: z
    .string()
    .trim()
    .email("Enter a valid work email address."),
  company: z
    .string()
    .trim()
    .min(2, "Enter your company or venture name.")
    .max(100, "Company name must be 100 characters or fewer."),
  websiteUrl: z
    .string()
    .trim()
    .max(200, "URL must be 200 characters or fewer.")
    .refine(
      (val) =>
        val === "" ||
        /^https?:\/\/.+\..+/i.test(val) ||
        /^[a-z0-9.-]+\.[a-z]{2,}/i.test(val),
      "Enter a valid domain or URL (or leave blank for a new venture)."
    ),
  targetTimeline: z.enum([
    "immediate-sprint",
    "this-month",
    "next-quarter",
  ]),
  projectSummary: z
    .string()
    .trim()
    .min(16, "Provide at least 16 characters describing your scope or bottlenecks.")
    .max(1500, "Summary must be 1,500 characters or fewer."),
});

export type InquiryPayload = z.infer<typeof inquirySchema>;
