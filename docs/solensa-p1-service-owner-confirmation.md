# Solensa P1 service owner-confirmation worksheet

**Status:** Prepared for owner and technical-lead review. A company-wide business-owner statement confirms that all 137 existing catalogue entries are currently offered. The statement is not independently verified delivery evidence. This remains a documentation-only worksheet and does not authorize edits to service copy, metadata, routes, market rules, application code, or production systems.

## How to complete this worksheet

Complete one record per service. Replace each `OWNER INPUT REQUIRED` field only with a confirmed answer. Add an evidence link or artifact reference and the person/date confirming it. Mark a fact as public only after both business and technical approval where applicable. A blank or unconfirmed answer must not be converted into website copy.

## Repository evidence and preservation baseline

The seven service entries and URLs below are present in the source catalogue and are generated into service detail pages by `src/app/services/[division]/[slug]/page.tsx`. The current page template in `src/components/service-template.tsx` uses each catalogue description, a shared problem formula, four common capability statements, five common technology labels, five common industry labels, shared approach/outcome sections, and related-service links. These shared labels do not establish that Solensa offers each listed technology, serves each listed industry, or provides every implied delivery activity.

Metadata currently uses the service title, current description, generic keywords, canonical helper, and `Service` JSON-LD. Market display is configured in `src/lib/international.ts`: Digital Marketing, SEO, Technical SEO, ERP, and Custom Software Engineering belong to categories in `standardCategoryIds`; AI Application Development and Cloud Migration belong to categories outside that list. Market configuration describes site behavior only and is not evidence of actual commercial availability in any territory. Verify current owner-approved market scope before publication; do not alter the configuration as part of this worksheet.

All seven service names and exact existing URLs are preservation constraints. ERP's distinct description must remain unchanged unless its owner separately approves a copy change. No service is to be merged, renamed, redirected, or removed. The duplicate Cloud Application Development route elsewhere in the catalogue is outside this batch and remains unchanged.

## Company-wide owner confirmation

All 137 existing entries across the eight original categories are currently offered, according to the business-owner confirmation supplied for this documentation update. This records **business status only**. It does not confirm the technical scope or deliverables for any one service, supported technologies/platforms, client/project fit, exact service-by-market eligibility, delivery history, or publication permissions. Commercial availability remains subject to client, market, and project requirements. The owner name and date of the underlying confirmation were not supplied in the reviewed materials. Do not present this statement as independent delivery evidence.

The confirmation provides no new Digital Marketing channel, execution, analytics, creative, or paid-media details. Keep the existing Digital Marketing questions below unchanged and retain any separately approved service-specific information if supplied.

## Readiness overview

| Service | Business status | Existing description | Drafting readiness | Remaining service-specific blocker |
|---|---|---|---|
| Digital Marketing | Currently offered (owner statement) | “Digital Marketing aligned with your workflows, systems and business goals.” | ELIGIBLE FOR DETAILED DRAFTING (conditional) | Channel mix, strategy/execution split, inputs, analytics, and paid-media responsibilities are unverified. |
| Search Engine Optimization (SEO) | Currently offered (owner statement) | “Search Engine Optimization (SEO) aligned with your workflows, systems and business goals.” | ELIGIBLE FOR DETAILED DRAFTING (conditional) | SEO scope, implementation responsibility, measurement, and non-guarantee language are unverified. |
| Technical SEO | Currently offered (owner statement) | “Technical SEO aligned with your workflows, systems and business goals.” | ELIGIBLE FOR DETAILED DRAFTING (conditional) | Audit versus implementation scope, access requirements, and validation are unverified. |
| Enterprise Resource Planning (ERP) Systems | Currently offered (owner statement) | “Connect finance, inventory and operations with an ERP system shaped around your workflows.” | ELIGIBLE FOR DETAILED DRAFTING (conditional) | Supported ERP platforms, implementation/custom-build boundary, process scope, migration, and cutover are unverified. Preserve the description. |
| Custom Software Engineering | Currently offered (owner statement) | “Custom Software Engineering aligned with your workflows, systems and business goals.” | ELIGIBLE FOR DETAILED DRAFTING (conditional) | Product/internal-tool/system-extension focus, delivery stages, ownership, and handover are unverified. |
| AI Application Development | Currently offered (owner statement) | “AI Application Development aligned with your workflows, systems and business goals.” | ELIGIBLE FOR DETAILED DRAFTING (conditional) | Supported application types, providers, data handling, evaluation, human review, agents, and RAG are unverified. |
| Cloud Migration | Currently offered (owner statement) | “Cloud Migration aligned with your workflows, systems and business goals.” | ELIGIBLE FOR DETAILED DRAFTING (conditional) | Source/target environments, migration stages, downtime assumptions, rollback, and operational ownership are unverified. |

