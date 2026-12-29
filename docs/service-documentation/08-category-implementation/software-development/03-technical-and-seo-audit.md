# Category 3 technical and SEO audit

## Routes and rendering

- Category route: `/services/software-development/`.
- Detail routes remain generated from the existing service catalogue and category-qualified slugs.
- Dedicated Category 3 rendering runs before the legacy category mapping. Dedicated detail rendering is selected only for `software-development` slugs in the Category 3 content map.
- Each route retains the current catalogue service identity. No new service record, alias or redirect was added.
- The category listing uses the existing market category and service filtering. Detail pages retain the existing `MarketAvailabilityNotice` behavior.

## Metadata and structured data

- The category page has a unique title, description, canonical, keywords and Open Graph values.
- Each service has a unique meta description derived from its service-specific draft. The page title uses the exact catalogue service name and the existing root title suffix.
- Detail canonicals use `canonicalServicePath`. The category canonical is `/services/software-development`.
- Detail breadcrumbs follow Home, Services, Software Development and the service name.
- Detail structured data contains `Service` using the exact catalogue name, description and category, and a `BreadcrumbList` matching the visible navigation. The category uses `CollectionPage`. No results, credentials, guarantees, technologies or other unsupported claims were added to schema.
- `/services/software-development` was added to the existing sitemap route list. The 21 detail sitemap entries continue to come from canonical catalogue services.

## User experience and accessibility

- The category and detail routes use one page-level `h1`, section headings, semantic lists and labeled breadcrumb navigation.
- Service links and related links have readable names, visible keyboard focus and responsive spacing.
- FAQs use native `details` and `summary` disclosures.
- Group lists and content grids collapse for narrow screens. Category-specific transitions honor reduced-motion preference.
- Existing silver fluid artwork and visual tokens are reused. No new animation dependency was introduced.
- No formal screen-reader or WCAG conformance audit is claimed.

## Claim and market controls

- All 21 offer-status statements rely on the company-wide owner statement. It does not verify service-specific delivery, technical capability or evidence.
- Platforms, languages, providers, integrations, hosting, security certification, delivery methods, service levels and operating commitments remain unconfirmed.
- Proposed page positioning, technical prompts and hypothetical contexts are identified as draft/scoping content in the implementation and gap records.
- Existing market configuration and filters were not changed. Page existence is not treated as proof of availability in every market.

## Technical risks and checks

Route inventory, generated markup, metadata uniqueness, canonical paths, sitemap output, Category 3 internal service links, local desktop/mobile viewport behavior and targeted Category 1/2 regression routes passed the checks recorded in [the validation report](05-validation-and-regression-report.md). Production metadata, market behavior, performance and compatibility have not been validated.
