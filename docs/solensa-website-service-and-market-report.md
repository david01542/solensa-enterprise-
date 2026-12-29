# Solensa website purpose, services, niches, and configured markets

**Status:** Repository-based website and catalogue report updated with a company-wide business-owner statement. The statement confirms all 137 catalogue entries are currently offered; it is not independently verified delivery evidence and does not establish service-specific technical scope or exact service-by-market eligibility. Commercial availability remains subject to client, market, and project requirements; evidence and publication permission remain separate. No application code was changed.

## Executive summary

- **Primary website purpose as presented:** introduce Solensa Enterprise as a technology and engineering organization, explain its listed services/capability areas, and invite organizations to contact the company. This is a reading of the current site structure and copy, not independent verification of the company's operating model.
- **Current catalogue:** 8 source categories, 137 category-qualified service entries, 136 unique service names, 137 detail URL strings, and 136 canonical targets. ?Cloud Application Development? is listed in two categories and remains separate in this inventory.
- **Offer status:** the business owner states that all 137 existing catalogue entries are currently offered by Solensa Enterprise. This confirms business status only. Commercial availability remains subject to client, market, and project requirements; exact service-by-market eligibility and technical delivery scope remain unverified.
- **Geographic scope:** the site code configures 10 market pages (9 countries and Europe as a region). These are website market/visibility settings, not proof of a local office, delivery coverage, contract eligibility, or actual commercial availability.
- **Catalogue gaps:** Aerospace & Drone Systems is not a service category; AI agents, RAG, and DevOps are not independently established as explicit service entries. No additional service page is recommended from this audit alone.

## Company-wide owner confirmation

**Company-wide business-owner confirmation:** All 137 service entries in the existing Solensa Enterprise catalogue are currently offered by Solensa Enterprise. This is an owner statement received for this documentation update, not independently verified delivery evidence. The owner's name and date of the underlying business confirmation were not supplied. 'Currently offered' is the business-status answer only. Commercial availability is subject to client, market, and project requirements; exact service-by-market eligibility, technical scope, evidence, and publication permissions remain separate questions.

The statement applies to the 137 existing entries across all eight original categories. It does not add services or confirm that every service is deliverable in every market or project.

## What the website currently presents

| Area | Repository evidence | Reading / limitation |
|---|---|---|
| Company positioning | Solensa is presented with technology, engineering, software, AI, infrastructure, marketing, and research language. | This describes website positioning. Confirm company facts and actual offer scope with the owner. |
| Visitor journey | Home, service directories/detail pages, industries, technology, research, insights, company/about, leadership, careers, contact, projects and case-study areas exist in source. | Page existence does not verify all content, evidence, or availability. |
| Services | Service catalogue and detail-page data in `src/lib/international.ts` and `src/lib/catalog.ts`. | Titles/routes are verified in code; service delivery/status is not. |
| Trust evidence | Repository reports identify illustrative scenarios and no verified client case studies/outcomes in reviewed materials. | Do not present illustrative diagrams as completed client work. |
| Inquiry | Forms and Supabase Edge Function code exist. | Production email delivery, secrets, RLS, retention and live operations require separate production verification. |

## Catalogue structure and service niche notes

The division names below are the proposed six-division mapping recorded in the service-preservation matrix. The existing website source still has eight original categories. Service niche notes below are editorial interpretations of the service title and the deep-audit gap analysis; they are not confirmed Solensa deliverables. Current descriptions are repository copy and are not proof of offer status.

### Digital Transformation & Marketing

- **Source category route:** `/services/digital-transformation/`
- **Proposed business division:** Digital Growth & Marketing
- **Category description in source:** Digital strategy and marketing capabilities aligned with organizational goals and real operating needs.
- **Entry count:** 7

| # | Existing service name | Existing detail URL | Current catalogue description | Niche indicated by title / audit | Priority |
|---:|---|---|---|---|---:|
| 01 | Digital Marketing | `/services/digital-transformation/digital-marketing/` | Digital Marketing aligned with your workflows, systems and business goals. | channel strategy, audience, channel roles, inputs and reporting | P1 |
| 02 | Search Engine Optimization (SEO) | `/services/digital-transformation/search-engine-optimization-seo/` | Search Engine Optimization (SEO) aligned with your workflows, systems and business goals. | query intent, technical/content/authority boundary and measurement | P1 |
| 03 | Technical SEO | `/services/digital-transformation/technical-seo/` | Technical SEO aligned with your workflows, systems and business goals. | crawlability, indexability, rendering, canonicalization, structured data, sitemap and diagnostics | P1 |
| 04 | Content Strategy | `/services/digital-transformation/content-strategy/` | Content Strategy aligned with your workflows, systems and business goals. | audience/search intent, information architecture, editorial ownership and review workflow | P2 |
| 05 | Digital Strategy Consulting | `/services/digital-transformation/digital-strategy-consulting/` | Digital Strategy Consulting aligned with your workflows, systems and business goals. | Objective tree, current-state evidence, strategic options, dependencies, sequencing and decision rights | P2 |
| 06 | Marketing Automation | `/services/digital-transformation/marketing-automation/` | Marketing Automation aligned with your workflows, systems and business goals. | lifecycle triggers, consent, data quality, CRM boundaries and reporting | P2 |
| 07 | Business Process Optimization | `/services/digital-transformation/business-process-optimization/` | Business Process Optimization aligned with your workflows, systems and business goals. | Process map, handoffs, bottleneck evidence, controls, baseline metrics and future-state acceptance | P2 |

### Management Systems & Enterprise Solutions

- **Source category route:** `/services/management-systems/`
- **Proposed business division:** Software Engineering & Development
- **Category description in source:** Enterprise management platforms that connect processes, teams, information and customers across the organization.
- **Entry count:** 22

