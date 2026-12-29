# Platinum Silver and Obsidian design system

## Core tokens

Tokens live in `src/app/globals.css` and are exposed through Tailwind CSS 4 `@theme inline` semantic color utilities.

| Token | Value | Intended use |
|---|---|---|
| `--solensa-obsidian` | `#090B0D` | Primary dark background, high-contrast ink |
| `--solensa-graphite` | `#171B1F` | Secondary dark surface |
| `--solensa-gunmetal` | `#30373D` | Elevated surface, dark text/accent on light |
| `--solensa-titanium` | `#89939B` | Secondary labels and icons on dark |
| `--solensa-platinum` | `#BEC5CA` | Emphasis, controls, subtle highlight |
| `--solensa-ice-silver` | `#E5E9EC` | Restrained light section/card surface |
| `--solensa-white` | `#F5F6F7` | Light surface and text on dark |
| `--solensa-muted` | `#A0A9B0` | Muted text on dark; check context contrast |
| `--solensa-border` | `rgba(190,197,202,.18)` | Fine borders |
| `--solensa-border-strong` | `rgba(190,197,202,.32)` | Selected/focus surfaces |
| `--solensa-silver-gradient` | `135deg, #E5E9EC → #BEC5CA → #89939B` | Limited metallic highlight |

Existing page-specific content structure and dark/light section alternation are retained; light sections use off-white/ice silver for editorial contrast. Cards use eight distinct, closely related silver surface tones with obsidian ink and graphite backs. Shared buttons, navigation, focus rings, borders, icons, and hover treatments use silver/graphite tokens. Existing local/system typography is retained; no remote fonts were introduced.

Reduced motion remains honored by the global `prefers-reduced-motion` rule. Errors and failed email states retain red feedback (`red-800` on light and `red-300` on dark surfaces); successful submission retains green feedback (`emerald-300`). The light-surface `--color-steel` alias is darkened for small-text contrast while `--solensa-titanium` remains available for dark surfaces. This migration does not alter form logic.

Tailwind CSS 4 custom utility mapping uses `@theme inline`; no Tailwind or Next config change was required.