**Meaning of ELIGIBLE FOR DETAILED DRAFTING (conditional):** the company-wide owner statement confirms current-offer status, so the seven P1 pages may proceed into detailed, evidence-led copy drafting when service-specific inputs are supplied. This is not approval to publish. Final public copy remains subject to technical evidence, commercial/market review, and business and technical approval.

## Common owner record for each service

Complete the following fields within each service record:

- **Business status:** Currently offered (company-wide business-owner statement for all 137 catalogue entries). Record any service-specific qualification or contradiction for owner resolution; commercial availability remains subject to client, market, and project requirements; do not infer exact service-by-market eligibility from this status.
- **Service owner:** OWNER INPUT REQUIRED (owner name not supplied with company-wide statement).
- **Technical owner:** OWNER INPUT REQUIRED.
- **Company-wide confirmation date:** Underlying owner-confirmation date not supplied.
- **Supporting evidence:** Written company-wide owner statement supplied for this documentation update; this is not independent delivery evidence. Service-specific evidence remains OWNER INPUT REQUIRED (link, approved brief, delivery artifact, platform list, or other source; do not attach confidential data without authorization).
- **Target customer or buyer:** OWNER INPUT REQUIRED.
- **Problem addressed:** OWNER INPUT REQUIRED.
- **Typical use cases:** OWNER INPUT REQUIRED.
- **Not appropriate when:** OWNER INPUT REQUIRED.
- **Included work:** OWNER INPUT REQUIRED.
- **Explicit exclusions:** OWNER INPUT REQUIRED.
- **Required client inputs/access:** OWNER INPUT REQUIRED.
- **Deliverables:** OWNER INPUT REQUIRED.
- **Verified platforms, technologies, and integrations:** OWNER INPUT REQUIRED; distinguish tested/current support from familiarity or roadmap intent.
- **Dependencies and third-party requirements:** OWNER INPUT REQUIRED.
- **Testing and acceptance criteria:** OWNER INPUT REQUIRED.
- **Deployment, maintenance, and support responsibilities:** OWNER INPUT REQUIRED.
- **Delivery model:** OWNER INPUT REQUIRED (project, advisory, implementation, ongoing engagement, or other verified model).
- **Geographic/market restrictions:** OWNER INPUT REQUIRED. Identify any legal, regulatory, vendor, language, or operational limits.
- **Licensing responsibilities:** OWNER INPUT REQUIRED (Solensa, client, vendor, or shared; specify where confirmed).
- **Pre-engagement constraints to disclose:** OWNER INPUT REQUIRED.
- **Publicly approved facts:** OWNER INPUT REQUIRED.
- **Facts requiring more verification:** OWNER INPUT REQUIRED.
- **Claims prohibited from publication:** OWNER INPUT REQUIRED.
- **Technical owner approval/name/date:** OWNER INPUT REQUIRED.
- **Business owner approval/name/date:** OWNER INPUT REQUIRED.

## 1. Digital Marketing

