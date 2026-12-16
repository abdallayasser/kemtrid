# KEMTRID Agency Flagship MVP — Architectural Execution Plan

## Phase 0: Environment & MCP Discovery

### Runtime Environment
- **Workspace**: `e:\Projects\KEMTRID`
- **Framework**: Next.js `16.5.2` (App Router), React `19.3.1`, TypeScript (`strict: true`), Tailwind CSS `4.3.3`
- **Runtime**: Node `v24.0.1`, npm `11.3.0` (Windows / PowerShell 5.1)

### Connected MCP Servers Inspected
- **`canva_canva` (ACTIVE)**: Inspected design `DAHd7jM2c-E` (*"Timeless Architectural Logo for KEMTRID"*, 2000×2000) via `read-design` and `get-export-formats`, and exported high-resolution `1000×1000` PNG to `public/brand/kemtrid-logo.png` via `export-design`.
- **`figma_figma`, `context7_context7`, `mobbin_mobbin`, `supabase_mcp`, `vercel-plugin_vercel`, `zapier_zapier`**: Active in environment.
- **UI Registries (`shadcn/ui`, `@uiarc`, Bencho, Motion Primitives, EvilCharts)**: Configured `@uiarc` in `components.json` and built full-source-owned primitives in `src/components/` matching Arc spring physics, Bencho tactile slider/counter/card-swap, Motion Primitives text & spotlight reveals, and EvilCharts obsidian/brass telemetry.

---

## Specialist Agent Assignments & File Ownership

| Gate | Specialist Agent | Owned Files & Deliverables | Verification Gate |
| :--- | :--- | :--- | :--- |
| **Gate 1** | **Agent 1: Brand Director & Design Systems Architect** | `public/brand/kemtrid-logo.png`, `public/brand/kemtrid-mark.svg`, `public/brand/kemtrid-lockup.svg`, `src/app/icon.svg`, `src/app/opengraph-image.tsx`, `src/components/brand/KemtridBrand.tsx`, `src/styles/tokens.css`, `src/app/globals.css`, `src/components/elevation/ElevationPreviews.tsx`, `DESIGN_SYSTEM.md` | Logo crisp with zero box artifact; exact palette & typography tokens; 3 live mini-DOM Before/After pairs complete |
| **Gate 2** | **Agent 2: Conversion Copywriter & Technical SEO Strategist** | `src/content/site-copy.ts`, `src/lib/configurator-math.ts`, `src/lib/seo.ts`, `src/app/sitemap.ts`, `src/app/robots.ts` | Zero banned clichés; verbatim EUR pricing, sprint windows, 50/50 terms, Continuity €850/mo, and 6 add-on deltas; valid JSON-LD |
| **Gate 3** | **Agent 3: Principal Frontend & Core Layout Architect** | `src/app/layout.tsx`, `src/app/page.tsx`, `src/components/layout/GridShell.tsx`, `src/components/layout/SiteHeader.tsx`, `src/components/sections/*.tsx` | Responsive 7-section exposed 1px grid shell; `CLS < 0.05`; keyboard accessible navigation |
| **Gate 4** | **Agent 4: Creative Motion, Shader & Signature Interactions Engineer** | `src/components/motion/SmoothScrollProvider.tsx`, `ObsidianBrassShader.tsx`, `TextEffect.tsx`, `SpotlightCard.tsx`, `RollingCounter.tsx`, `HairlineReveal.tsx`, `src/components/ui/arc-primitives.tsx`, `src/components/elevation/ElevationSlider.tsx` | Lenis + GSAP synced; shader pauses off-screen; `prefers-reduced-motion` honored; 60fps tactile slider & Arc controls |
| **Gate 5** | **Agent 5: Data Telemetry & Interactive Scope Estimator Engineer** | `src/components/sections/PerformanceTelemetrySection.tsx`, `src/components/sections/ScopeConfiguratorSection.tsx`, `src/components/providers/ConfiguratorProvider.tsx`, `src/app/api/inquiry/route.ts` | Accurate math engine; live 50/50 ledger; Zod + RHF validation; `POST /api/inquiry` returns `201` with server-verified scope |
| **Gate 6** | **Agent 6: QA, Performance, Accessibility & Anti-Slop Visual Critic** | `QA_REPORT.md` + browser/E2E/build verification | `tsc --noEmit`, `npm run lint`, `npm run build` pass; 1440/1280/768/390px Playwright/browser visual & E2E audit clean |

---

## Execution Order & Dependency Gates
1. **Phase 0**: Scaffold Next.js App Router, install dependencies, configure `components.json` and `src/lib/utils.ts`, lock `PLAN.md`.
2. **Gate 1 (Agent 1)**: Lock brand SVGs/PNG, `tokens.css`, Tailwind v4 `@theme`, `DESIGN_SYSTEM.md`, and 3 Before/After mini-DOM previews before any section markup is written.
3. **Gate 2 (Agent 2)**: Lock `site-copy.ts`, deterministic `configurator-math.ts`, and `seo.ts` before building frontend sections.
4. **Gate 3 + 4 + 5 (Agents 3, 4, 5)**: Build providers, motion/shader/Arc primitives, layout shell, telemetry charts, interactive scope configurator, API route, and all 7 sections.
5. **Gate 6 (Agent 6)**: Run static checks, deterministic math tests, production build, and live browser QA across desktop/laptop/tablet/mobile viewports. Produce `QA_REPORT.md`.
