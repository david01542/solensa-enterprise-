# Phase 4 service architecture

## Public structure

The visitor-facing Services directory contains six primary categories:

| # | New route/category | Legacy catalog sources | Owner review |
| --- | --- | --- | --- |
| 01 | `/services/ai-intelligent-automation/` — AI & Intelligent Automation | Artificial Intelligence & Intelligent Systems | AI availability and exact scope need confirmation by market. |
| 02 | `/services/custom-software-development/` — Custom Software & Application Development | Software Development | Confirm boundaries with Cloud and Web services. |
| 03 | `/services/enterprise-systems/` — Enterprise Systems & Business Solutions | Management Systems & Enterprise Solutions | Confirm named ERP/CRM vendor support before publishing vendor-specific claims. |
| 04 | `/services/web-development/` — Web Development & Digital Experience | Website Development; selected Digital Transformation & Marketing entries | **Review all seven Digital Transformation & Marketing offerings before treating as approved web services.** |
| 05 | `/services/mobile-app-development/` — Mobile Application Development | Mobile Application Development | Confirm platform and support scope for each engagement. |
| 06 | `/services/cloud-infrastructure/` — Cloud & Digital Infrastructure | Cloud, Infrastructure & Technology Integration | Confirm cloud vendor, operations and support boundaries. |

R&D remains a separate corporate capability at `/research/`. Its 20 existing entries are labeled `retain-as-r-and-d-capability` in the mapping records, rather than shown as a seventh commercial service category.

## Auditable legacy mapping

`src/lib/service-architecture.ts` exports `legacyServiceMap`, derived directly from all existing `serviceCategories` and their service IDs. The audit has 137 source rows and 136 unique service IDs. The only repeated ID is `cloud-application-development`, which occurs under both Software Development and Cloud Infrastructure in the legacy catalog and is preserved with both source rows.

The six capability pages group every non-R&D source row. The seven Digital Transformation & Marketing rows carry `needsOwnerReview: true`; they remain visible as mapped offerings, with their pending approval documented here. No source row is dropped. Category groupings list source IDs rather than creating duplicate service records.

## Market availability

The existing `standardCategoryIds`, `availableCategoryIds` and `availableServiceIds` rules in `src/lib/international.ts` are unchanged. New service pages filter each mapped source row against those existing IDs. A service shown in several legacy sources is deduplicated in the page display, but its source associations remain in `legacyServiceMap`. The directory shows all six approved architecture headings, labels the number of entries matching the selected/current availability set, and category pages explain when a selected market has no mapped entries. No claim is made that all services are available in all markets.

## Legacy URL migration

Existing `/services/{old-category}/` and `/services/{old-category}/{service-id}/` pages and static parameters remain in place as compatibility URLs. New public navigation points to `/services/` and the six new category routes. The old research category and its 20 service detail URLs are also retained for compatibility; `/research/` is the preferred R&D destination.

No redirects are configured in this phase because the site is statically exported to GitHub Pages and redirect behavior depends on its eventual host. Before launch, review Search Console/backlink data and approve a per-URL migration table; then implement host-supported permanent redirects from legacy category routes to their new category pages, service routes to the nearest matching primary page (or an approved retained detail route), and old R&D category routes to `/research/`. Keep legacy routes until redirect behavior is verified on the production host. The sitemap includes the new directory and six new category pages while retaining the existing eligible service detail URLs.

## Content and asset decisions

- The existing catalog includes generic descriptions, broad technology labels and stock-image URLs. The new category pages use the source service names, original category-specific copy and abstract CSS diagrams; they avoid unsupported vendor names, certifications, client claims and metrics.
- Technology-domain links on category pages use the existing technology-library labels. They are domains, not claims about vendor partnerships or a guaranteed project stack.
- Industries/applications appear only as catalog contexts, not as client proof.
- Approved case studies, team photographs and project imagery remain unavailable; evidence sections say so explicitly.
