# KEMTRID Design System Specification (Gate 1 Handoff)

## 1. Brand Concept & Logo Source
- **Concept**: *Kemet* (monumental permanence, dark basalt obsidian, sacred precision geometry) + *Grid* (Swiss architectural rigor, modular engineering).
- **Canva Source of Truth**: Design `DAHd7jM2c-E` (*"Timeless Architectural Logo for KEMTRID"*).
- **Brand Assets**:
  - `public/brand/kemtrid-logo.png` — Direct 1000×1000 PNG export from Canva `DAHd7jM2c-E`.
  - `public/brand/kemtrid-mark.svg` — Transparent-background Pyramid-K geometric mark (`#F3F0E8` primary polygons + `#C8A464` burnished brass keystone shard).
  - `public/brand/kemtrid-lockup.svg` — Transparent horizontal lockup (Pyramid-K mark + 1px `#232429` divider + wide-tracked `KEMTRID` wordmark).
  - `src/app/icon.svg` — 64×64 obsidian tile favicon with architectural crosshairs.
  - `src/app/opengraph-image.tsx` — 1200×630 dynamic OpenGraph social preview.
  - `src/components/brand/KemtridBrand.tsx` — Inline React SVG `KemtridMark` and `KemtridLockup`.

## 2. Color Tokens (`src/styles/tokens.css`)
| Token | Hex / Value | Usage |
| :--- | :--- | :--- |
| `--bg-obsidian` | `#08080A` | Primary viewport canvas |
| `--bg-silt` | `#111215` | Elevated architectural panels & interactive cards |
| `--bg-silt-elevated` | `#17181D` | Hover / active surface depth |
| `--border-grid` | `#232429` | Exposed 1px hairline grid dividers & frames |
| `--border-grid-strong` | `#34363F` | Interactive borders & active hover rails |
| `--text-alabaster` | `#F3F0E8` | Primary headings & high-contrast ink |
| `--text-limestone` | `#8E8D8A` | Secondary editorial copy & technical captions |
| `--accent-brass` | `#C8A464` | Burnished sandstone gold — active highlights, focus rings, key markers only |
| `--status-legacy` | `#A85751` | Legacy benchmark comparison series |
| `--status-optimal` | `#6B9E78` | Verified Lighthouse / healthy telemetry markers |

## 3. Typography System
- **Display (`--font-display`)**: `Space Grotesk` (`-0.03em` to `-0.04em` tight tracking, weights 500–700).
- **Editorial Italic Accent (`--font-serif`)**: `Instrument Serif` (normal & italic for precision surgical emphasis inside display headlines).
- **Body (`--font-sans`)**: `Plus Jakarta Sans` (clean, legible editorial prose, 15–17px base).
- **Technical Metadata (`--font-mono`)**: `JetBrains Mono` (uppercase tracked micro-labels like `SEC_02 // ELEVATION`, tabular numerals `tabular-nums-strict`).

## 4. Architectural Grid & Restraint Rules
1. **Exposed 1px Grid Shell**: Max-width `1440px` bounded by vertical `1px solid #232429` columns with subtle `+` corner crosshairs at major intersections.
2. **Breathing Room**: Minimum 35% open negative space per viewport; generous vertical padding (`py-20` to `py-32`).
3. **Motion Restraint**: Maximum 1 subtle ambient WebGL shader (`ObsidianBrassShader` in Hero, paused off-screen via `IntersectionObserver`) + 1 signature interaction per viewport. All motion disables gracefully under `prefers-reduced-motion: reduce`.
4. **Forbidden Patterns**: Zero purple/neon gradients, zero generic SaaS cards, zero default Inter typography, zero unaligned spacing.