- **Existing URL:** `/services/digital-transformation/digital-marketing/`
- **Existing description:** “Digital Marketing aligned with your workflows, systems and business goals.” Preserve unless an owner separately approves a change.
- **Verified facts currently in repository:** Catalogue entry, category association, current description, route, generic metadata and shared service-page structure only. No verified channel delivery record, campaign evidence, analytics baseline, or client outcome was found in the reviewed source.
- **Service-specific owner questions:**
  - Which channels are actually delivered?
  - Does Solensa provide strategy, execution, or both? Which party approves and publishes work?
  - Who supplies content and creative assets, and what production is included?
  - Which analytics, attribution, and reporting activities are included? Which access and baseline are needed?
  - Are paid-ad budget management and campaign operations included? Who owns ad spend and platform accounts?
- **Recommended content sections after confirmation:** buyer/problem and fit; channel strategy and execution boundary; inputs and responsibilities; deliverables and reporting; measurement limitations; engagement and handoff.
- **Recommended technical topics:** only confirmed channels, analytics/measurement tools, attribution constraints, campaign account ownership, and data access.
- **SEO and buyer-intent improvements:** distinguish strategy from managed execution; explain channel fit and prerequisites; use service-specific terms only for confirmed channels; link to existing SEO and Marketing Automation entries without merging them.
- **Unsupported-claim risks:** implied full-service execution; unverified paid media, creative production, conversion or revenue lifts; guaranteed outcomes; named platform/partner claims; client examples without permission.
- **Required approvals:** service owner confirms scope/status and delivery boundaries; technical/analytics owner confirms tools and measurement; business owner approves public facts and exclusions.
- **Drafting readiness:** **ELIGIBLE FOR DETAILED DRAFTING (conditional)** once the common owner record and questions above are answered; publication still needs approval.

## 2. Search Engine Optimization (SEO)

- **Existing URL:** `/services/digital-transformation/search-engine-optimization-seo/`
- **Existing description:** “Search Engine Optimization (SEO) aligned with your workflows, systems and business goals.” Preserve unless an owner separately approves a change.
- **Verified facts currently in repository:** Catalogue entry, category association, current description, route, generic metadata and shared template only. No verified SEO process, reporting dataset, ranking outcome, or delivery evidence was found.
- **Service-specific owner questions:**
  - Is the offer technical SEO, content SEO, off-page SEO, or a confirmed combination?
  - Are keyword research, content planning, implementation, and reporting included? Which party performs each?
  - Which performance indicators are measured, over what period, and against what baseline?
  - Which ranking and traffic outcomes must never be guaranteed? Confirm that search visibility and results depend on external systems and client factors.
- **Recommended content sections after confirmation:** scope and boundaries; research/plan; implementation ownership; reporting cadence and indicators; client inputs; exclusions and expectation setting.
- **Recommended technical topics:** only verified audit or implementation methods, approved search/analytics tools, measurement definitions, and dependencies on site access or content approval.
- **SEO and buyer-intent improvements:** distinguish broad SEO from the separate Technical SEO service; explain what the buyer receives and what is not guaranteed; link between the two existing routes with accurate scope boundaries.
- **Unsupported-claim risks:** guaranteed rankings, traffic, leads, or time-to-results; unverified link acquisition, content production, tool/platform support, or case-study metrics.
- **Required approvals:** service owner confirms technical/content/off-page split; reporting owner confirms metrics and tools; business owner approves non-guarantee language.
- **Drafting readiness:** **ELIGIBLE FOR DETAILED DRAFTING (conditional)** once scope, measurement and non-guarantees are confirmed; publication still needs approval.

## 3. Technical SEO

- **Existing URL:** `/services/digital-transformation/technical-seo/`
- **Existing description:** “Technical SEO aligned with your workflows, systems and business goals.” Preserve unless an owner separately approves a change.
- **Verified facts currently in repository:** Catalogue entry, category association, current description, route, generic metadata and shared template only. The service title is present, but the repository does not verify an audit checklist, implementation offer, client access model, or validation practice.
- **Service-specific owner questions:**
  - Are crawlability, indexability, rendering, canonicalization, structured data, sitemap, and diagnostics audits included? Select only those actually delivered.
  - Does Solensa implement fixes, provide recommendations, or offer both under separate scopes?
  - Which analytics and search-console access is required, and who grants it?
  - What checks are performed after implementation, and how are findings/limitations documented?