| # | Existing service name | Existing detail URL | Current catalogue description | Niche indicated by title / audit | Priority |
|---:|---|---|---|---|---:|
| 01 | Enterprise Resource Planning (ERP) Systems | `/services/management-systems/enterprise-resource-planning-erp-systems/` | Connect finance, inventory and operations with an ERP system shaped around your workflows. | process scope; existing-platform setup vs custom build; data migration, integration, roles and cutover | P1 |
| 02 | Customer Relationship Management (CRM) Systems | `/services/management-systems/customer-relationship-management-crm-systems/` | Customer Relationship Management (CRM) Systems aligned with your workflows, systems and business goals. | account/contact model, lifecycle, permissions, pipeline and CRM integration | P2 |
| 03 | Human Resource Management Systems (HRMS) | `/services/management-systems/human-resource-management-systems-hrms/` | Human Resource Management Systems (HRMS) aligned with your workflows, systems and business goals. | workforce lifecycle, roles, privacy, payroll/identity boundary and migration | P2 |
| 04 | Human Capital Management (HCM) Systems | `/services/management-systems/human-capital-management-hcm-systems/` | Human Capital Management (HCM) Systems aligned with your workflows, systems and business goals. | contracts, auth, validation, versioning, errors and documentation | P2 |
| 05 | Project Management Systems | `/services/management-systems/project-management-systems/` | Project Management Systems aligned with your workflows, systems and business goals. | Portfolio/project objects, roles, schedules, dependencies, approval states, reporting and tool interfaces | P2 |
| 06 | Task and Workflow Management Systems | `/services/management-systems/task-and-workflow-management-systems/` | Task and Workflow Management Systems aligned with your workflows, systems and business goals. | Task states, routing rules, approvals, exception paths, notifications and audit history | P2 |
| 07 | Inventory Management Systems | `/services/management-systems/inventory-management-systems/` | Inventory Management Systems aligned with your workflows, systems and business goals. | item/location model, stock events, reconciliation, devices and ERP/order interface | P2 |
| 08 | Warehouse Management Systems | `/services/management-systems/warehouse-management-systems/` | Warehouse Management Systems aligned with your workflows, systems and business goals. | receiving, picking, locations, scanning, traceability and inventory interface | P2 |
| 09 | Supply Chain Management Systems | `/services/management-systems/supply-chain-management-systems/` | Supply Chain Management Systems aligned with your workflows, systems and business goals. | supplier/order/fulfilment events, exceptions, traceability and partner interfaces | P2 |
| 10 | Financial Management Systems | `/services/management-systems/financial-management-systems/` | Financial Management Systems aligned with your workflows, systems and business goals. | transactions, approvals, reconciliation, reporting and access controls | P2 |
| 11 | Accounting Management Systems | `/services/management-systems/accounting-management-systems/` | Accounting Management Systems aligned with your workflows, systems and business goals. | transactions, approvals, reconciliation, reporting and access controls | P2 |
| 12 | Customer Support Management Systems | `/services/management-systems/customer-support-management-systems/` | Customer Support Management Systems aligned with your workflows, systems and business goals. | case queues, routing, response boundaries, knowledge and channel integrations | P2 |
| 13 | Document Management Systems | `/services/management-systems/document-management-systems/` | Document Management Systems aligned with your workflows, systems and business goals. | content lifecycle, metadata, access, versioning, retention, search and migration | P2 |
| 14 | Enterprise Content Management Systems | `/services/management-systems/enterprise-content-management-systems/` | Enterprise Content Management Systems aligned with your workflows, systems and business goals. | Content types, permissions, records/retention, versioning, search, workflow and repository migration | P2 |
| 15 | Learning Management Systems (LMS) | `/services/management-systems/learning-management-systems-lms/` | Learning Management Systems (LMS) aligned with your workflows, systems and business goals. | Course/catalogue, enrolment, assessment, learner roles, accessibility, progress records and identity/content interfaces | P2 |
| 16 | School and Education Management Systems | `/services/management-systems/school-and-education-management-systems/` | School and Education Management Systems aligned with your workflows, systems and business goals. | Student/guardian/teacher roles, enrolment, attendance, timetable, records, privacy and school-system interfaces | P2 |
| 17 | Healthcare Management Systems | `/services/management-systems/healthcare-management-systems/` | Healthcare Management Systems aligned with your workflows, systems and business goals. | clinical/administrative boundary, privacy, audit, interoperability and safety review | P2 |
| 18 | Fleet Management Systems | `/services/management-systems/fleet-management-systems/` | Fleet Management Systems aligned with your workflows, systems and business goals. | vehicle records, dispatch, maintenance, location/telematics and offline constraints | P2 |
| 19 | Asset Management Systems | `/services/management-systems/asset-management-systems/` | Asset Management Systems aligned with your workflows, systems and business goals. | Asset identity, custody/location, lifecycle, maintenance events, audit and finance/operations interfaces | P2 |
| 20 | Business Intelligence Dashboards | `/services/management-systems/business-intelligence-dashboards/` | Business Intelligence Dashboards aligned with your workflows, systems and business goals. | Metric definitions, lineage, refresh cadence, filters, permissions, data quality and decision context | P2 |
| 21 | Custom Enterprise Management Platforms | `/services/management-systems/custom-enterprise-management-platforms/` | Custom Enterprise Management Platforms aligned with your workflows, systems and business goals. | Domain model, organization-specific workflows, roles, reporting, interfaces and boundary versus ERP/CRM | P2 |
| 22 | Business Process Automation Systems | `/services/management-systems/business-process-automation-systems/` | Business Process Automation Systems aligned with your workflows, systems and business goals. | Candidate workflow, trigger/action rules, exceptions, approval gates, audit and manual fallback | P2 |

### Software Development

- **Source category route:** `/services/software-development/`
- **Proposed business division:** Software Engineering & Development
- **Category description in source:** Custom applications and software platforms developed around specific operating requirements.
- **Entry count:** 21

