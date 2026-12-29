# Category 3 validation and regression report

**Date:** 2026-12-26\
**Scope:** Software Development category landing page and 21 existing service detail routes.\
**Status:** Local validation passed. This is not production validation or publication approval.

## Automated checks

| Check | Result |
|---|---|
| `npm run lint` | Passed with no lint findings. |
| `npm test` | Passed, 6 tests, 0 failures. |
| `npm run build` | Passed. Next.js generated 246 static pages. |
| Service content inventory | 21 distinct `SOL-SWD` IDs and 21 distinct catalogue slugs found. |
| Static route output | Category route and all 21 catalogue detail routes were present in `out/`. |

## Browser checks

A local HTTP server served the static export at `127.0.0.1:4173`. Playwright Chromium inspected the following at desktop `1440 × 900` and mobile `390 × 844`, with reduced motion enabled:

- `/services/software-development/` and all 21 existing Category 3 detail routes.
- Regression routes `/services/digital-transformation/`, `/services/management-systems/`, `/services/digital-transformation/digital-marketing/` and `/services/management-systems/enterprise-resource-planning-erp-systems/`.

This produced 52 route/viewport checks. All returned HTTP 200, showed exactly one H1 and a meta description, and had no horizontal overflow, broken image dimensions, page errors or browser-console errors. The 22 Category 3 routes had 22 unique titles and 22 unique descriptions. Category and detail canonical paths matched their route paths, including the project’s trailing-slash convention. The Category 3 links appeared in the sitemap, along with all 21 service paths. Structured-data JSON parsed on the inspected routes. The category page exposed all 21 service links. Internal Category 3 service-link references were present and their target routes were included in the successful route checks.

## Category 1 and Category 2 regression

The two category landing routes and representative Digital Marketing and ERP detail routes returned 200 at both viewport sizes. They rendered one H1 and meta descriptions without horizontal overflow, broken images or browser errors. This is a targeted route/layout regression check, not a complete content or market matrix for those categories.

## Findings and limits

- The build and browser checks were run against the local static export. No live-site or production hosting behavior was tested.
- No cross-device performance benchmark, network-throttling test, screen-reader audit or formal WCAG conformance audit was performed.
- Market behavior was exercised through the default local browser market only. All market-specific variants and filters were not exhaustively tested.
- Content quality and technical accuracy are not established by passing automated tests. Service-specific business confirmation, technical verification, commercial and market review, evidence/rights review and publication approval remain open for all 21 services.
- No Category 3 service is publication-approved. Category 4 work was not started.

## Git and worktree

The repository remained on branch `feature/solensa-frontend-foundation` at HEAD `7931e531533912c45ada8d7581214c353da764a1`. The worktree was already broadly modified and untracked before Category 3 work. Changes were not staged, committed, pushed, merged or deployed.
