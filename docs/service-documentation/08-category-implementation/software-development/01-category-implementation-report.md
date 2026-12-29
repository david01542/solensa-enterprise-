# Category 3 implementation report: Software Development

**Date:** 2026-12-26\
**Category route:** `/services/software-development/`\
**Status:** Local implementation draft. The pages are not publication-approved.

## Scope and source review

Implemented one dedicated category landing page and differentiated content for all 21 existing Software Development service routes. Before implementation, reviewed the catalogue, service registry, service architecture, shared templates, Category 1 and Category 2 components, market-availability logic, SEO and sitemap patterns, and all 21 Software Development fact packs.

The 21 fact packs record the company-wide owner statement that all 137 catalogue entries are currently offered. They do not confirm service-specific technical scope, tools, responsibilities, deliverables, case evidence or publication permission. The previous implementation used the shared service template and generic catalogue descriptions for these detail routes.

## Exact service inventory

Names, IDs, slugs and descriptions below follow the current catalogue. Each service has a corresponding fact pack in `docs/service-documentation/04-service-fact-packs/software-development/`. Before this work, detail routes used the shared service template without Category 3-specific page content.

| ID | Exact catalogue name | Existing description | Existing route |
|---|---|---|---|
| SOL-SWD-001 | Custom Software Engineering | Custom Software Engineering aligned with your workflows, systems and business goals. | `/services/software-development/custom-software-engineering/` |
| SOL-SWD-002 | Enterprise Software Development | Enterprise Software Development aligned with your workflows, systems and business goals. | `/services/software-development/enterprise-software-development/` |
| SOL-SWD-003 | Business Software Development | Business Software Development aligned with your workflows, systems and business goals. | `/services/software-development/business-software-development/` |
| SOL-SWD-004 | Desktop Application Development | Desktop Application Development aligned with your workflows, systems and business goals. | `/services/software-development/desktop-application-development/` |
| SOL-SWD-005 | Web-Based Software Development | Web-Based Software Development aligned with your workflows, systems and business goals. | `/services/software-development/web-based-software-development/` |
| SOL-SWD-006 | Cloud-Based Software Development | Cloud-Based Software Development aligned with your workflows, systems and business goals. | `/services/software-development/cloud-based-software-development/` |
| SOL-SWD-007 | SaaS Platform Development | SaaS Platform Development aligned with your workflows, systems and business goals. | `/services/software-development/saas-platform-development/` |
| SOL-SWD-008 | Multi-Tenant Software Architecture | Multi-Tenant Software Architecture aligned with your workflows, systems and business goals. | `/services/software-development/multi-tenant-software-architecture/` |
| SOL-SWD-009 | Software Modernization | Software Modernization aligned with your workflows, systems and business goals. | `/services/software-development/software-modernization/` |
| SOL-SWD-010 | Legacy System Modernization | Legacy System Modernization aligned with your workflows, systems and business goals. | `/services/software-development/legacy-system-modernization/` |
| SOL-SWD-011 | Software Maintenance and Support | Software Maintenance and Support aligned with your workflows, systems and business goals. | `/services/software-development/software-maintenance-and-support/` |
| SOL-SWD-012 | API Development | API Development aligned with your workflows, systems and business goals. | `/services/software-development/api-development/` |
| SOL-SWD-013 | API Integration | API Integration aligned with your workflows, systems and business goals. | `/services/software-development/api-integration/` |
| SOL-SWD-014 | Third-Party Software Integration | Third-Party Software Integration aligned with your workflows, systems and business goals. | `/services/software-development/third-party-software-integration/` |
| SOL-SWD-015 | Database Design and Development | Database Design and Development aligned with your workflows, systems and business goals. | `/services/software-development/database-design-and-development/` |
| SOL-SWD-016 | Backend Development | Backend Development aligned with your workflows, systems and business goals. | `/services/software-development/backend-development/` |
| SOL-SWD-017 | Frontend Development | Frontend Development aligned with your workflows, systems and business goals. | `/services/software-development/frontend-development/` |
| SOL-SWD-018 | Cloud Application Development | Cloud Application Development aligned with your workflows, systems and business goals. | `/services/software-development/cloud-application-development/` |
| SOL-SWD-019 | Software Architecture Design | Software Architecture Design aligned with your workflows, systems and business goals. | `/services/software-development/software-architecture-design/` |
| SOL-SWD-020 | System Integration | System Integration aligned with your workflows, systems and business goals. | `/services/software-development/system-integration/` |
| SOL-SWD-021 | Quality Assurance and Software Testing | Quality Assurance and Software Testing aligned with your workflows, systems and business goals. | `/services/software-development/quality-assurance-and-software-testing/` |

## Implementation summary

- Added a Category 3 content model with 21 unique service records, distinct positioning, problems, scoping topics, engineering questions, hypothetical contexts, related-service distinctions and FAQs.
- Added four navigation groups: product and application engineering; architecture and software components; integration and modernization; quality and software lifecycle.
- Added a responsive category page with a service-selection guide, 21 market-filtered links, scope-setting language, the existing silver fluid frame and a contact route.
- Added detail-page rendering ahead of the existing legacy category fallback. Each page retains its exact catalogue description, exact title and route, and adds service-specific explanatory content.
- Added page-specific title, description, canonical and Open Graph metadata. Added `Service` and `BreadcrumbList` structured data to detail pages and `CollectionPage` structured data to the category page.
- Added the category route to the existing sitemap. Existing service sitemap entries continue to use the catalogue and canonical route helper.
- Reused the existing market notice, market filters and fluid frame. No dependency, route alias, deployment setting or service catalogue entry was added.

## Content and evidence controls

The new page-specific positioning and scoping topics are editorial proposals based on catalogue subject names. They are written as questions or possible contexts and do not claim verified technologies, completed work, clients, results, certifications, partnerships, guaranteed outcomes or standardized responsibilities. Each detail page identifies the company-wide offer statement and leaves detailed delivery scope open.

The original catalogue descriptions remain in the content and are displayed on each detail page. The Category 3 owner, technical, commercial, evidence, market and publication gates remain open for all 21 services.