| # | Existing service name | Existing detail URL | Current catalogue description | Niche indicated by title / audit | Priority |
|---:|---|---|---|---|---:|
| 01 | Custom Software Engineering | `/services/software-development/custom-software-engineering/` | Custom Software Engineering aligned with your workflows, systems and business goals. | Requirements, domain model, architecture alternatives, quality attributes, acceptance tests and operating ownership | P1 |
| 02 | Enterprise Software Development | `/services/software-development/enterprise-software-development/` | Enterprise Software Development aligned with your workflows, systems and business goals. | Multiple roles/workflows, security boundaries, integration contracts, release coordination and operational ownership | P2 |
| 03 | Business Software Development | `/services/software-development/business-software-development/` | Business Software Development aligned with your workflows, systems and business goals. | Business user roles, core tasks, information model, reporting, permissions and integration boundaries | P2 |
| 04 | Desktop Application Development | `/services/software-development/desktop-application-development/` | Desktop Application Development aligned with your workflows, systems and business goals. | Target OS/version, installation/update, device/hardware access, offline use, permissions and support lifecycle | P2 |
| 05 | Web-Based Software Development | `/services/software-development/web-based-software-development/` | Web-Based Software Development aligned with your workflows, systems and business goals. | Browser support, authentication, application state, accessibility, API contracts and performance needs | P2 |
| 06 | Cloud-Based Software Development | `/services/software-development/cloud-based-software-development/` | Cloud-Based Software Development aligned with your workflows, systems and business goals. | Runtime/deployment model, identity, data residency, resilience, observability and provider responsibility | P2 |
| 07 | SaaS Platform Development | `/services/software-development/saas-platform-development/` | SaaS Platform Development aligned with your workflows, systems and business goals. | Tenant onboarding, subscription boundary, identity, isolation, billing, support and service-level responsibility | P2 |
| 08 | Multi-Tenant Software Architecture | `/services/software-development/multi-tenant-software-architecture/` | Multi-Tenant Software Architecture aligned with your workflows, systems and business goals. | Tenant isolation, authorization, data partitioning, noisy-neighbour controls, migrations and observability | P2 |
| 09 | Software Modernization | `/services/software-development/software-modernization/` | Software Modernization aligned with your workflows, systems and business goals. | current-state inventory, dependencies, transition, compatibility and rollback | P2 |
| 10 | Legacy System Modernization | `/services/software-development/legacy-system-modernization/` | Legacy System Modernization aligned with your workflows, systems and business goals. | current-state inventory, dependencies, transition, compatibility and rollback | P2 |
| 11 | Software Maintenance and Support | `/services/software-development/software-maintenance-and-support/` | Software Maintenance and Support aligned with your workflows, systems and business goals. | supported versions, patching, incident workflow, access and support boundary | P2 |
| 12 | API Development | `/services/software-development/api-development/` | API Development aligned with your workflows, systems and business goals. | contracts, auth, validation, versioning, errors and documentation | P2 |
| 13 | API Integration | `/services/software-development/api-integration/` | API Integration aligned with your workflows, systems and business goals. | contracts, auth, validation, versioning, errors and documentation | P2 |
| 14 | Third-Party Software Integration | `/services/software-development/third-party-software-integration/` | Third-Party Software Integration aligned with your workflows, systems and business goals. | Vendor API/permissions, field mapping, sync direction, retries, error ownership and contract changes | P2 |
| 15 | Database Design and Development | `/services/software-development/database-design-and-development/` | Database Design and Development aligned with your workflows, systems and business goals. | data model, migration, indexes, access, backup and recovery | P2 |
| 16 | Backend Development | `/services/software-development/backend-development/` | Backend Development aligned with your workflows, systems and business goals. | Service boundaries, data access, authz/authn, validation, error contract, observability and deployment ownership | P2 |
| 17 | Frontend Development | `/services/software-development/frontend-development/` | Frontend Development aligned with your workflows, systems and business goals. | User journeys, interface states, accessibility, responsive behavior, API contract and supported browsers | P2 |
| 18 | Cloud Application Development | `/services/software-development/cloud-application-development/` | Cloud Application Development aligned with your workflows, systems and business goals. | Cloud workload, account/region, identity/network boundaries, resilience, monitoring and cost/operations responsibility | P2 |
| 19 | Software Architecture Design | `/services/software-development/software-architecture-design/` | Software Architecture Design aligned with your workflows, systems and business goals. | Quality attributes, system boundaries, trade-offs, dependencies, ADRs and deployment/operations assumptions | P2 |
| 20 | System Integration | `/services/software-development/system-integration/` | System Integration aligned with your workflows, systems and business goals. | System-of-record map, data semantics, interface contracts, synchronization, retries and monitoring | P2 |
| 21 | Quality Assurance and Software Testing | `/services/software-development/quality-assurance-and-software-testing/` | Quality Assurance and Software Testing aligned with your workflows, systems and business goals. | Test levels, acceptance criteria, risk coverage, environment/device matrix, defect triage and release evidence | P2 |

### Website Development

- **Source category route:** `/services/website-development/`
- **Proposed business division:** Software Engineering & Development
- **Category description in source:** Corporate, enterprise and commerce websites designed for performance, accessibility and maintainability.
- **Entry count:** 19

