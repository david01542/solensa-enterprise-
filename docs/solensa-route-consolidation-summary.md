# Solensa route consolidation summary

## Verified baseline

- Repository: C:\Users\Meta\Downloads\solensa-enterprise-
- Branch: feature/solensa-frontend-foundation
- HEAD: 7931e531533912c45ada8d7581214c353da764a1
- Working tree was already dirty with extensive earlier unstaged/untracked project work; this audit staged nothing and preserved it.
- Fresh export: 240 public HTML routes plus 4 technical resources. The previous report's 241 routes predates removal of one scenario page.
- XML sitemap contains 208 URLs. 208 sitemap URLs match generated HTML routes; 32 exported HTML routes are absent from sitemap. This includes legacy aliases, utility/noindex and review routes; sitemap absence alone does not establish that a route is broken. Reconcile sitemap inclusion only after the route decisions are approved.

## Proposed counts

| Decision | Count |
|---|---:|
| KEEP | 33 |
| MERGE | 164 |
| REMOVE | 0 |
| REDIRECT | 10 |
| UTILITY | 11 |
| REVIEW | 26 |

Candidate retained set with every REVIEW route provisionally kept: **70 routes/resources** including utility resources, or **59 public HTML pages**. This is approximately the requested 60-page lower bound. Do not retain weak duplicate pages solely to add a page; owner review may reduce the final count.

## Proposed merged/redirected routes

