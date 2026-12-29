# Category 5 technical and SEO audit

## Routing and data

- Category path remains `/services/mobile-application-development/`.
- Detail paths continue to derive from the existing catalogue category and 15 existing slugs.
- `generateStaticParams()` still uses the shared catalogue; no route was added to the service catalogue.
- Detail metadata uses each service's unique proposed SEO description and the existing `canonicalServicePath()` behavior.
- The category route is included in the explicit sitemap route list; service entries continue to be included through the existing canonical catalogue mapping.
- Market notices use category `mobile-application-development` and each detail service slug. The landing list filters through the existing market category and service availability helpers.

## SEO and semantics

- Category title, description, keywords, Open Graph values and canonical path are specific to Mobile Application Development. Detail titles are 43?60 characters and the 15 proposed meta descriptions are 140?160 characters; the descriptions place the service intent first and retain project-specific qualification.
- Each detail page uses the exact catalogue service name for its H1/title and a page-specific description for metadata and Service JSON-LD.
- Detail pages include an accessible breadcrumb and `BreadcrumbList`; the category page includes `CollectionPage` and an `ItemList` of the existing 15 services.
- FAQ content remains visible as native disclosure elements. `FAQPage` JSON-LD was removed because Google limits FAQ rich-result display to well-known authoritative government and health sites; the markup would not establish eligibility or publication value for Solensa. No ratings, reviews, prices, offers, outcomes or credentials are included.
- Browser validation checks one H1 on every route. The technical-considerations H2 is now service-specific; deliverable, client-input, context and engagement headings identify the current service. The service section headings remain in a logical H1/H2/H3 order.
- Descriptions in metadata and JSON-LD are proposed editorial text. They are not yet publication-approved; keep pages internal until the relevant approval gates are completed.

## Engineering and implementation checks

- Reuses the shared service-fluid frame, market-availability notice, catalogue model, route handlers and Solensa tokens.
- No new dependency, backend, database, hosting or export architecture was introduced.
- Layouts provide responsive group, detail, technical and related-service grids. Reduced-motion preferences disable local transitions. Shared animation behavior remains in its existing component.
- Potential APIs, framework names, identity, data storage, offline operation, testing, monitoring, release and maintenance are framed as project questions. Technical owners must verify any public capability wording.

## Technical verification still required

Confirm actual Android/iOS languages and frameworks; versions and device/OS support; cross-platform framework and native module support; authentication and API patterns; data/privacy/security controls; testing and accessibility methods; build/signing/store submission responsibilities; monitoring, incident and support model; and maintenance/upgrade coverage. No certification, compliance posture, platform partnership, performance target or service level is inferred.


## Final structured-data and image review (2026-12-26)

- The detail pages keep `Service` and `BreadcrumbList` JSON-LD. The category uses `CollectionPage` and `ItemList` for the 15 catalogue services. The service descriptions in JSON-LD match the visible page metadata.
- The visible questions and answers remain in the page. FAQ structured data is absent after this review. Google documentation states that FAQ rich results are regularly shown only for well-known authoritative government-focused and health-focused sites; valid markup also does not guarantee display. This is a search appearance policy, not a claim that the FAQ content is invalid.
- Sources checked 2026-12-26: [Google FAQ structured-data changes](https://developers.google.com/search/blog/2023/08/howto-faq-changes) and [Google structured-data policies](https://developers.google.com/search/docs/appearance/structured-data/sd-policies).
- Category 5 detail pages do not use raster `<img>` content. Their visual is the shared canvas-based Solensa fluid animation; the region has a service-specific accessible name, and generated canvas content is hidden from assistive technology. No client screenshots or logos are used.
- The shared animation source is 48,267 bytes and its CSS is 9,524 bytes before transfer compression (local file sizes, 2026-12-26). Runtime performance is reported separately in the validation report; no live-device or production timing is inferred.
