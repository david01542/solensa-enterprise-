# Category 2 technical and SEO audit

## Routes and metadata

- Category path is `/services/management-systems/`; its canonical is `/services/management-systems`.
- The 22 detail pages continue to be generated from catalogue service slugs. Their canonical URLs are resolved with the existing `canonicalServicePath` function.
- Category title, description, keywords and Open Graph fields are supplied by the Category 2 metadata branch. Each service title and description is derived from its unique catalogue title and service-specific positioning; Open Graph metadata is also present.
- Titles pass the root title template once; service titles are supplied without an extra site-name suffix. No new structured data was introduced.
- Breadcrumbs show Home → Services → Management Systems & Enterprise Solutions → current service. Related links resolve to sibling Category 2 routes.
- Sitemap inclusion uses the category route plus existing canonical catalogue entries. No redirect, route alias or metadata behavior was added to other categories.

## Route implementation and regression controls

- The dedicated Category 2 branch runs before legacy category-to-primary mapping for `/services/management-systems`.
- The dedicated service branch runs only when `division === "management-systems"` and the slug exists in the Category 2 content map.
- Other service routes continue through their existing page path. Category 1 remains behind its own `digital-transformation` conditional.
- Category list links use the existing market category/service filtering. Service detail pages retain `MarketAvailabilityNotice`. No eligibility configuration was edited.
- The existing `ServiceFluidFrame`, contact route and shared silver/graphite visual tokens are reused; no dependency or new animation runtime was added.

## Accessibility and responsiveness

- Category and detail layouts use one page-level `h1`, nested section headings, labeled breadcrumb navigation, semantic lists/sections, meaningful link names and native `details`/`summary` FAQ disclosures.
- Focus-visible outlines are provided for navigation, actions, service links, related links and FAQ summaries.
- Category group lists use two columns on larger screens and one column on narrow screens. Selection guidance and service-detail grids collapse on mobile.
- Category-specific micro-transitions are disabled under reduced-motion preference. The existing fluid visual component remains responsible for its own reduced-motion behavior.
- Accessibility review was source and browser oriented; no screen-reader audit or formal WCAG conformance claim is made.

## Claim and platform controls

- All 22 business-status statements are based on the company-wide owner statement only. It is not independent delivery evidence or detailed technical scope confirmation.
- Named products, vendors, integrations, hosting, device support, implementation methods, operational commitments and regulated compliance have not been added as facts.
- Healthcare and education contexts explicitly require appropriate client-owner review. Finance/accounting wording does not claim professional accounting or advisory services.
- No service availability is claimed for every market; static facts say availability varies and existing notices/rules remain in force.

## Technical checks still required before publication

Confirm service-specific platforms and interfaces, data migration, hosting/security responsibilities, implementation and deployment scope, testing/acceptance, support, access and retention. Validate all technical and commercial statements with named owners. Verify final metadata and market behavior on the deployed site after approvals. No live-site validation was performed for this report.
