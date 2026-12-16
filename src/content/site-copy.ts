export const SITE_META = {
  brandName: "KEMTRID",
  domain: "kemtrid.studio",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "abdallayasser2210@gmail.com",
  location: "Berlin / Zurich · Remote EU & Global",
  bookingUrl: process.env.NEXT_PUBLIC_BOOKING_URL || "#scope",
  foundingBadge: "FOUNDING COHORT // 3 SLOTS OPEN",
  currency: "EUR",
  commercialTerms:
    "50% deposit to lock sprint start date; 50% upon staging sign-off before repository transfer and DNS cutover. Includes 2 structured async review rounds per milestone (Design Sign-Off & Staging QA).",
  continuity: {
    name: "Kemtrid Continuity",
    priceLabel: "€850/mo",
    priceEur: 850,
    description:
      "Up to 2 async feature/design requests per month, dependency/security updates, and conversion A/B experiments.",
  },
} as const;

export const NAV_SECTIONS = [
  { id: "overview", index: "01", label: "Overview", href: "#overview" },
  { id: "elevation", index: "02", label: "Elevation", href: "#elevation" },
  { id: "models", index: "03", label: "Models", href: "#models" },
  { id: "telemetry", index: "04", label: "Telemetry", href: "#telemetry" },
  { id: "process", index: "05", label: "Process", href: "#process" },
  { id: "scope", index: "06", label: "Scope", href: "#scope" },
  { id: "contact", index: "07", label: "Monolith", href: "#contact" },
] as const;

export const HERO_COPY = {
  eyebrow: "SEC_01 // MODULAR ENGINEERING STUDIO",
  headlineLead: "Precision Web Elevation &",
  headlineAccent: "Shippable Software",
  headlineTail: "Models.",
  subheadline:
    "Kemtrid replaces open-ended agency retainers with fixed-sprint architectural engineering. We rebuild slow websites, forge durable brand systems, and ship full-stack MVPs on deterministic timelines.",
  primaryCta: "Configure Your Sprint",
  secondaryCta: "Inspect Elevation Proof",
  telemetryStrip: [
    { label: "DELIVERY SYSTEM", value: "FIXED-SCOPE SPRINTS (7–30 DAYS)" },
    { label: "PERFORMANCE FLOOR", value: "95+ LIGHTHOUSE · <1.0s LCP" },
    { label: "OWNERSHIP", value: "100% REPO + DESIGN TOKENS" },
    { label: "AVAILABILITY", value: "FOUNDING COHORT // 3 SLOTS OPEN" },
  ],
} as const;

export const ELEVATION_COPY = {
  eyebrow: "SEC_02 // BEFORE & AFTER PROOF",
  titleLead: "Contrast between template noise and",
  titleAccent: "engineered clarity.",
  subtitle:
    "Drag the architectural divider across three live DOM builds. Every legacy bottleneck—bloated scripts, weak hierarchy, fragmented conversion paths—is replaced with measurable speed and authority.",
} as const;

export const MODELS_COPY = {
  eyebrow: "SEC_03 // PRODUCTIZED MODELS",
  titleLead: "Three fixed-scope models.",
  titleAccent: "Zero hourly billing.",
  subtitle:
    "Select a verified engineering baseline. Toggle between Standard Range and Founding Cohort rates to inspect exact EUR investment and sprint windows.",
  foundingBadge: "FOUNDING COHORT // 3 SLOTS OPEN",
  commercialNote:
    "50% deposit to lock sprint start date; 50% upon staging sign-off before repository transfer and DNS cutover. Includes 2 structured async review rounds per milestone (Design Sign-Off & Staging QA).",
} as const;

export const TELEMETRY_COPY = {
  eyebrow: "SEC_04 // PERFORMANCE TELEMETRY",
  titleLead: "Benchmarked speed,",
  titleAccent: "conversion-tested",
  titleTail: "architecture.",
  subtitle:
    "Aesthetic craft fails if pages stall on mobile networks. Every Kemtrid deployment is audited against Core Web Vitals, accessibility compliance, and pipeline capture deltas before cutover.",
  headlineMetrics: [
    {
      id: "lcp-delta",
      label: "MEDIAN LCP REDUCTION",
      numericValue: 81,
      prefix: "-",
      suffix: "%",
      detail: "4.3s legacy median reduced to 0.8s edge-rendered",
    },
    {
      id: "lighthouse-score",
      label: "LIGHTHOUSE PERFORMANCE",
      numericValue: 99,
      prefix: "",
      suffix: "/100",
      detail: "Zero render-blocking scripts, strict font subsetting",
    },
    {
      id: "conversion-lift",
      label: "QUALIFIED INTAKE DELTA",
      numericValue: 2.4,
      decimals: 1,
      prefix: "+",
      suffix: "×",
      detail: "Measured across 90-day post-cutover B2B funnels",
    },
  ],
} as const;

