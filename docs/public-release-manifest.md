# Public checkpoint manifest

**Review date:** 2026-12-29\
**Branch:** `feature/solensa-frontend-foundation`\
**HEAD:** `7931e531533912c45ada8d7581214c353da764a1`

## Owner approval and scope

The Solensa owner explicitly approved public publication of project assets, runtime packages, images, website implementation, and approved documentation. The approval record is [`public-release-approval-record.md`](public-release-approval-record.md). It records the owner's statement without assigning an unprovided name or claiming independent ownership evidence for assets whose source metadata is unavailable.

## Proposed include set

The reconciled exact path inventory is [`public-release-staging-list.md`](public-release-staging-list.md). It includes 74 modified tracked paths and 340 new paths (414 total). The proposal covers:

- Website source, shared navigation and infrastructure, service routes/catalogue, all five implemented service categories, public-safe configuration, dependency manifests, Supabase functions/migrations, tests, and CI configuration.
- The referenced runtime packages in `public/solensa-hero-assets-v2/`, `public/solensa-services-package/`, and `public/solensa-workflow-zip/solensa-website/` (5, 5, and 17 files respectively).
- `public/solensa-name.html`, which is loaded by the homepage leadership iframe.
- Application-referenced public image formats only: `hero-intelligence-network.webp`, `solensa-mark-icon.png`, `solensa-mark-transparent.webp`, and the four `showcase/*.webp` files.
- Approved service documentation, owner-confirmation material, selected design/architecture records, and reusable `qa/**/*.mjs` scripts.
- `THIRD_PARTY_NOTICES.md`, both retained license texts, this manifest, the approval record, and the exact staging list.

## Local-only exclusions

The staging list explicitly excludes 869 paths and leaves them in the working tree. Main exclusion groups are:

- `.env`/credentials and other local-only configuration (only the sanitized `.env.example` is proposed).
- QA screenshots, recordings, machine-generated result JSON, caches, and generated QA/audit reports.
- `docs/xql-reference/`, `docs/reference-extraction/`, XQL/Morph comparison and reconstruction documents, raw competitor screenshots/scrapes, and `website-research/`.
- Nested third-party repositories/tooling under `tools/morph*` and the nested UI-clone repository.
- The unreferenced legacy `public/solensa-hero-assets/` JavaScript and duplicate `public/solensa-workflow/` package.
- Unreferenced images in `public/images/solensa/`: `ai-intelligence-scroll.webp`, `engineering-glass-systems.jpeg`, `hero-intelligence-network.png`, `solensa-mark-stone.webp`, `solensa-mark-transparent.png`, and the four `showcase/*.jpeg` duplicates.

The individual paths and reasons are recorded in the exact staging inventory. No excluded local file is deleted or modified by this reconciliation.

## Runtime dependency and route check

- `package.json` and `package-lock.json` are included with Next.js, React, Supabase client, GSAP, Zod, Lucide, TypeScript, ESLint, and Playwright dependencies.
- All three active package trees and their local scripts, styles, fonts, markup, and images are included; the unused workflow sibling is excluded.
- Source references resolve to included files. The application build enumerates 246 static pages, including service, technology, industry, leadership, and public content routes.
- Supabase function and migration/configuration source remains included. Environment-specific values must be supplied by deployment settings.

## Third-party licensing and provenance

- Bundled Inter font binaries match `@fontsource/inter@5.2.6`; the SIL OFL 1.1 text is retained in [`../licenses/Inter-OFL-1.1.txt`](../licenses/Inter-OFL-1.1.txt).
- The workflow package CSS identifies Tailwind CSS 3.4.17; the MIT text is retained in [`../licenses/TailwindCSS-3.4.17-MIT.txt`](../licenses/TailwindCSS-3.4.17-MIT.txt).
- Upstream details and hashes are in [`../THIRD_PARTY_NOTICES.md`](../THIRD_PARTY_NOTICES.md).
- Some owner-approved package visuals have no creator/source metadata. No independent authorship claim is made for them.

## Validation and Git state

- The earlier candidate snapshot passed `npm ci`, lint, six unit/security tests, production build (246 static pages), and the Category 5 Playwright test. The reconciled manifest only removes unreferenced assets and local-only documentation; it leaves source and required runtime assets unchanged.
- `npm run dev` was verified after restoring the local npm command shim; Next.js reached ready state at `http://localhost:3000`.
- Current personal notification address values were removed from the working tree earlier. Earlier public Git history still contains person-style notification entries in two reachable commits; no history rewrite was performed.
- Default Git whitespace checks may flag Windows CRLF; `git -c core.whitespace=cr-at-eol diff --check` passed before this reconciliation.
- This manifest describes the requested staging proposal only. It does not authorize a commit, push, merge, deployment, or history rewrite.