- /blog/ → /insights/
- /blog/applied-ai-in-business/ → /insights/applied-ai-in-business/
- /blog/research-to-practical-technology/ → /insights/research-to-practical-technology/
- /blog/software-for-real-operations/ → /insights/software-for-real-operations/
- /career-opportunities/ → /careers/
- /case-studies/template/ → /case-studies/
- /company-news/ → /insights/
- /corporate-overview/ → /about/
- /corporate-philosophy/ → /about/
- /corporate-strategy/ → /about/
- /global-presence/ → /locations/
- /innovation-philosophy/ → /technology/
- /leadership-governance/ → /leadership/
- /mission-values/ → /about/
- /our-approach/ → /about/
- /our-story/ → /about/
- /our-vision/ → /about/
- /privacy/ → /legal/privacy-policy/
- /request-consultation/ → /contact/
- /research-collaboration/ → /research/
- /research-philosophy/ → /research/
- /services/artificial-intelligence/ → /services/ai-intelligent-automation/
- /services/artificial-intelligence/ai-api-integration/ → /services/ai-intelligent-automation/
- /services/artificial-intelligence/ai-application-development/ → /services/ai-intelligent-automation/
- /services/artificial-intelligence/ai-based-image-and-video-analysis/ → /services/ai-intelligent-automation/
- /services/artificial-intelligence/ai-chatbot-development/ → /services/ai-intelligent-automation/
- /services/artificial-intelligence/ai-data-analysis-platforms/ → /services/ai-intelligent-automation/
- /services/artificial-intelligence/ai-powered-business-solutions/ → /services/ai-intelligent-automation/
- /services/artificial-intelligence/ai-powered-recommendation-systems/ → /services/ai-intelligent-automation/
- /services/artificial-intelligence/ai-virtual-assistant-development/ → /services/ai-intelligent-automation/
- /services/artificial-intelligence/ai-workflow-automation/ → /services/ai-intelligent-automation/
- /services/artificial-intelligence/business-process-automation/ → /services/ai-intelligent-automation/
- /services/artificial-intelligence/computer-vision-systems/ → /services/ai-intelligent-automation/
- /services/artificial-intelligence/custom-ai-software-development/ → /services/ai-intelligent-automation/
- /services/artificial-intelligence/deep-learning-solutions/ → /services/ai-intelligent-automation/
- /services/artificial-intelligence/enterprise-ai-integration/ → /services/ai-intelligent-automation/
- /services/artificial-intelligence/generative-ai-applications/ → /services/ai-intelligent-automation/
- /services/artificial-intelligence/intelligent-automation/ → /services/ai-intelligent-automation/
- /services/artificial-intelligence/intelligent-data-processing/ → /services/ai-intelligent-automation/
- /services/artificial-intelligence/intelligent-decision-support-systems/ → /services/ai-intelligent-automation/
- /services/artificial-intelligence/large-language-model-llm-integration/ → /services/ai-intelligent-automation/
- /services/artificial-intelligence/machine-learning-solutions/ → /services/ai-intelligent-automation/
- /services/artificial-intelligence/natural-language-processing-nlp/ → /services/ai-intelligent-automation/
- /services/artificial-intelligence/predictive-analytics/ → /services/ai-intelligent-automation/
- /services/cloud-infrastructure/cloud-application-development/ → /services/custom-software-development/
- /services/cloud-infrastructure/cloud-infrastructure-consulting/ → /services/cloud-infrastructure/
- /services/cloud-infrastructure/cloud-migration/ → /services/cloud-infrastructure/
- /services/cloud-infrastructure/cloud-system-integration/ → /services/cloud-infrastructure/
- /services/cloud-infrastructure/data-management-solutions/ → /services/cloud-infrastructure/
- /services/cloud-infrastructure/database-infrastructure-development/ → /services/cloud-infrastructure/
- /services/cloud-infrastructure/enterprise-infrastructure-planning/ → /services/cloud-infrastructure/
- /services/cloud-infrastructure/infrastructure-monitoring/ → /services/cloud-infrastructure/
- /services/cloud-infrastructure/server-and-application-deployment/ → /services/cloud-infrastructure/
- /services/cloud-infrastructure/software-deployment-and-maintenance/ → /services/cloud-infrastructure/
- /services/cloud-infrastructure/technology-infrastructure-integration/ → /services/cloud-infrastructure/
- /services/digital-transformation/business-process-optimization/ → /services/digital-transformation/
- /services/digital-transformation/content-strategy/ → /services/digital-transformation/
- /services/digital-transformation/digital-marketing/ → /services/digital-transformation/
- /services/digital-transformation/digital-strategy-consulting/ → /services/digital-transformation/
- /services/digital-transformation/marketing-automation/ → /services/digital-transformation/
- /services/digital-transformation/search-engine-optimization-seo/ → /services/digital-transformation/
- /services/digital-transformation/technical-seo/ → /services/digital-transformation/
- /services/management-systems/ → /services/enterprise-systems/
- /services/management-systems/accounting-management-systems/ → /services/enterprise-systems/
- /services/management-systems/asset-management-systems/ → /services/enterprise-systems/
- /services/management-systems/business-intelligence-dashboards/ → /services/enterprise-systems/
- /services/management-systems/business-process-automation-systems/ → /services/enterprise-systems/
- /services/management-systems/custom-enterprise-management-platforms/ → /services/enterprise-systems/
- /services/management-systems/customer-relationship-management-crm-systems/ → /services/enterprise-systems/
- /services/management-systems/customer-support-management-systems/ → /services/enterprise-systems/
- /services/management-systems/document-management-systems/ → /services/enterprise-systems/
- /services/management-systems/enterprise-content-management-systems/ → /services/enterprise-systems/
- /services/management-systems/enterprise-resource-planning-erp-systems/ → /services/enterprise-systems/
- /services/management-systems/financial-management-systems/ → /services/enterprise-systems/
- /services/management-systems/fleet-management-systems/ → /services/enterprise-systems/
- /services/management-systems/healthcare-management-systems/ → /services/enterprise-systems/
- /services/management-systems/human-capital-management-hcm-systems/ → /services/enterprise-systems/
- /services/management-systems/human-resource-management-systems-hrms/ → /services/enterprise-systems/
- /services/management-systems/inventory-management-systems/ → /services/enterprise-systems/
- /services/management-systems/learning-management-systems-lms/ → /services/enterprise-systems/
- /services/management-systems/project-management-systems/ → /services/enterprise-systems/
- /services/management-systems/school-and-education-management-systems/ → /services/enterprise-systems/
- /services/management-systems/supply-chain-management-systems/ → /services/enterprise-systems/
- /services/management-systems/task-and-workflow-management-systems/ → /services/enterprise-systems/
- /services/management-systems/warehouse-management-systems/ → /services/enterprise-systems/
- /services/mobile-application-development/ → /services/mobile-app-development/
- /services/mobile-application-development/android-application-development/ → /services/mobile-app-development/
- /services/mobile-application-development/business-mobile-applications/ → /services/mobile-app-development/
- /services/mobile-application-development/cross-platform-application-development/ → /services/mobile-app-development/
- /services/mobile-application-development/custom-mobile-application-development/ → /services/mobile-app-development/
- /services/mobile-application-development/e-commerce-mobile-applications/ → /services/mobile-app-development/
- /services/mobile-application-development/enterprise-mobile-applications/ → /services/mobile-app-development/
- /services/mobile-application-development/flutter-application-development/ → /services/mobile-app-development/
- /services/mobile-application-development/ios-application-development/ → /services/mobile-app-development/
- /services/mobile-application-development/mobile-api-integration/ → /services/mobile-app-development/
- /services/mobile-application-development/mobile-application-maintenance/ → /services/mobile-app-development/
- /services/mobile-application-development/mobile-application-modernization/ → /services/mobile-app-development/
- /services/mobile-application-development/mobile-application-testing/ → /services/mobile-app-development/
- /services/mobile-application-development/mobile-application-ui-ux-development/ → /services/mobile-app-development/
- /services/mobile-application-development/native-mobile-application-development/ → /services/mobile-app-development/
- /services/mobile-application-development/react-native-application-development/ → /services/mobile-app-development/
- /services/research-development/advanced-data-processing-research/ → /services/research-development/
- /services/research-development/advanced-engineering-research/ → /services/research-development/
- /services/research-development/applied-technology-research/ → /services/research-development/
- /services/research-development/artificial-intelligence-research/ → /services/research-development/
- /services/research-development/computational-engineering-research/ → /services/research-development/
- /services/research-development/computer-vision-research/ → /services/research-development/
- /services/research-development/conceptual-system-design/ → /services/research-development/
- /services/research-development/deep-learning-research/ → /services/research-development/
- /services/research-development/emerging-software-technology-research/ → /services/research-development/
- /services/research-development/emerging-technology-investigation/ → /services/research-development/
- /services/research-development/engineering-prototyping/ → /services/research-development/
- /services/research-development/experimental-engineering/ → /services/research-development/
- /services/research-development/experimental-product-development/ → /services/research-development/
- /services/research-development/generative-ai-research/ → /services/research-development/
- /services/research-development/intelligent-systems-research/ → /services/research-development/
- /services/research-development/machine-learning-research/ → /services/research-development/
- /services/research-development/materials-research/ → /services/research-development/
- /services/research-development/product-research-and-development/ → /services/research-development/
- /services/research-development/technology-demonstrator-development/ → /services/research-development/
- /services/research-development/technology-feasibility-studies/ → /services/research-development/
- /services/software-development/ → /services/custom-software-development/
- /services/software-development/api-development/ → /services/custom-software-development/
- /services/software-development/api-integration/ → /services/custom-software-development/
- /services/software-development/backend-development/ → /services/custom-software-development/
- /services/software-development/business-software-development/ → /services/custom-software-development/
- /services/software-development/cloud-application-development/ → /services/custom-software-development/
- /services/software-development/cloud-based-software-development/ → /services/custom-software-development/
- /services/software-development/custom-software-engineering/ → /services/custom-software-development/
- /services/software-development/database-design-and-development/ → /services/custom-software-development/
- /services/software-development/desktop-application-development/ → /services/custom-software-development/
- /services/software-development/enterprise-software-development/ → /services/custom-software-development/
- /services/software-development/frontend-development/ → /services/custom-software-development/
- /services/software-development/legacy-system-modernization/ → /services/custom-software-development/
- /services/software-development/multi-tenant-software-architecture/ → /services/custom-software-development/
- /services/software-development/quality-assurance-and-software-testing/ → /services/custom-software-development/
- /services/software-development/saas-platform-development/ → /services/custom-software-development/
- /services/software-development/software-architecture-design/ → /services/custom-software-development/
- /services/software-development/software-maintenance-and-support/ → /services/custom-software-development/
- /services/software-development/software-modernization/ → /services/custom-software-development/
- /services/software-development/system-integration/ → /services/custom-software-development/
- /services/software-development/third-party-software-integration/ → /services/custom-software-development/
- /services/software-development/web-based-software-development/ → /services/custom-software-development/
- /services/website-development/ → /services/web-development/
- /services/website-development/business-website-development/ → /services/web-development/
- /services/website-development/cms-development/ → /services/web-development/
- /services/website-development/corporate-website-development/ → /services/web-development/
- /services/website-development/custom-cms-development/ → /services/web-development/
- /services/website-development/custom-website-development/ → /services/web-development/
- /services/website-development/e-commerce-website-development/ → /services/web-development/
- /services/website-development/enterprise-website-development/ → /services/web-development/
- /services/website-development/landing-page-development/ → /services/web-development/
- /services/website-development/progressive-web-application-development/ → /services/web-development/
- /services/website-development/responsive-website-development/ → /services/web-development/
- /services/website-development/saas-website-development/ → /services/web-development/
- /services/website-development/web-application-development/ → /services/web-development/
- /services/website-development/web-portal-development/ → /services/web-development/
- /services/website-development/website-architecture-and-technical-implementation/ → /services/web-development/
- /services/website-development/website-maintenance/ → /services/web-development/
- /services/website-development/website-migration/ → /services/web-development/
- /services/website-development/website-performance-optimization/ → /services/web-development/
- /services/website-development/website-redesign/ → /services/web-development/
- /services/website-development/website-security-and-optimization/ → /services/web-development/
- /submit-proposal/ → /contact/
- /technology-collaboration/ → /technology/
- /technology/ai-applications/ → /technology/
- /technology/applied-research/ → /technology/
- /technology/cloud-platforms/ → /technology/
- /technology/computer-vision/ → /technology/
- /technology/data-systems/ → /technology/
- /technology/digital-transformation/ → /technology/
- /technology/enterprise-software/ → /technology/
- /technology/intelligent-automation/ → /technology/
- /terms/ → /legal/terms-of-use/

There are no unconditional content deletions. MERGE and REDIRECT routes leave the active route set only after content migration and an approved static-host redirect.

## Keep and review

Preserve Home, About, Services and family pages, Industries, Technology, Research, unique Insights articles, illustrative Work scenarios, Contact/forms, legal and technical utilities. Business divisions, country availability, leadership profiles, Careers, Partnerships, Press/Media and campaign content are pending owner verification.

- Business detail routes for division verification: 8.
- Market routes for availability confirmation: 10.
- Leadership profiles for factual/publication approval: 4.
- Careers needs recruitment-intent approval; Landing needs campaign owner, date, traffic and canonical evidence.
- No product catalogue found; do not invent products.
- External search/backlink/analytics evidence unavailable.
- Individual service detail pages use shared generated copy in catalog.ts; preserve titles and verified unique scope in family pages before redirects.
- Blog and Insights share article data. Root corporate pages overlap; preserve verified facts in About, Research or Technology.
- Static export has no server redirect runtime. Confirm hosting/basePath before redirect implementation. Preserve language/RTL, forms and backend behavior.

## Approval state

All decisions are pending. Audit/planning only: no route, page, component, navigation, metadata, form, backend, export or deployment settings were changed.