- **Recommended content sections after confirmation:** technical audit scope; evidence and outputs; implementation boundary; access and dependencies; validation and handoff; exclusions.
- **Recommended technical topics:** only verified crawl/index/rendering checks, canonical/structured-data/sitemap work, approved tools, and supported CMS/framework boundaries.
- **SEO and buyer-intent improvements:** describe outputs (for example, findings or implemented fixes) only after confirmation; distinguish it from broad SEO strategy/content/off-page services.
- **Unsupported-claim risks:** claiming every listed audit area, direct implementation, search-engine access, complete compliance, or guaranteed index/rank improvement without evidence.
- **Required approvals:** technical SEO lead validates checklist/tools and validation; service owner confirms recommendation-versus-implementation boundary; business owner approves published scope.
- **Drafting readiness:** **ELIGIBLE FOR DETAILED DRAFTING (conditional)** once audit and implementation boundaries are confirmed; publication still needs approval.

## 4. Enterprise Resource Planning (ERP) Systems

- **Existing URL:** `/services/management-systems/enterprise-resource-planning-erp-systems/`
- **Existing description:** “Connect finance, inventory and operations with an ERP system shaped around your workflows.” **Preserve this exact description unless the owner separately approves a change.**
- **Verified facts currently in repository:** This entry has a distinct short description. The repository does not verify ERP vendor/platform expertise, implementation history, migration practice, finance/inventory/operations modules, or cutover responsibilities.
- **Service-specific owner questions:**
  - Is the offer existing ERP implementation/configuration, custom ERP development, integration, or a combination?
  - Which ERP platforms are supported and verified? What evidence confirms current support?
  - Are finance, inventory, and operations all in scope, or does scope vary by engagement?
  - What migration, permissions, validation, and cutover responsibilities are covered by Solensa versus the client/vendor?
  - Which activities are explicitly excluded (for example, licensing procurement, accounting advice, data cleansing, or ongoing administration), if applicable?
- **Recommended content sections after confirmation:** implementation approach; supported platform boundary; process/module scope; integrations and migration; permissions, testing, and cutover; responsibilities and exclusions.
- **Recommended technical topics:** only verified ERP products/versions, integration methods, data migration approach, role/access considerations, validation, rollback/cutover, and operational handoff.
- **SEO and buyer-intent improvements:** clarify whether the buyer needs configuration, custom development, integration, or migration; preserve the distinct service identity and current description.
- **Unsupported-claim risks:** implying certified vendor-partner status, platform expertise, full finance/inventory coverage, regulatory/accounting advice, seamless migration, or zero-downtime cutover without evidence.
- **Required approvals:** ERP technical owner confirms platform and delivery details; business owner confirms offer status, process scope, exclusions, and exact description preservation.
- **Drafting readiness:** **ELIGIBLE FOR DETAILED DRAFTING (conditional)** once ERP scope is confirmed; preserve the current distinct description unless separately approved.

## 5. Custom Software Engineering

- **Existing URL:** `/services/software-development/custom-software-engineering/`
- **Existing description:** “Custom Software Engineering aligned with your workflows, systems and business goals.” Preserve unless an owner separately approves a change.
- **Verified facts currently in repository:** Catalogue entry, category association, current description, route, generic metadata and shared template only. No page-specific project evidence, platform list, delivery artifact, or support commitment was found.
- **Service-specific owner questions:**
  - Does the service cover new products, internal business tools, enterprise systems, extensions of existing platforms, or selected combinations?
  - Which discovery, architecture, development, testing, release, and deployment stages are offered?
  - Who owns cloud/infrastructure accounts, production operations, incident response, and post-launch support?
  - Which acceptance criteria and handover artifacts are supplied (for example, source, documentation, tests, runbooks), and under what agreed terms?