| # | Existing service name | Existing detail URL | Current catalogue description | Niche indicated by title / audit | Priority |
|---:|---|---|---|---|---:|
| 01 | Corporate Website Development | `/services/website-development/corporate-website-development/` | Corporate Website Development aligned with your workflows, systems and business goals. | audience, content model, accessibility, CMS, interfaces, performance and maintenance | P2 |
| 02 | Enterprise Website Development | `/services/website-development/enterprise-website-development/` | Enterprise Website Development aligned with your workflows, systems and business goals. | Multi-audience information architecture, content governance, localization, accessibility, integrations and publishing roles | P2 |
| 03 | Business Website Development | `/services/website-development/business-website-development/` | Business Website Development aligned with your workflows, systems and business goals. | audience, content model, accessibility, CMS, interfaces, performance and maintenance | P2 |
| 04 | E-commerce Website Development | `/services/website-development/e-commerce-website-development/` | E-commerce Website Development aligned with your workflows, systems and business goals. | catalogue, checkout, payment, fulfilment, accessibility and analytics | P2 |
| 05 | Custom Website Development | `/services/website-development/custom-website-development/` | Custom Website Development aligned with your workflows, systems and business goals. | audience, content model, accessibility, CMS, interfaces, performance and maintenance | P2 |
| 06 | Web Application Development | `/services/website-development/web-application-development/` | Web Application Development aligned with your workflows, systems and business goals. | Interactive workflows, identity/roles, client/server boundaries, API/data contracts, accessibility and testing | P2 |
| 07 | Progressive Web Application Development | `/services/website-development/progressive-web-application-development/` | Progressive Web Application Development aligned with your workflows, systems and business goals. | Installability, offline/cache behavior, update lifecycle, push permission, browser support and accessibility | P2 |
| 08 | SaaS Website Development | `/services/website-development/saas-website-development/` | SaaS Website Development aligned with your workflows, systems and business goals. | audience, content model, accessibility, CMS, interfaces, performance and maintenance | P2 |
| 09 | CMS Development | `/services/website-development/cms-development/` | CMS Development aligned with your workflows, systems and business goals. | Content types, editorial roles, workflow, localization, search, migration and publishing governance | P2 |
| 10 | Custom CMS Development | `/services/website-development/custom-cms-development/` | Custom CMS Development aligned with your workflows, systems and business goals. | Custom content model, editor UX, permissions, workflow, APIs, localization and migration path | P2 |
| 11 | Website Redesign | `/services/website-development/website-redesign/` | Website Redesign aligned with your workflows, systems and business goals. | audience, content model, accessibility, CMS, interfaces, performance and maintenance | P2 |
| 12 | Website Migration | `/services/website-development/website-migration/` | Website Migration aligned with your workflows, systems and business goals. | content/data inventory, mapping, cutover, rollback and continuity | P2 |
| 13 | Website Maintenance | `/services/website-development/website-maintenance/` | Website Maintenance aligned with your workflows, systems and business goals. | supported versions, patching, incident workflow, access and support boundary | P2 |
| 14 | Website Security and Optimization | `/services/website-development/website-security-and-optimization/` | Website Security and Optimization aligned with your workflows, systems and business goals. | audience, content model, accessibility, CMS, interfaces, performance and maintenance | P2 |
| 15 | Website Performance Optimization | `/services/website-development/website-performance-optimization/` | Website Performance Optimization aligned with your workflows, systems and business goals. | audience, content model, accessibility, CMS, interfaces, performance and maintenance | P2 |
| 16 | Responsive Website Development | `/services/website-development/responsive-website-development/` | Responsive Website Development aligned with your workflows, systems and business goals. | audience, content model, accessibility, CMS, interfaces, performance and maintenance | P2 |
| 17 | Web Portal Development | `/services/website-development/web-portal-development/` | Web Portal Development aligned with your workflows, systems and business goals. | Authenticated audiences, role-based access, records, workflows, accessibility and system interfaces | P2 |
| 18 | Landing Page Development | `/services/website-development/landing-page-development/` | Landing Page Development aligned with your workflows, systems and business goals. | Campaign audience, conversion action, approved claims, accessibility, consent-aware tracking and experiments | P2 |
| 19 | Website Architecture and Technical Implementation | `/services/website-development/website-architecture-and-technical-implementation/` | Website Architecture and Technical Implementation aligned with your workflows, systems and business goals. | audience, content model, accessibility, CMS, interfaces, performance and maintenance | P2 |

### Mobile Application Development

- **Source category route:** `/services/mobile-application-development/`
- **Proposed business division:** Software Engineering & Development
- **Category description in source:** Mobile applications engineered for the devices, workflows and services organizations rely on.
- **Entry count:** 15

| # | Existing service name | Existing detail URL | Current catalogue description | Niche indicated by title / audit | Priority |
|---:|---|---|---|---|---:|
| 01 | Android Application Development | `/services/mobile-application-development/android-application-development/` | Android Application Development aligned with your workflows, systems and business goals. | Android API/OS matrix, device form factors, permissions, signing, offline behavior and Play release ownership | P2 |
| 02 | iOS Application Development | `/services/mobile-application-development/ios-application-development/` | iOS Application Development aligned with your workflows, systems and business goals. | iOS version/device matrix, system permissions, signing, offline behavior, accessibility and App Store release | P2 |
| 03 | Cross-Platform Application Development | `/services/mobile-application-development/cross-platform-application-development/` | Cross-Platform Application Development aligned with your workflows, systems and business goals. | Shared vs native feature boundary, platform parity, plugin dependencies, performance and store release | P2 |
| 04 | Native Mobile Application Development | `/services/mobile-application-development/native-mobile-application-development/` | Native Mobile Application Development aligned with your workflows, systems and business goals. | device/OS scope, API/data, accessibility, offline behavior, testing and release | P2 |
| 05 | Flutter Application Development | `/services/mobile-application-development/flutter-application-development/` | Flutter Application Development aligned with your workflows, systems and business goals. | Flutter/Dart scope, plugin/native boundaries, OS matrix, accessibility, offline behavior and store pipeline | P2 |
| 06 | React Native Application Development | `/services/mobile-application-development/react-native-application-development/` | React Native Application Development aligned with your workflows, systems and business goals. | React Native/runtime scope, native modules, dependency upgrades, OS matrix, accessibility and release pipeline | P2 |
| 07 | Enterprise Mobile Applications | `/services/mobile-application-development/enterprise-mobile-applications/` | Enterprise Mobile Applications aligned with your workflows, systems and business goals. | Managed device/identity, user roles, API access, offline use, distribution and enterprise support boundaries | P2 |
| 08 | Business Mobile Applications | `/services/mobile-application-development/business-mobile-applications/` | Business Mobile Applications aligned with your workflows, systems and business goals. | device/OS scope, API/data, accessibility, offline behavior, testing and release | P2 |
| 09 | E-commerce Mobile Applications | `/services/mobile-application-development/e-commerce-mobile-applications/` | E-commerce Mobile Applications aligned with your workflows, systems and business goals. | catalogue, checkout, payment, fulfilment, accessibility and analytics | P2 |
| 10 | Custom Mobile Application Development | `/services/mobile-application-development/custom-mobile-application-development/` | Custom Mobile Application Development aligned with your workflows, systems and business goals. | device/OS scope, API/data, accessibility, offline behavior, testing and release | P2 |
| 11 | Mobile API Integration | `/services/mobile-application-development/mobile-api-integration/` | Mobile API Integration aligned with your workflows, systems and business goals. | contracts, auth, validation, versioning, errors and documentation | P2 |
| 12 | Mobile Application UI/UX Development | `/services/mobile-application-development/mobile-application-ui-ux-development/` | Mobile Application UI/UX Development aligned with your workflows, systems and business goals. | device/OS scope, API/data, accessibility, offline behavior, testing and release | P2 |
| 13 | Mobile Application Testing | `/services/mobile-application-development/mobile-application-testing/` | Mobile Application Testing aligned with your workflows, systems and business goals. | device/OS scope, API/data, accessibility, offline behavior, testing and release | P2 |
| 14 | Mobile Application Maintenance | `/services/mobile-application-development/mobile-application-maintenance/` | Mobile Application Maintenance aligned with your workflows, systems and business goals. | supported versions, patching, incident workflow, access and support boundary | P2 |
| 15 | Mobile Application Modernization | `/services/mobile-application-development/mobile-application-modernization/` | Mobile Application Modernization aligned with your workflows, systems and business goals. | current-state inventory, dependencies, transition, compatibility and rollback | P2 |

