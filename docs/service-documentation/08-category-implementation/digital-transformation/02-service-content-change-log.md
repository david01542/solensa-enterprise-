# Service content change log — Category 1

## Route and content changes

| Service ID / route | Implementation content | Confirmed information kept distinct | Remaining gate |
|---|---|---|---|
| SOL-DTM-001 `/services/digital-transformation/digital-marketing/` | Ten activities, the 22-item tools/platform list, possible deliverables, client responsibilities, communication, process, handover, measurement areas, exclusions and FAQs | Detailed items remain conversation-confirmed owner information; use and responsibility remain engagement-specific | Original signed source recovery, currentness, tools-by-project, evidence and publication approval |
| SOL-DTM-002 `/services/digital-transformation/search-engine-optimization-seo/` | Fifteen activity names, scope prompts and boundaries with Technical SEO, Content Strategy and Digital Marketing | The exact 15 names and currently-offered status only | Activity allocation, technical scope, tools, responsibility, deliverables and public-claim approval |
| SOL-DTM-003 `/services/digital-transformation/technical-seo/` | Technical scope factors and coordination questions | No technical procedure or platform was upgraded to confirmed service scope | Technical owner confirmation, supported systems, implementation responsibility, evidence and approval |
| SOL-DTM-004 `/services/digital-transformation/content-strategy/` | Content planning questions, review/ownership boundaries and relationship to SEO content activity | Proposed topics are clearly questions to scope | Business and technical confirmation of methods, deliverables and responsibilities |
| SOL-DTM-005 `/services/digital-transformation/digital-strategy-consulting/` | Strategy decision context, options and boundary with process-level work | No specific framework or guaranteed outcome is claimed | Owner confirmation of consulting scope, deliverables, expertise claims and evidence |
| SOL-DTM-006 `/services/digital-transformation/marketing-automation/` | Workflow, data, consent, platform and operational ownership questions | No platform, CRM integration or compliance capability is asserted | Technical and business owner confirmation; responsibilities, evidence and publication approval |
| SOL-DTM-007 `/services/digital-transformation/business-process-optimization/` | Process boundary, handoff, control, implementation and measurement questions | No savings, productivity or cycle-time outcome is claimed | Owner confirmation of methods, process types, implementation duties, evidence and approval |

## Editorial corrections and safeguards

- Replaced uniform generic category wording on these seven routes with page-specific positioning and service distinctions.
- Avoided presenting illustrative contexts and scoping prompts as a fixed standard package.
- Made implementation, recommendations, approvals, ongoing operation, subscriptions, client inputs and third-party costs explicit questions or exclusions where the record did not establish them.
- Added no case studies, customer names, testimonials, rankings, certifications, guaranteed outcomes or unverified integrations.
- Preserved the exact existing service labels, slugs and canonical routes.

## Content model

Category 1 page copy is held in `src/lib/digital-transformation-content.ts`; route-specific rendering is in `src/components/services/digital-transformation-page.tsx`. The compact market-aware category list is isolated in `src/components/services/digital-transformation-service-list.tsx`. Route metadata and rendering branches are limited to the exact `digital-transformation` division. The catalogue remains the source for names and route entries.

## Refinement follow-up — 2026-12-23

- Added business-impact context to all seven service records and a customer-facing starting-point guide on the category page.
- Rendered all populated Digital Marketing fields: 22 named platforms/tools, possible deliverables, client inputs, the recorded process sequence, five measurement areas, communication/reporting cadence, handover qualifications and recorded exclusions.
- Removed the duplicate activity-volume/revision boundary statement from Digital Marketing; the exclusion remains stated once in its exclusions list.
- Kept unconfirmed outputs and responsibilities on the other services as scope-setting prompts, not delivery claims. Example contexts are explicitly illustrative.
- Changed static availability facts to “Varies by market” while preserving `MarketAvailabilityNotice` and configured market behavior.
- Kept all 15 SEO activity names intact. No new services or routes were added.