- **Recommended content sections after confirmation:** project fit; discovery and technical design; engineering scope; testing and acceptance; deployment/operations ownership; handover and exclusions.
- **Recommended technical topics:** confirmed languages/frameworks/cloud/integrations only; architecture decisions; quality and testing practices; deployment and maintenance boundaries.
- **SEO and buyer-intent improvements:** separate product builds from internal tools and platform extensions if owners confirm distinct engagement paths; explain buyer inputs, milestones, deliverables, and handover.
- **Unsupported-claim risks:** claiming a technology stack, security assurance, universal end-to-end ownership, delivery guarantees, or product/client outcomes without evidence.
- **Required approvals:** engineering lead confirms lifecycle, technology, test and handover facts; business owner confirms target work and commercial boundaries.
- **Drafting readiness:** **ELIGIBLE FOR DETAILED DRAFTING (conditional)** once scope, technical facts and responsibilities are confirmed; publication still needs approval.

## 6. AI Application Development

- **Existing URL:** `/services/artificial-intelligence/ai-application-development/`
- **Existing description:** “AI Application Development aligned with your workflows, systems and business goals.” Preserve unless an owner separately approves a change.
- **Verified facts currently in repository:** Catalogue entry, category association, current description, route, generic metadata and shared template only. Other AI catalogue entries do not establish that agents, RAG, model training, or any particular deployment pattern are included in this service.
- **Service-specific owner questions:**
  - Which AI application types are currently supported? Give examples that are genuinely deliverable and identify exclusions.
  - Which model providers and deployment environments have been tested and are approved to name?
  - What data may be processed, where is it stored, and what retention/access controls apply?
  - How are quality, hallucinations, privacy, security, and failure modes evaluated? Which measures are project-specific?
  - Where is human review required, and who owns escalation and final decisions?
  - Are agents and RAG actually offered? If yes, record their exact scope, tools, controls, evaluation and operational responsibility separately.
  - Confirm explicitly whether model training/fine-tuning or production operation is included.
- **Recommended content sections after confirmation:** supported use cases; data and deployment boundary; evaluation and human oversight; integrations; failure/monitoring approach; limitations and ownership.
- **Recommended technical topics:** verified model/provider/environment matrix, data flows, retrieval or agent design only if confirmed, evaluation approach, observability, and failure handling.
- **SEO and buyer-intent improvements:** identify the supported application problem and evaluation method; separate confirmed application development from unverified agents/RAG/model-training claims.
- **Unsupported-claim risks:** autonomous agents, production RAG, model training, hallucination-free behavior, enterprise-grade AI security, regulatory compliance, or specific provider support without evidence.
- **Required approvals:** AI technical owner confirms architecture, data, evaluation and controls; security/privacy owner reviews data claims; business owner confirms offer status and approved use cases.
- **Drafting readiness:** **ELIGIBLE FOR DETAILED DRAFTING (conditional)** once application, data, evaluation and agents/RAG boundaries are confirmed; publication still needs approval.

## 7. Cloud Migration

- **Existing URL:** `/services/cloud-infrastructure/cloud-migration/`
- **Existing description:** “Cloud Migration aligned with your workflows, systems and business goals.” Preserve unless an owner separately approves a change.
- **Verified facts currently in repository:** Catalogue entry, category association, current description, route, generic metadata and shared template only. Related cloud entries do not establish supported providers, migration guarantees, DevOps scope, or operations responsibilities for this service.
- **Service-specific owner questions:**
  - Which source and target environments are supported and verified? Include versions/constraints where relevant.
  - Does the offer include discovery, architecture, migration execution, cutover, rollback, and post-migration validation? Identify who performs each stage.
  - What downtime, freeze window, data consistency, and continuity assumptions apply?
  - Who owns cloud accounts, identity/security configuration, monitoring, incident response, and ongoing operations after handoff?
  - Is infrastructure automation or DevOps included in this service, handled separately, or outside the offer? The catalogue does not explicitly list a DevOps service.