### Artificial Intelligence & Intelligent Systems

- **Source category route:** `/services/artificial-intelligence/`
- **Proposed business division:** AI & Intelligent Systems
- **Category description in source:** Custom AI systems that analyze data, automate workflows and support more informed decisions.
- **Entry count:** 22

| # | Existing service name | Existing detail URL | Current catalogue description | Niche indicated by title / audit | Priority |
|---:|---|---|---|---|---:|
| 01 | Custom AI Software Development | `/services/artificial-intelligence/custom-ai-software-development/` | Custom AI Software Development aligned with your workflows, systems and business goals. | Use-case boundary, data provenance, evaluation, human review, privacy and deployment limits | P2 |
| 02 | AI Application Development | `/services/artificial-intelligence/ai-application-development/` | AI Application Development aligned with your workflows, systems and business goals. | Use-case boundary, data provenance, evaluation, human review, privacy and deployment limits | P1 |
| 03 | AI-Powered Business Solutions | `/services/artificial-intelligence/ai-powered-business-solutions/` | AI-Powered Business Solutions aligned with your workflows, systems and business goals. | Use-case boundary, data provenance, evaluation, human review, privacy and deployment limits | P2 |
| 04 | Machine Learning Solutions | `/services/artificial-intelligence/machine-learning-solutions/` | Machine Learning Solutions aligned with your workflows, systems and business goals. | problem framing, dataset, baseline, evaluation split, error and drift | P2 |
| 05 | Deep Learning Solutions | `/services/artificial-intelligence/deep-learning-solutions/` | Deep Learning Solutions aligned with your workflows, systems and business goals. | Use-case boundary, data provenance, evaluation, human review, privacy and deployment limits | P2 |
| 06 | Generative AI Applications | `/services/artificial-intelligence/generative-ai-applications/` | Generative AI Applications aligned with your workflows, systems and business goals. | task/model boundary, prompt/data, retrieval if present, evaluation and human review | P2 |
| 07 | Large Language Model (LLM) Integration | `/services/artificial-intelligence/large-language-model-llm-integration/` | Large Language Model (LLM) Integration aligned with your workflows, systems and business goals. | task/model boundary, prompt/data, retrieval if present, evaluation and human review | P2 |
| 08 | Natural Language Processing (NLP) | `/services/artificial-intelligence/natural-language-processing-nlp/` | Natural Language Processing (NLP) aligned with your workflows, systems and business goals. | Use-case boundary, data provenance, evaluation, human review, privacy and deployment limits | P2 |
| 09 | Computer Vision Systems | `/services/artificial-intelligence/computer-vision-systems/` | Computer Vision Systems aligned with your workflows, systems and business goals. | visual task, dataset, evaluation, operating conditions and hardware | P2 |
| 10 | Predictive Analytics | `/services/artificial-intelligence/predictive-analytics/` | Predictive Analytics aligned with your workflows, systems and business goals. | target definition, data leakage, baseline, horizon and uncertainty | P2 |
| 11 | Intelligent Data Processing | `/services/artificial-intelligence/intelligent-data-processing/` | Intelligent Data Processing aligned with your workflows, systems and business goals. | Use-case boundary, data provenance, evaluation, human review, privacy and deployment limits | P2 |
| 12 | AI-Based Image and Video Analysis | `/services/artificial-intelligence/ai-based-image-and-video-analysis/` | AI-Based Image and Video Analysis aligned with your workflows, systems and business goals. | Use-case boundary, data provenance, evaluation, human review, privacy and deployment limits | P2 |
| 13 | AI-Powered Recommendation Systems | `/services/artificial-intelligence/ai-powered-recommendation-systems/` | AI-Powered Recommendation Systems aligned with your workflows, systems and business goals. | Use-case boundary, data provenance, evaluation, human review, privacy and deployment limits | P2 |
| 14 | Intelligent Automation | `/services/artificial-intelligence/intelligent-automation/` | Intelligent Automation aligned with your workflows, systems and business goals. | Use-case boundary, data provenance, evaluation, human review, privacy and deployment limits | P2 |
| 15 | AI Workflow Automation | `/services/artificial-intelligence/ai-workflow-automation/` | AI Workflow Automation aligned with your workflows, systems and business goals. | Use-case boundary, data provenance, evaluation, human review, privacy and deployment limits | P2 |
| 16 | Business Process Automation | `/services/artificial-intelligence/business-process-automation/` | Business Process Automation aligned with your workflows, systems and business goals. | Use-case boundary, data provenance, evaluation, human review, privacy and deployment limits | P2 |
| 17 | AI Chatbot Development | `/services/artificial-intelligence/ai-chatbot-development/` | AI Chatbot Development aligned with your workflows, systems and business goals. | task limits, grounded sources, permissions, escalation, retention and evaluation | P2 |
| 18 | AI Virtual Assistant Development | `/services/artificial-intelligence/ai-virtual-assistant-development/` | AI Virtual Assistant Development aligned with your workflows, systems and business goals. | Use-case boundary, data provenance, evaluation, human review, privacy and deployment limits | P2 |
| 19 | AI API Integration | `/services/artificial-intelligence/ai-api-integration/` | AI API Integration aligned with your workflows, systems and business goals. | contracts, auth, validation, versioning, errors and documentation | P2 |
| 20 | Enterprise AI Integration | `/services/artificial-intelligence/enterprise-ai-integration/` | Enterprise AI Integration aligned with your workflows, systems and business goals. | Model/service boundary, identity and data access, evaluation, governance, monitoring and human review | P2 |
| 21 | AI Data Analysis Platforms | `/services/artificial-intelligence/ai-data-analysis-platforms/` | AI Data Analysis Platforms aligned with your workflows, systems and business goals. | Use-case boundary, data provenance, evaluation, human review, privacy and deployment limits | P2 |
| 22 | Intelligent Decision-Support Systems | `/services/artificial-intelligence/intelligent-decision-support-systems/` | Intelligent Decision-Support Systems aligned with your workflows, systems and business goals. | Use-case boundary, data provenance, evaluation, human review, privacy and deployment limits | P2 |

