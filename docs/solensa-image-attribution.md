# Solensa editorial image credits

This inventory covers image assets proposed for the public website checkpoint. Local images without active website references are excluded from the staging proposal and remain on disk.

## Active image assets

| Local asset | Subject / use | Source and creator | License / publication basis | Treatment |
|---|---|---|---|---|
| `public/images/solensa/solensa-mark-transparent.webp` and `solensa-mark-icon.png` | Solensa brand mark used in the shared logo and site icon | Runtime formats of the Solensa mark supplied by the owner | Owner-approved for public publication; no separate upstream license claim is made | Used as the logo mark and browser icon |
| `public/images/solensa/hero-intelligence-network.webp` | Landing-page hero visual | Owner-approved project visual; original creator/source metadata was not present in the asset | Owner-approved for public publication; creator rights are not independently documented here | Used as the landing visual |
| `public/images/solensa/showcase/silver-flow.webp`, `silver-ribbon.webp`, `silver-systems.webp`, and `silver-wire-mesh.webp` | Shared page, article, service and capability visuals | Owner-approved project visuals; original creator/source metadata was not present in the assets | Owner-approved for public publication; creator rights are not independently documented here | Cropped responsively in image and showcase components |
| Inline SVGs in `src/components/home/engineering-showcase.tsx` | Connected architecture, aircraft geometry and engineering simulation illustrations | Original diagrams authored for the Solensa showcase | Original work; no third-party assets | Labeled illustrative capability visuals |
| CSS interface illustration in `src/components/home/engineering-showcase.tsx` | Connected operations interface visual | Original interface illustration authored for the Solensa showcase | Original work; no third-party assets | Labeled illustrative product-interface visual; not presented as a shipped product |

The Solensa owner approved public publication of the project assets and website. The approval record is in [`public-release-approval-record.md`](public-release-approval-record.md). Owner approval is recorded without making an independent authorship claim for assets whose source metadata is unavailable.

The public checkpoint keeps the referenced hero, services, and workflow runtime packages intact. Their bundled Inter font files match `@fontsource/inter@5.2.6`; the SIL OFL 1.1 notice is preserved at [`../licenses/Inter-OFL-1.1.txt`](../licenses/Inter-OFL-1.1.txt). The workflow CSS identifies Tailwind CSS 3.4.17; its MIT notice is preserved at [`../licenses/TailwindCSS-3.4.17-MIT.txt`](../licenses/TailwindCSS-3.4.17-MIT.txt). See [`../THIRD_PARTY_NOTICES.md`](../THIRD_PARTY_NOTICES.md).

Unused JPEG, alternate logo, and duplicate network-image files remain local but are not in the proposed staging manifest because current application code does not reference them.