- **Recommended content sections after confirmation:** source/target fit; assessment and plan; migration/cutover stages; continuity and rollback; validation; account/security/operations ownership; exclusions.
- **Recommended technical topics:** verified providers and workloads, dependency mapping, data handling, backup/rollback, downtime assumptions, observability, and handover.
- **SEO and buyer-intent improvements:** clarify supported migration scenarios and required client inputs; distinguish migration from cloud consulting, integration, deployment, monitoring, and any separately confirmed DevOps scope.
- **Unsupported-claim risks:** zero downtime, universal cloud support, automatic security/compliance, complete migration ownership, or ongoing managed operations without evidence.
- **Required approvals:** cloud technical owner confirms provider/workload and migration stages; operations/security owners confirm responsibility boundaries; business owner confirms availability and exclusions.
- **Drafting readiness:** **ELIGIBLE FOR DETAILED DRAFTING (conditional)** once environments, continuity and responsibilities are confirmed; publication still needs approval.

## Owner decisions needed across the batch

1. Confirm each service's business status, owner, evidence, market/geographic limits, and allowed public claims.
2. Confirm buyer, use cases, exclusions, client prerequisites, deliverables, acceptance criteria, delivery model, and post-engagement responsibilities for each service.
3. Provide evidence-backed technology/platform/integration lists. Do not infer support from generic tags in the shared template. Current offer status is owner-confirmed company-wide; this is not a substitute for service-specific delivery evidence.
4. Resolve high-risk boundaries: paid campaign management; SEO guarantees; technical SEO implementation; ERP platforms and cutover; software operations; AI data/provider/evaluation/human review plus agents/RAG; cloud provider/downtime/rollback/DevOps.
5. Confirm what can be stated publicly and what is prohibited or still under verification.
6. Approve the current description for each service. ERP's distinct description remains unchanged unless separately approved.

## Copy-planning matrix

| Service | Existing description | Proposed content sections | Repository facts verified | Owner facts missing | Technical topics to verify | SEO / buyer-intent improvement | Unsupported-claim risk | Required approval | Readiness |
|---|---|---|---|---|---|---|---|---|---|
| Digital Marketing | Existing generic catalogue description; retain pending review. | Fit; channels; strategy/execution; inputs; reporting; boundaries. | Name, URL, category, current description, generic shared template. | Channels, buyer, deliverables, analytics, ad-spend/operations boundary (status is owner-confirmed). | Platforms, analytics, attribution, account access. | Explain channel and execution scope, prerequisites and measurement. | Revenue/lead guarantees, unverified paid/creative delivery. | Service, analytics and business owners. | ELIGIBLE FOR DETAILED DRAFTING (conditional) |
| Search Engine Optimization (SEO) | Existing generic catalogue description; retain pending review. | Scope; research; implementation owner; measurement; limits. | Name, URL, category, current description, generic shared template. | Technical/content/off-page mix, deliverables, KPIs, reporting and exclusions (status is owner-confirmed). | Tools, access, baseline and reporting definitions. | Separate broad SEO scope from Technical SEO. | Guaranteed ranking/traffic/leads or unsupported case outcomes. | SEO and business owners. | ELIGIBLE FOR DETAILED DRAFTING (conditional) |
| Technical SEO | Existing generic catalogue description; retain pending review. | Audit; findings; implementation boundary; access; validation; handoff. | Name, URL, category, current description, generic shared template. | Included audit areas, fixes, access, validation and deliverables (status is owner-confirmed). | Crawl/index/render/canonical/schema/sitemap areas and tools. | State verified checks and recommendation-versus-fix scope. | Claiming unverified audit coverage or guaranteed indexing/ranking. | Technical SEO and business owners. | ELIGIBLE FOR DETAILED DRAFTING (conditional) |
| ERP Systems | Preserve distinct current description. | Platform/approach; process scope; migration/integration; permissions; testing/cutover. | Name, URL, category, distinct description, generic shared template. | Platforms, implementation/custom-build split, process scope and responsibility (status is owner-confirmed). | Versions, integrations, migration, access and cutover. | Clarify platform/configuration/integration/custom-build buyer needs. | Partner/certification, full-module coverage or zero-downtime claims. | ERP technical and business owners. | ELIGIBLE FOR DETAILED DRAFTING (conditional) |
| Custom Software Engineering | Existing generic catalogue description; retain pending review. | Fit; discovery/design; engineering; testing; deploy; handover/support. | Name, URL, category, current description, generic shared template. | Product/tool/extension scope, lifecycle, acceptance, ownership and handover (status is owner-confirmed). | Verified stack, integrations, test and release practices. | Explain project types and concrete deliverables. | Universal stack, security, timeline or outcome claims. | Engineering and business owners. | ELIGIBLE FOR DETAILED DRAFTING (conditional) |
| AI Application Development | Existing generic catalogue description; retain pending review. | Use cases; data/deployment; evaluation; oversight; integration; limits. | Name, URL, category, current description, generic shared template. | Supported applications, providers, data policies, human review, agents/RAG (status is owner-confirmed). | Model/provider/environment, evaluation and failure controls. | Name only verified applications and clearly separate agent/RAG scope. | Autonomy, production RAG, training, security/compliance claims. | AI, security/privacy and business owners. | ELIGIBLE FOR DETAILED DRAFTING (conditional) |
| Cloud Migration | Existing generic catalogue description; retain pending review. | Environment fit; assessment; migration/cutover; rollback; validation; ops. | Name, URL, category, current description, generic shared template. | Providers, stages, downtime, rollback, account/ops and DevOps boundary (status is owner-confirmed). | Workloads, dependencies, backups, monitoring and handoff. | Describe supported source/target cases and continuity assumptions. | Zero downtime, universal provider or managed-operations claims. | Cloud, operations/security and business owners. | ELIGIBLE FOR DETAILED DRAFTING (conditional) |

