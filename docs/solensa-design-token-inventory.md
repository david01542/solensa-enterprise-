# Solensa Design Token Inventory

Tokens are defined in `src/app/globals.css`; Tailwind CSS 4 exposes selected values through the existing `@theme inline` block. The listed aliases retain the approved palette while providing stable semantic roles.

## Color

| Token | Value | Role |
|---|---|---|
| `--solensa-obsidian` | `#090B0D` | Main dark canvas and high-contrast ink |
| `--solensa-graphite` | `#171B1F` | Secondary/dark raised surface |
| `--solensa-gunmetal` | `#30373D` | Structural contrast and dark ink on light |
| `--solensa-titanium` | `#89939B` | Secondary text and marks on dark |
| `--solensa-platinum` | `#BEC5CA` | Emphasis, fine borders and selected states |
| `--solensa-ice-silver` | `#E5E9EC` | Light alternate surface |
| `--solensa-white` | `#F5F6F7` | Selective high-contrast text/surface |
| `--solensa-muted` | `#A0A9B0` | Supporting text, subject to contrast context |
| `--solensa-border` | `rgb(190 197 202 / 18%)` | Fine border on dark surfaces |
| `--solensa-border-strong` | `rgb(190 197 202 / 32%)` | Selected/strong border |
| `--solensa-silver-gradient` | `linear-gradient(135deg, #E5E9EC 0%, #BEC5CA 42%, #89939B 100%)` | Limited highlight only |
| `--surface-obsidian`, `--surface-graphite`, `--surface-gunmetal`, `--surface-platinum` | palette aliases | Semantic surface roles |
| `--ink-on-light`, `--ink-on-dark` | `#090B0D`, `#F5F6F7` | Contrast role aliases |

## Type and spacing

| Token | Value |
|---|---|
| `--text-display` | `clamp(3.25rem, 7.4vw, 7rem)` |
| `--text-h1` | `clamp(2.875rem, 5.5vw, 5.5rem)` |
| `--text-h2` | `clamp(2.125rem, 4.1vw, 4rem)` |
| `--text-h3` | `clamp(1.375rem, 2.2vw, 2rem)` |
| `--text-h4` | `clamp(1.125rem, 1.45vw, 1.5rem)` |
| `--text-h5`, `--text-h6` | `1rem`, `.875rem` |
| `--text-body`, `--text-lead`, `--text-small`, `--text-caption` | `1rem`; `clamp(1.125rem, 1rem + .45vw, 1.375rem)`; `.875rem`; `.75rem` |
| `--leading-display`, `--leading-heading`, `--leading-body` | `.96`, `1.08`, `1.7` |
| `--tracking-display`, `--tracking-heading`, `--tracking-label` | `-.045em`, `-.03em`, `.14em` |
| `--space-1` … `--space-6` | `.25rem`, `.5rem`, `.75rem`, `1rem`, `1.25rem`, `1.5rem` |
| `--space-8`, `--space-10`, `--space-12`, `--space-16` | `2rem`, `2.5rem`, `3rem`, `4rem` |
| `--space-20`, `--space-24`, `--space-32` | `5rem`, `6rem`, `8rem` |
| `--space-section`, `--space-section-compact` | `clamp(5rem, 11vw, 10rem)`; `clamp(3.5rem, 6vw, 6rem)` |

## Layout, surfaces, motion

| Token | Value |
|---|---|
| `--container-reading`, `--container-standard`, `--container-wide` | `46rem`, `85rem`, `95.5rem` |
| `--gutter-fluid` | `clamp(1.25rem, 4vw, 4rem)` |
| Standard container at ≥2,200px | `106.25rem` (1,700px) |
| `--grid-gap` | `clamp(1rem, 1.7vw, 1.5rem)` |
| `--radius-control`, `--radius-card`, `--radius-panel`, `--radius-feature` | `.375rem`, `.5rem`, `.75rem`, `1rem` |
| `--shadow-surface` | `0 18px 44px -24px rgb(8 10 9 / 28%), 0 4px 12px -8px rgb(8 10 9 / 18%)` |
| `--shadow-overlay` | `0 24px 64px -30px rgb(0 0 0 / 62%)` |
| `--motion-fast`, `--motion-base`, `--motion-slow` | `240ms`, `400ms`, `800ms` |
| `--ease-out`, `--ease-in-out`, `--ease-standard` | `cubic-bezier(.16,1,.3,1)`, `cubic-bezier(.87,0,.13,1)`, `cubic-bezier(.22,1,.36,1)` |
| Responsive grid transition | 4 columns below `56.25rem` (900px), 12 above |