export const PROCESS_COPY = {
  eyebrow: "SEC_05 // EXECUTION ARCHITECTURE",
  titleLead: "Four gated milestones from",
  titleAccent: "brief to cutover.",
  subtitle:
    "No weekly status theater. Work advances through locked architectural gates with two structured async review rounds—Design Sign-Off and Staging QA.",
  steps: [
    {
      step: "01",
      phase: "DAYS 01–02 // DIAGNOSTIC & LOCK",
      title: "Architecture & Token Spec",
      description:
        "50% deposit locks your sprint start date. We audit current telemetry, finalize copy hierarchy, and lock color, typography, and component tokens in a shared spec.",
      artifact: "Architecture Spec + Repo Init",
    },
    {
      step: "02",
      phase: "DAYS 03–06 // DESIGN SYSTEM",
      title: "High-Contrast UI & Review 01",
      description:
        "Core screens and responsive layouts are built directly against production grid constraints. You complete Structured Async Review 01 (Design Sign-Off) via annotated staging link.",
      artifact: "Interactive Staging UI + Review 01",
    },
    {
      step: "03",
      phase: "DAYS 07–N // FULL-STACK BUILD",
      title: "Engineering, Motion & Data",
      description:
        "Production Next.js TypeScript code, restrained motion choreography, schema/API routes, technical SEO JSON-LD, and Lighthouse optimization are wired and benchmarked.",
      artifact: "Production Candidate + CWV Audit",
    },
    {
      step: "04",
      phase: "CUTOVER // HANDOVER",
      title: "Staging QA & Repo Transfer",
      description:
        "You complete Structured Async Review 02 (Staging QA). Upon sign-off and final 50% settlement, full Git repository ownership, design files, and DNS cutover are executed.",
      artifact: "Full Repo + DNS Cutover",
    },
  ],
  faq: [
    {
      question: "How do payments and milestones work?",
      answer:
        "50% deposit to lock sprint start date; 50% upon staging sign-off before repository transfer and DNS cutover. Includes 2 structured async review rounds per milestone (Design Sign-Off & Staging QA).",
    },
    {
      question: "Who owns the source code, design tokens, and brand files?",
      answer:
        "You own 100% of the intellectual property, GitHub repository, Figma/Canva brand assets, and deployment configuration immediately upon final settlement.",
    },
    {
      question: "What happens after launch if we need ongoing iteration?",
      answer:
        "You can add Kemtrid Continuity (€850/mo) for up to 2 async feature/design requests per month, dependency and security updates, and conversion A/B experiments—or pause anytime.",
    },
    {
      question: "Why is the Founding Cohort rate lower than Standard Range?",
      answer:
        "Founding Cohort slots (3 open) lock fixed launch pricing in exchange for a concise technical case study and verified performance telemetry post-launch.",
    },
  ],
} as const;

export const CONFIGURATOR_COPY = {
  eyebrow: "SEC_06 // INTERACTIVE SCOPE CONFIGURATOR",
  titleLead: "Assemble your exact sprint.",
  titleAccent: "Lock transparent EUR terms.",
  subtitle:
    "Select a productized model, toggle Founding Cohort or Standard Range, and attach modular capabilities. Your sprint window, 50/50 payment schedule, and deliverable dossier update live.",
} as const;

export const FOOTER_COPY = {
  eyebrow: "SEC_07 // MONOLITH",
  statement:
    "Monumental permanence meets Swiss grid engineering. Built for founders and operators who measure craft in shipped revenue.",
  continuityBadge: "OPTIONAL POST-LAUNCH RETAINER",
  copyright: `© ${new Date().getFullYear()} KEMTRID STUDIO. ALL SYSTEMS VERIFIED.`,
} as const;
