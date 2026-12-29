# Category 5 validation and regression report

**Category:** Mobile Application Development\
**Catalogue scope:** 15 existing detail services plus the existing category route\
**Validation type:** Local static export and browser checks; not live-site or physical-device testing\
**Publication status:** Internal draft. No service is publication-approved.

## Results

| Check | Result | Evidence |
|---|---|---|
| Catalogue inventory | PASS | 15 service records `SOL-MOB-001` through `SOL-MOB-015` match the existing catalogue names/slugs and fact-pack IDs. |
| Route preservation | PASS | Category path and all 15 existing detail paths were tested; no service routes were introduced or renamed. |
| `npm run lint` | PASS | ESLint completed without errors. |
| `npm test` | PASS | 6 tests passed; 0 failed. |
| `npm run build` | PASS | Next.js static export completed and generated 246 pages. A workspace-root warning notes that `C:\Users\Meta\package-lock.json` is outside this repository; it was not changed. |
| Desktop and mobile browser pass | PASS | All 16 Category 5 routes returned 200 at 1440×960 and 390×844, with exactly one H1, unique non-empty titles/descriptions, route-matching canonicals, valid JSON-LD and no horizontal overflow. |
| Service structured data | PASS | Each detail contains Service and BreadcrumbList JSON-LD; service descriptions match page metadata. Category landing contains CollectionPage/ItemList JSON-LD. FAQPage JSON-LD is intentionally absent; visible FAQ content remains. |
| Reduced-motion regression | PASS | Reduced-motion mode was checked on the category, four Category 5 detail pages and representative Category 1–4 category routes. |
| Market behavior | PASS | Ukraine market selection retained the existing listed status and all 15 mobile links; the market helper/filter path is unchanged. |
| Internal navigation | PASS | Slash-prefixed internal links found on the category and 15 details returned below 400 in the local static preview. |
| Browser runtime/resources | PASS | No page/console errors, failed browser resources or HTTP error responses were observed during the Category 5 pass. |
| Headings and basic accessibility checks | PASS | One H1, no duplicate H2 text or IDs, no unnamed main links/buttons, no images missing alt attributes; visible FAQs remain. Axe/Lighthouse was not installed, so no automated WCAG conformance claim is made. |

## Exact existing route inventory

| ID | Service | Existing URL |
|---|---|---|
| SOL-MOB-001 | Android Application Development | `/services/mobile-application-development/android-application-development/` |
| SOL-MOB-002 | iOS Application Development | `/services/mobile-application-development/ios-application-development/` |
| SOL-MOB-003 | Cross-Platform Application Development | `/services/mobile-application-development/cross-platform-application-development/` |
| SOL-MOB-004 | Native Mobile Application Development | `/services/mobile-application-development/native-mobile-application-development/` |
| SOL-MOB-005 | Flutter Application Development | `/services/mobile-application-development/flutter-application-development/` |
| SOL-MOB-006 | React Native Application Development | `/services/mobile-application-development/react-native-application-development/` |
| SOL-MOB-007 | Enterprise Mobile Applications | `/services/mobile-application-development/enterprise-mobile-applications/` |
| SOL-MOB-008 | Business Mobile Applications | `/services/mobile-application-development/business-mobile-applications/` |
| SOL-MOB-009 | E-commerce Mobile Applications | `/services/mobile-application-development/e-commerce-mobile-applications/` |
| SOL-MOB-010 | Custom Mobile Application Development | `/services/mobile-application-development/custom-mobile-application-development/` |
| SOL-MOB-011 | Mobile API Integration | `/services/mobile-application-development/mobile-api-integration/` |
| SOL-MOB-012 | Mobile Application UI/UX Development | `/services/mobile-application-development/mobile-application-ui-ux-development/` |
| SOL-MOB-013 | Mobile Application Testing | `/services/mobile-application-development/mobile-application-testing/` |
| SOL-MOB-014 | Mobile Application Maintenance | `/services/mobile-application-development/mobile-application-maintenance/` |
| SOL-MOB-015 | Mobile Application Modernization | `/services/mobile-application-development/mobile-application-modernization/` |

## Regression scope and limitations

Category 1–4 regression coverage was representative, not exhaustive. These checks validate the local production export, not production hosting, live performance, real-device rendering, backend behavior or all accessibility criteria. The initial build surfaced a server/client import issue in the new page's scene-number helper; this was corrected, then lint, build and browser checks passed.

All content remains an internal draft. Company-wide business status does not confirm service-specific capability or market availability. Owner, technical, evidence/rights and publication gates remain open. No content was published or deployed. Category 6 has not started.


## Final audit validation addendum ? 2026-12-26

After the final code and documentation refinements, reran the Category 5 checks. `npm run lint`, `npm test` (6/6), `npm run build` (246 static pages), and the Playwright Category 5 test all passed. The Playwright sweep covered the category route and all 15 detail routes at 1440?960 and 390?844. It also checked unique titles/descriptions, canonical-to-route matching, parsed JSON-LD, `Service`/`BreadcrumbList` presence, no FAQPage JSON-LD, one H1, unique H2 text, image alt presence, named main links/buttons, duplicate IDs, no horizontal overflow, visible FAQ disclosures, reduced-motion mode, market filtering, internal destination responses, console/runtime errors and failed resources. The Cat 1?4 regression portion remains representative, not exhaustive.

The generated `out/sitemap.xml` contains exactly 16 Category 5 URLs: the category and all 15 existing details. Static route export preserves all 16. No unapproved routes were added.

### Local browser performance sample

Measured from the production static export served by the repository's local preview server, Chromium headless, desktop viewport 1440?960, fresh browser context for each of three runs, no network/CPU throttling, and no compression configured by the preview server. This is a local, uncompressed diagnostic sample, not Lighthouse, not a real device, and not production/CDN performance.

| Route / viewport | Median DOMContentLoaded | Median load event | Median LCP observer | CLS | Median resources | Median encoded resource bytes |
|---|---:|---:|---:|---:|---:|---:|
| Category landing / 1440?960 | 817 ms | 844 ms | 792 ms | 0.0000 | 30 | 2,233,197 bytes |
| Flutter detail / 1440?960 | 878 ms | 886 ms | 856 ms | 0.0000 | 40 | 2,480,956 bytes |
| Category landing / 390?844 | 754 ms | 756 ms | 680 ms | 0.0000 | 25 | 2,191,703 bytes |
| Flutter detail / 390?844 | 852 ms | 853 ms | 1,804 ms | 0.0000 | 29 | 2,182,113 bytes |

Resource counts and transfer totals varied between fresh-context runs because client-side scripts request additional chunks conditionally. The largest observed resources were shared Next.js JavaScript/CSS chunks (individual encoded sizes about 229?497 KB). These preview measurements likely overstate deployed transfer size because the local preview does not compress responses; they still identify shared bundles as an area for a separately measured site-wide performance pass. They do not justify changing global bundles within this Cat 5 audit. The shared service visual files are 48,267-byte JavaScript and 9,524-byte CSS before compression.

### Accessibility and UX limitations

Manual and browser-level checks confirmed responsive layout without horizontal overflow, one H1, visible focus styles on primary links, named main controls, no missing image alt attributes, no duplicate IDs and reduced-motion handling in the shared animation. No axe-core or Lighthouse package was available locally, and this run did not perform full contrast, screen-reader, touch-target or physical-device certification.

## Current publication gate

All 15 routes remain internal drafts. The company-wide currently-offered business status remains confirmed, but service-specific scope, supported technology, commercial/market fit, delivery evidence, rights and publication wording remain separate gates. No route is publication-approved. No application content was published or deployed. Category 6 has not started.
