# KEMTRID Phase 2 — Flagship Art Direction & Sensory Elevation Plan

## Phase 0: Preservation Audit
- **Preserved Brand Assets**: `public/brand/kemtrid-logo.png`, `public/brand/kemtrid-mark.svg`, `public/brand/kemtrid-lockup.svg`, `src/app/icon.svg`, `src/components/brand/KemtridBrand.tsx` (Canva `DAHd7jM2c-E` source of truth).
- **Preserved Commercial & SEO Logic**: `src/lib/configurator-math.ts`, `src/app/api/inquiry/route.ts`, `src/lib/seo.ts`, `src/app/sitemap.ts`, `src/app/robots.ts`, `src/app/opengraph-image.tsx`.
- **Preserved Interactive Contracts**: All `data-testid` attributes (`ledger-total-eur`, `ledger-total-days`, `ledger-deposit-eur`, `ledger-final-eur`, `inquiry-confirmation`) and ARIA slider contracts (`role="slider"`, `aria-valuenow`, `data-metric-side`, `data-active`).

---

## Agent File Ownership

| Agent | Domain | Files Created / Upgraded |
| :--- | :--- | :--- |
| **Agent E1** | Optical Lighting, Basalt Grain & Blueprint X-Ray Mode | `src/styles/tokens.css`, `src/app/globals.css`, `src/components/motion/BasaltGrainOverlay.tsx`, `src/components/motion/OpticalGridEngine.tsx`, `src/components/motion/SpotlightCard.tsx`, `src/components/providers/BlueprintProvider.tsx`, `src/components/layout/BlueprintOverlay.tsx`, `src/components/layout/GridShell.tsx`, `src/components/layout/SiteHeader.tsx` |
| **Agent E4** | Tactile Micro-Physics, Precision Reticle & Web Audio | `src/lib/acoustics.ts`, `src/components/providers/AcousticsProvider.tsx`, `src/components/motion/PrecisionCursor.tsx`, `src/components/motion/MagneticButton.tsx`, `src/components/motion/ScrambleText.tsx`, `src/components/ui/arc-primitives.tsx` |
| **Agent E2** | 1.2s Datum Preloader & WebGL2 Carved Obsidian Shader | `src/components/motion/DatumPreloader.tsx`, `src/components/motion/MaskedLineReveal.tsx`, `src/components/motion/ObsidianBrassShader.tsx`, `src/components/sections/HeroSection.tsx` |
| **Agent E3** | Proof Engine, Monolith Assembly & Curtain Footer | `src/components/elevation/ElevationSlider.tsx`, `src/components/sections/ModelsGridSection.tsx`, `src/components/sections/ArchitectureProcessSection.tsx`, `src/components/sections/ScopeConfiguratorSection.tsx`, `src/components/sections/MonolithFooterSection.tsx`, `src/app/page.tsx`, `src/app/layout.tsx` |
| **Agent E5** | Taste Critic, 60fps & Multi-Viewport Browser QA | `ELEVATION_QA_REPORT.md` + `tsc --noEmit`, `npm run lint`, `verify-math.mts`, `npm run build`, live browser verification (`1440×900`, `1280×800`, `1280×720`, `768×1024`, `390×844`) |