### Research & Development (R&D)

- **Source category route:** `/services/research-development/`
- **Proposed business division:** Research & Development
- **Category description in source:** Software, AI and applied engineering research that moves technology concepts toward validated products and systems.
- **Entry count:** 20

| # | Existing service name | Existing detail URL | Current catalogue description | Niche indicated by title / audit | Priority |
|---:|---|---|---|---|---:|
| 01 | Artificial Intelligence Research | `/services/research-development/artificial-intelligence-research/` | Artificial Intelligence Research aligned with your workflows, systems and business goals. | Research question, method, inputs, evaluation, limitations and maturity | P2 |
| 02 | Machine Learning Research | `/services/research-development/machine-learning-research/` | Machine Learning Research aligned with your workflows, systems and business goals. | problem framing, dataset, baseline, evaluation split, error and drift | P2 |
| 03 | Deep Learning Research | `/services/research-development/deep-learning-research/` | Deep Learning Research aligned with your workflows, systems and business goals. | Research question, method, inputs, evaluation, limitations and maturity | P2 |
| 04 | Generative AI Research | `/services/research-development/generative-ai-research/` | Generative AI Research aligned with your workflows, systems and business goals. | task/model boundary, prompt/data, retrieval if present, evaluation and human review | P2 |
| 05 | Intelligent Systems Research | `/services/research-development/intelligent-systems-research/` | Intelligent Systems Research aligned with your workflows, systems and business goals. | Research question, method, inputs, evaluation, limitations and maturity | P2 |
| 06 | Emerging Software Technology Research | `/services/research-development/emerging-software-technology-research/` | Emerging Software Technology Research aligned with your workflows, systems and business goals. | Research question, method, inputs, evaluation, limitations and maturity | P2 |
| 07 | Advanced Data Processing Research | `/services/research-development/advanced-data-processing-research/` | Advanced Data Processing Research aligned with your workflows, systems and business goals. | Research question, method, inputs, evaluation, limitations and maturity | P2 |
| 08 | Computer Vision Research | `/services/research-development/computer-vision-research/` | Computer Vision Research aligned with your workflows, systems and business goals. | visual task, dataset, evaluation, operating conditions and hardware | P2 |
| 09 | Advanced Engineering Research | `/services/research-development/advanced-engineering-research/` | Advanced Engineering Research aligned with your workflows, systems and business goals. | Research question, method, inputs, evaluation, limitations and maturity | P2 |
| 10 | Applied Technology Research | `/services/research-development/applied-technology-research/` | Applied Technology Research aligned with your workflows, systems and business goals. | Research question, method, inputs, evaluation, limitations and maturity | P2 |
| 11 | Computational Engineering Research | `/services/research-development/computational-engineering-research/` | Computational Engineering Research aligned with your workflows, systems and business goals. | Research question, method, inputs, evaluation, limitations and maturity | P2 |
| 12 | Materials Research | `/services/research-development/materials-research/` | Materials Research aligned with your workflows, systems and business goals. | Research question, method, inputs, evaluation, limitations and maturity | P2 |
| 13 | Product Research and Development | `/services/research-development/product-research-and-development/` | Product Research and Development aligned with your workflows, systems and business goals. | Research question, method, inputs, evaluation, limitations and maturity | P2 |
| 14 | Technology Feasibility Studies | `/services/research-development/technology-feasibility-studies/` | Technology Feasibility Studies aligned with your workflows, systems and business goals. | research question, assumptions, method, evaluation and limitations | P2 |
| 15 | Conceptual System Design | `/services/research-development/conceptual-system-design/` | Conceptual System Design aligned with your workflows, systems and business goals. | Research question, method, inputs, evaluation, limitations and maturity | P2 |
| 16 | Engineering Prototyping | `/services/research-development/engineering-prototyping/` | Engineering Prototyping aligned with your workflows, systems and business goals. | concept vs prototype vs test evidence vs production readiness | P2 |
| 17 | Experimental Engineering | `/services/research-development/experimental-engineering/` | Experimental Engineering aligned with your workflows, systems and business goals. | Research question, method, inputs, evaluation, limitations and maturity | P2 |
| 18 | Emerging Technology Investigation | `/services/research-development/emerging-technology-investigation/` | Emerging Technology Investigation aligned with your workflows, systems and business goals. | Research question, method, inputs, evaluation, limitations and maturity | P2 |
| 19 | Technology Demonstrator Development | `/services/research-development/technology-demonstrator-development/` | Technology Demonstrator Development aligned with your workflows, systems and business goals. | Research question, method, inputs, evaluation, limitations and maturity | P2 |
| 20 | Experimental Product Development | `/services/research-development/experimental-product-development/` | Experimental Product Development aligned with your workflows, systems and business goals. | Research question, method, inputs, evaluation, limitations and maturity | P2 |

### Cloud, Infrastructure & Technology Integration

