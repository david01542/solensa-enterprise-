# Cyan and warm palette migration map

The original identity used deep blue-green ink, peach/terracotta accents, and blue/green/warm pastel card surfaces. These are treated as one legacy brand palette and replaced with semantic silver/graphite values. Exact literals were mapped from an explicit inventory in `src/` and the Solensa logo; no broad “all colors to grey” replacement was used. Admin/inquiry error feedback is retained as a functional red state.

| Legacy value(s) | New value/token | Treatment |
|---|---|---|
| `#162E3A`, `#10232D`, `#1D3B4A` | Obsidian / Graphite | Main ink and dark brand surfaces |
| `#B94B2B`, `#9E3E22` | Gunmetal | Brand accent/hover/focus on light backgrounds; alert text separately remains red |
| `#F4A588`, `#EC8866`, `#F5B297`, `#F6B095` | Platinum | Accent/icon/hover color |
| `#FBF7F3`, `#F5F6F5` | Solensa white | Light surfaces and dark-surface text |
| `#FFF9F4`, `#EAF4FB`, `#DCF0FA`, `#FDECE2`, `#FCE8DD`, `#E1F0EC`, `#F6ECE1`, `#E3F0FA` | Ice silver | Light editorial surfaces |
| `#F9C6AB` | Platinum | Tonal card face |
| `#080A09`, `#171A1B`, `#202425` | Obsidian / Graphite | Legacy dark surfaces |
| `rgba(22,46,58,…)`, `rgba(251,247,243,…)` | Graphite/white equivalents | Component icon and card contrast treatments |
| Solensa SVG brand paths/text | `#090B0D`, `#30373D`, `#BEC5CA`, `#F5F6F7` | Updated original Solensa mark and icon |
| Third-party `public/next.svg`, `public/vercel.svg` | unchanged | Third-party starter marks, not brand identity |
| Error feedback, failed email state, and delivery error | red semantic utilities (`red-300` on dark; `red-800` on light) | Retained for functional alert meaning |
| Successful form submission | green semantic utility (`emerald-300` on dark) | Retained for success meaning |

Affected surface includes legacy route pages, shared forms and UI controls, editorial card themes, logos and favicon. A final search for the inventoried legacy HEX set and Tailwind cyan/blue/sky utility names was performed; its result should be repeated after any future UI additions. External photography may contain incidental colors and was not recolored.