## Approval record

- **Service copy batch accepted for drafting:** OWNER INPUT REQUIRED (Yes / No / revise scope).
- **Approved services and exact URLs:** OWNER INPUT REQUIRED.
- **Outstanding conditions:** OWNER INPUT REQUIRED.
- **Business approver, role, and date:** OWNER INPUT REQUIRED.
- **Technical approvers, roles, and dates:** OWNER INPUT REQUIRED.
- **Evidence repository/reference:** OWNER INPUT REQUIRED.

Approval to draft does not itself authorize publication or code changes. A separate implementation prompt and review remains necessary. Preserve exact URLs, descriptions unless approved otherwise, metadata/canonical behavior, and market-availability behavior throughout any later approved work.

## Source cross-check and contradictions

- The seven exact routes match service entries defined in `src/lib/international.ts`; page generation and lookup are in `src/app/services/[division]/[slug]/page.tsx`.
- Current descriptions and generic shared fields are assembled in `src/lib/catalog.ts`. ERP is the sole distinct description among these seven.
- Canonicals are generated with `canonicalServicePath` in `src/lib/catalog.ts`; none of these seven titles is the duplicate Cloud Application Development entry. The worksheet does not change canonical behavior.
- The detail template and `Service` JSON-LD are in `src/components/service-template.tsx`; page metadata is in the route file. These remain untouched.
- `standardCategoryIds` in `src/lib/international.ts` includes Digital Transformation, Management Systems, and Software Development but excludes Artificial Intelligence and Cloud Infrastructure. Market records use these category sets. This is a repository implementation fact, not a factual statement of commercial availability. Business owners must confirm current offerings and market restrictions.
- No owner-supplied service evidence is present in this worksheet. Repository catalogue entries prove that names/routes/copy exist, not that the offerings are currently sold or that the shared technology, industry, capability, and outcome language is accurate.

## Preservation and quality checklist

- [x] Seven exact existing URLs recorded; no route change proposed.
- [x] Existing service names retained; no merge or redirect proposed.
- [x] ERP's distinct description reproduced unchanged; any change requires separate owner approval.
- [x] Existing market-availability configuration identified but not modified or treated as proof of actual availability.
- [x] No new service pages, products, clients, certifications, partnerships, or outcomes introduced.
- [x] Unknown business and technical facts labeled `OWNER INPUT REQUIRED`.
- [x] Seven P1 pages marked eligible for detailed drafting conditionally; public copy is not publication-ready until service owners provide and approve the missing evidence.
- [x] Documentation-only scope; no application, configuration, route, metadata, catalogue, backend, database, or production changes.