- **Source category route:** `/services/cloud-infrastructure/`
- **Proposed business division:** Cloud & Digital Infrastructure
- **Category description in source:** Cloud, infrastructure and integration capabilities for dependable applications, data platforms and connected operations.
- **Entry count:** 11

| # | Existing service name | Existing detail URL | Current catalogue description | Niche indicated by title / audit | Priority |
|---:|---|---|---|---|---:|
| 01 | Cloud Infrastructure Consulting | `/services/cloud-infrastructure/cloud-infrastructure-consulting/` | Cloud Infrastructure Consulting aligned with your workflows, systems and business goals. | Current estate/workload inventory, security, resilience, cost, operating model and architecture options | P2 |
| 02 | Cloud Application Development | `/services/cloud-infrastructure/cloud-application-development/` | Cloud Application Development aligned with your workflows, systems and business goals. | Cloud workload, account/region, identity/network boundaries, resilience, monitoring and cost/operations responsibility | P2 |
| 03 | Cloud Migration | `/services/cloud-infrastructure/cloud-migration/` | Cloud Migration aligned with your workflows, systems and business goals. | content/data inventory, mapping, cutover, rollback and continuity | P1 |
| 04 | Cloud System Integration | `/services/cloud-infrastructure/cloud-system-integration/` | Cloud System Integration aligned with your workflows, systems and business goals. | identity/network boundaries, data flow, sync, errors and monitoring | P2 |
| 05 | Database Infrastructure Development | `/services/cloud-infrastructure/database-infrastructure-development/` | Database Infrastructure Development aligned with your workflows, systems and business goals. | data model, migration, indexes, access, backup and recovery | P2 |
| 06 | Enterprise Infrastructure Planning | `/services/cloud-infrastructure/enterprise-infrastructure-planning/` | Enterprise Infrastructure Planning aligned with your workflows, systems and business goals. | Estate inventory, capacity, lifecycle, resilience, security, dependencies and phased modernization options | P2 |
| 07 | Server and Application Deployment | `/services/cloud-infrastructure/server-and-application-deployment/` | Server and Application Deployment aligned with your workflows, systems and business goals. | Build/release process, environment promotion, secrets, rollback, post-deploy checks and handover | P2 |
| 08 | Infrastructure Monitoring | `/services/cloud-infrastructure/infrastructure-monitoring/` | Infrastructure Monitoring aligned with your workflows, systems and business goals. | signals, thresholds, incident routing, retention and escalation | P2 |
| 09 | Data Management Solutions | `/services/cloud-infrastructure/data-management-solutions/` | Data Management Solutions aligned with your workflows, systems and business goals. | Data ownership, lifecycle, quality, access, lineage, retention, integration and governance | P2 |
| 10 | Software Deployment and Maintenance | `/services/cloud-infrastructure/software-deployment-and-maintenance/` | Software Deployment and Maintenance aligned with your workflows, systems and business goals. | supported versions, patching, incident workflow, access and support boundary | P2 |
| 11 | Technology Infrastructure Integration | `/services/cloud-infrastructure/technology-infrastructure-integration/` | Technology Infrastructure Integration aligned with your workflows, systems and business goals. | Network/identity boundary, dependencies, interface map, migration sequence, monitoring and recovery | P2 |

## Configured countries/markets and service visibility

**Important:** the status labels below mirror code configuration only. They must not be interpreted as an answer to ?where does Solensa actually sell or deliver this service?? The owner must verify commercial availability, sanctions/regulatory constraints, service-specific exceptions, contracting entity, local presence (if claimed), and delivery logistics. Source sets availability at category/service level; it does not separately record country-specific service status.

| Market route | Name / type | Source configuration | Configured service categories | Owner confirmation needed |
|---|---|---|---|---|
| `/locations/united-states/` | United States (country; US) | `full-commercial`; languages: "en" | Digital Transformation & Marketing, Management Systems & Enterprise Solutions, Software Development, Website Development, Mobile Application Development, Artificial Intelligence & Intelligent Systems, Research & Development (R&D), Cloud, Infrastructure & Technology Integration | Verify whether Solensa currently accepts and can deliver work in this market; verify restrictions and each service individually. |
| `/locations/canada/` | Canada (country; CA) | `full-commercial`; languages: "en", "fr" | Digital Transformation & Marketing, Management Systems & Enterprise Solutions, Software Development, Website Development, Mobile Application Development, Artificial Intelligence & Intelligent Systems, Research & Development (R&D), Cloud, Infrastructure & Technology Integration | Verify whether Solensa currently accepts and can deliver work in this market; verify restrictions and each service individually. |
| `/locations/united-kingdom/` | United Kingdom (country; GB) | `full-commercial`; languages: "en" | Digital Transformation & Marketing, Management Systems & Enterprise Solutions, Software Development, Website Development, Mobile Application Development, Artificial Intelligence & Intelligent Systems, Research & Development (R&D), Cloud, Infrastructure & Technology Integration | Verify whether Solensa currently accepts and can deliver work in this market; verify restrictions and each service individually. |
| `/locations/ukraine/` | Ukraine (country; UA) | `standard-international`; languages: "en" | Digital Transformation & Marketing, Management Systems & Enterprise Solutions, Software Development, Website Development, Mobile Application Development | Verify whether Solensa currently accepts and can deliver work in this market; verify restrictions and each service individually. |
| `/locations/russia/` | Russia (country; RU) | `standard-international`; languages: "en" | Digital Transformation & Marketing, Management Systems & Enterprise Solutions, Software Development, Website Development, Mobile Application Development | Verify whether Solensa currently accepts and can deliver work in this market; verify restrictions and each service individually. |
| `/locations/united-arab-emirates/` | United Arab Emirates (country; AE) | `full-commercial`; languages: "en", "ar" | Digital Transformation & Marketing, Management Systems & Enterprise Solutions, Software Development, Website Development, Mobile Application Development, Artificial Intelligence & Intelligent Systems, Research & Development (R&D), Cloud, Infrastructure & Technology Integration | Verify whether Solensa currently accepts and can deliver work in this market; verify restrictions and each service individually. |
| `/locations/europe/` | Europe (region; EU) | `standard-international`; languages: "en" | Digital Transformation & Marketing, Management Systems & Enterprise Solutions, Software Development, Website Development, Mobile Application Development | Verify whether Solensa currently accepts and can deliver work in this market; verify restrictions and each service individually. |
| `/locations/australia/` | Australia (country; AU) | `standard-international`; languages: "en" | Digital Transformation & Marketing, Management Systems & Enterprise Solutions, Software Development, Website Development, Mobile Application Development | Verify whether Solensa currently accepts and can deliver work in this market; verify restrictions and each service individually. |
| `/locations/china/` | China (country; CN) | `standard-international`; languages: "en" | Digital Transformation & Marketing, Management Systems & Enterprise Solutions, Software Development, Website Development, Mobile Application Development | Verify whether Solensa currently accepts and can deliver work in this market; verify restrictions and each service individually. |
| `/locations/qatar/` | Qatar (country; QA) | `standard-international`; languages: "en", "ar" | Digital Transformation & Marketing, Management Systems & Enterprise Solutions, Software Development, Website Development, Mobile Application Development | Verify whether Solensa currently accepts and can deliver work in this market; verify restrictions and each service individually. |

### Market configuration groups

- **Full-commercial config:** United States, Canada, United Kingdom, United Arab Emirates. Code includes all eight source service categories. This label is an implementation enum only.
- **Standard-international config:** Ukraine, Russia, Europe (region), Australia, China, Qatar. Code includes Digital Transformation & Marketing, Management Systems & Enterprise Solutions, Software Development, Website Development, and Mobile Application Development. AI, R&D, and Cloud category routes are not included by this category set. This does not prove that any listed service is actually sold or prohibited in those markets.
- **Default/no selected market:** `getAvailableCategoryIds(null)` returns the standard category set. Confirm this UX reflects the intended business policy.
- **Additional code fact:** market records have `contactInformation: null` and `inquiryDestination: null`. Market-specific contact routing is not configured in these records.

## Division-level view

| Proposed division | Current source categories | Count | Readout |
|---|---|---:|---|
| Software Engineering & Development | Management Systems & Enterprise Solutions, Software Development, Website Development, Mobile Application Development | 77 | Existing catalogue coverage; retain each entry and route. |
| AI & Intelligent Systems | Artificial Intelligence & Intelligent Systems | 22 | Existing catalogue coverage; retain each entry and route. |
| Cloud & Digital Infrastructure | Cloud, Infrastructure & Technology Integration | 11 | Existing catalogue coverage; retain each entry and route. |
| Digital Growth & Marketing | Digital Transformation & Marketing | 7 | Existing catalogue coverage; retain each entry and route. |
| Research & Development | Research & Development (R&D) | 20 | Existing catalogue coverage; retain each entry and route. |
| Aerospace & Drone Systems | No service category | 0 | Not represented as a service category. Aerospace wording in illustrative homepage copy is not service evidence. |

## Service-detail implementation and content status

- Detail paths are generated from each source category slug plus the service slug. The dynamic route and metadata generation are in `src/app/services/[division]/[slug]/page.tsx`.
- Most entries use the same title-based description formula. ERP has a distinct short description, which should be preserved unless separately approved.
- The shared template supplies common problem text, four capability bullets, five technology tags, five industry labels, approach stages, outcome language, related services and FAQ structure. Those generic sections should not be treated as verified scope for any individual service.
- Page metadata uses the service title and description, generic keywords, and canonical helper. Each detail template emits `Service` JSON-LD. The canonical helper selects one target for duplicate slugs; the two Cloud Application Development category entries have separate source routes but one canonical target.
- Audit notes label each niche focus as a recommended topic rather than a claim. Use the table above as a navigation/inventory aid; use the owner-confirmation worksheet before drafting public claims.

## Owner verification still required

For every service, retain the company-wide status as ?currently offered per owner statement? and record buyer, use cases, exclusions, included work, inputs, deliverables, supported technologies/integrations, dependencies, acceptance criteria, deployment/support ownership, delivery model, licensing, territory, independent evidence, prohibited claims, and named business/technical approvals.

High-risk questions to resolve before service copy is drafted:

- Digital marketing: delivered channels, strategy/execution, creative inputs, analytics and paid-ad responsibility.
- SEO and Technical SEO: scope boundaries, implementation responsibility, access, measurements, and explicit non-guarantees.
- ERP: vendor/platform evidence, configuration vs custom build, process scope, migration, permissions, testing and cutover.
- Custom software: product/tool/extension scope, delivery stages, deployment ownership and handover.
- AI application development: supported application types, providers, data/storage, evaluation, human oversight, failures, agents/RAG/training and operational responsibility.
- Cloud migration: source/target, migration/cutover/rollback/validation, downtime, account/security/operations owner, and whether DevOps is included.
- Markets: actual sale/delivery countries and any legal, regulatory, licensing, vendor, language, or contract limitations.

## Source index

- `src/lib/international.ts` ? eight service categories, exact catalogue titles, markets, category sets, locales and availability functions.
- `src/lib/catalog.ts` ? generated service records, descriptions, shared fields and canonical selection.
- `src/app/services/[division]/[slug]/page.tsx` ? dynamic service route, metadata, canonical output and static parameters.
- `src/components/service-template.tsx` ? shared service detail presentation and `Service` JSON-LD.
- `src/lib/service-architecture.ts` ? separate six-group primary-service presentation and legacy mapping; not the same taxonomy as the proposed six business divisions.
- `docs/solensa-service-preservation-matrix.md` ? KEEP / IMPROVE / REVIEW / ADD classification and exact routes.
- `docs/solensa-service-content-deep-audit.md` ? individualized niche questions, content gaps and priorities.
- `docs/solensa-p1-service-owner-confirmation.md` ? detailed P1 confirmation worksheet.

## Conclusion

Solensa's website currently presents a broad technology-services catalogue spanning marketing, enterprise systems, custom software, websites, mobile applications, AI, R&D, and cloud infrastructure. The owner statement confirms current offer status for all 137 entries. Exact service scope, supported stack, geographic/commercial availability, delivery evidence, and publication permissions remain unverified and must not be inferred from catalogue entries.
