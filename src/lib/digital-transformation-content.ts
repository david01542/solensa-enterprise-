export type DigitalTransformationServiceContent = {
  id: string;
  slug: string;
  title: string;
  seoTitle: string;
  metaDescription: string;
  positioning: string;
  buyerProblem: string;
  businessImpact: string;
  scopeHeading: string;
  scopeIntro: string;
  scopeAreas: { title: string; detail: string }[];
  technicalHeading: string;
  technicalFactors: { title: string; detail: string }[];
  scopeQuestions: string[];
  exampleContexts: string[];
  boundaries: string[];
  related: { slug: string; title: string; distinction: string }[];
  faqs: { question: string; answer: string }[];
  ownerConfirmedActivities?: string[];
  platforms?: { group: string; names: string[] }[];
  deliverables?: string[];
  clientResponsibilities?: string[];
  exclusions?: string[];
  measurement?: string[];
  marketingProcess?: string[];
  communication?: string;
  handover?: string;
};

export const digitalTransformationServices: DigitalTransformationServiceContent[] = [
  {
    id: "SOL-DTM-001",
    slug: "digital-marketing",
    title: "Digital Marketing",
    seoTitle: "Digital Marketing Services | Solensa Enterprise",
    metaDescription: "Explore Solensa Enterprise digital marketing activities across social, paid, email, content, brand and measurement, with channels and responsibilities scoped per engagement.",
    positioning: "Coordinate the marketing activities that fit your objectives, audiences and operating context.",
    buyerProblem: "Marketing work can span publishing, paid media, email, content, brand and measurement. The confirmed activity areas are broad; each engagement needs a clear channel mix, responsibility split, approval process and budget owner.",
    businessImpact: "When channel ownership, approvals and reporting are unclear, marketing activity can become difficult to coordinate and evaluate against the business question it is meant to support.",
    scopeHeading: "Ten confirmed activity areas",
    scopeIntro: "These activity areas were previously owner-confirmed for Digital Marketing. Their inclusion and responsibility are set in the individual engagement; not every activity is included every time.",
    scopeAreas: [
      { title: "Social account management and publishing", detail: "Account management, publishing and the agreed social presence." },
      { title: "Social strategy and content planning", detail: "Planning social content around the objectives and channels in scope." },
      { title: "Paid advertising", detail: "Paid activity can include Meta Ads and Google Ads. The client approves campaigns and funds the advertising spend." },
      { title: "Search engine marketing", detail: "Search marketing activity is confirmed; channel details and ownership are agreed per project." },
      { title: "Email marketing and automation", detail: "Email activity is confirmed here. It does not establish the separate Marketing Automation service's platform or integration scope." },
      { title: "Content marketing and copywriting", detail: "Content and copy work is selected and approved within the agreed plan." },
      { title: "Branding and brand strategy", detail: "Brand and creative work can be included according to the approved scope." },
      { title: "Analytics and performance reporting", detail: "Tracking, analytics and reporting responsibilities are defined for each engagement." },
      { title: "Lead generation and conversion optimization", detail: "Campaign work may address lead-generation and conversion activity; outcomes are not promised." },
      { title: "Influencer identification and coordination", detail: "Identification and coordination are confirmed activities; placements and third-party costs are not implied." },
    ],
    technicalHeading: "Platforms and tools on the confirmed list",
    technicalFactors: [
      { title: "Social platforms", detail: "Facebook, Instagram, LinkedIn, TikTok, YouTube and X (Twitter)." },
      { title: "Paid advertising", detail: "Meta Ads Manager, Google Ads, LinkedIn Ads and TikTok Ads." },
      { title: "Email marketing", detail: "Mailchimp, Brevo and HubSpot." },
      { title: "Analytics and tracking", detail: "Google Analytics 4 (GA4), Google Tag Manager, Google Search Console and Meta Pixel." },
      { title: "Creative tools", detail: "Canva, Adobe Photoshop, Adobe Illustrator, CapCut and Figma." },
    ],
    scopeQuestions: [
      "Which activity areas, channels and outputs are included, and which are shared with the client?",
      "Who provides account access, product facts, brand assets, audience information and approvals?",
      "Who approves and funds advertising, and what campaign launch checks apply?",
      "Which listed platforms are suitable and technically verified for this engagement?",
      "What reporting definitions, cadence and handover materials are agreed?",
    ],
    exampleContexts: [
      "A team coordinating social planning, publishing and paid activity.",
      "An organization aligning content, email and campaign work around a defined objective.",
      "A business needing clearer tracking and reporting responsibilities across selected channels.",
    ],
    boundaries: [
      "Digital Marketing is the broad channel and campaign activity service. SEO, Content Strategy and Marketing Automation remain separate catalogue entries; their work is not automatically included.",
      "Client approval is required before publishing content or launching paid campaigns. The client pays advertising spend.",
    ],
    related: [
      { slug: "search-engine-optimization-seo", title: "Search Engine Optimization (SEO)", distinction: "Organic-search activity with 15 separately listed areas." },
      { slug: "content-strategy", title: "Content Strategy", distinction: "A separate catalogue service; planning and production boundaries need to be agreed." },
      { slug: "marketing-automation", title: "Marketing Automation", distinction: "A separate service; platform, workflow and operating scope require confirmation." },
    ],
    faqs: [
      { question: "Are all ten activity areas included?", answer: "No. The engagement scope identifies the selected activities, channels, responsibilities and outputs." },
      { question: "Who approves and pays for ads?", answer: "The client approves paid campaigns before launch and funds advertising spend." },
      { question: "Which platforms will be used?", answer: "The page lists the 22 owner-confirmed platforms and tools. Their use, access, setup and suitability are checked per engagement; the list does not imply a partnership or certification." },
      { question: "What reporting is recorded?", answer: "The previously confirmed approach includes weekly progress updates, monthly performance reports and monthly review meetings, with cadence subject to the contract." },
      { question: "What happens at handover?", answer: "Depending on the agreement, handover may include final reports, completed assets, strategy and tracking documentation, account control, training, knowledge transfer and recommendations. Ongoing support requires a separate agreement." },
    ],
    ownerConfirmedActivities: [
      "Social account management and publishing",
      "Social media strategy and content planning",
      "Paid advertising, including Meta Ads and Google Ads",
      "Search engine marketing",
      "Email marketing and automation",
      "Content marketing and copywriting",
      "Branding and brand strategy",
      "Marketing analytics and performance reporting",
      "Lead generation and conversion optimization",
      "Influencer identification and coordination",
    ],
    platforms: [
      { group: "Social platforms", names: ["Facebook", "Instagram", "LinkedIn", "TikTok", "YouTube", "X (Twitter)"] },
      { group: "Paid advertising", names: ["Meta Ads Manager", "Google Ads", "LinkedIn Ads", "TikTok Ads"] },
      { group: "Email marketing", names: ["Mailchimp", "Brevo", "HubSpot"] },
      { group: "Analytics and tracking", names: ["Google Analytics 4 (GA4)", "Google Tag Manager", "Google Search Console", "Meta Pixel"] },
      { group: "Creative tools", names: ["Canva", "Adobe Photoshop", "Adobe Illustrator", "CapCut", "Figma"] },
    ],
    deliverables: [
      "Strategy, roadmap and consultation or recommendations.",
      "Social posts and creative assets, content calendars, copy and short-form video/reels.",
      "Campaign setup and optimization, email activity, and lead-generation campaigns.",
      "Brand identity or guidelines, agreed landing pages, and influencer coordination.",
      "SEO or keyword research reports where scoped, performance reports or dashboards, and tracking setup.",
    ],
    clientResponsibilities: [
      "Provide objectives, accurate product/service facts, brand materials, audience context and a designated contact.",
      "Provide agreed social, advertising, website/CMS and analytics access; approve budgets and fund ad spend.",
      "Review and approve content and campaigns before publication or launch.",
      "Provide required legal or industry review, partnership approvals, and email-list/consent records where relevant.",
    ],
    exclusions: [
      "No guaranteed sales, revenue, leads, rankings, follower or engagement growth, campaign results or ROI.",
      "No unlimited content or revisions; scope and revision terms are agreed in the engagement.",
      "Advertising spend is funded by the client and is separate from Solensa's service fees; influencer placements and other third-party charges are not funded by Solensa by default.",
      "Sales closing, call-center operations, inventory or fulfillment management, professional photography and on-location shoots are excluded unless separately agreed.",
      "Website development beyond agreed landing-page work, software subscriptions, legal advice and compliance certification are not included.",
    ],
    measurement: [
      "Website traffic/sessions",
      "Landing-page conversion rate",
      "Lead-form submissions",
      "Conversion rate",
      "Bounce rate and engagement rate",
    ],
    marketingProcess: [
      "Consultation and discovery; business and competitor analysis; audience and market research; marketing audit.",
      "Goal/KPI definition, strategy and roadmap, then proposal and scope approval.",
      "Account and analytics setup, content planning, production and client review.",
      "Approved campaign setup/launch, monitoring and optimization, reporting/review, and strategy refinement.",
    ],
    communication: "The recorded model includes a dedicated account manager, email, scheduled online meetings, weekly progress updates, monthly performance reports and monthly review meetings. The contract sets the actual cadence.",
    handover: "Potential handover items include a final campaign/performance report, completed content/creative assets, strategy and tracking documentation, client account control, training, knowledge transfer and future recommendations. Confirm inclusions in the agreement; ongoing support is separately contracted.",
  },
  {
    id: "SOL-DTM-002",
    slug: "search-engine-optimization-seo",
    title: "Search Engine Optimization (SEO)",
    seoTitle: "Search Engine Optimization (SEO) Services | Solensa Enterprise",
    metaDescription: "Review Solensa Enterprise's 15 owner-confirmed SEO activity areas. Select activities, implementation responsibilities, tools and measurement per engagement.",
    positioning: "Make organic search work part of a considered digital plan.",
    buyerProblem: "Search work can span research, page optimization, content, technical diagnostics, local or international considerations and ongoing review. A useful engagement identifies which activities fit the site and who owns each change.",
    businessImpact: "Clear priorities help teams decide which search activities belong in scope, what depends on technical or content changes, and how progress will be reviewed.",
    scopeHeading: "Fifteen owner-confirmed SEO activity areas",
    scopeIntro: "All 15 names below are confirmed as currently offered. They are distinct activity areas, not a promise that every engagement includes all 15 or that one team owns every implementation.",
    scopeAreas: [
      { title: "Technical SEO", detail: "A separately catalogued service; agree which technical work, if any, sits in the broader SEO engagement." },
      { title: "On-page SEO", detail: "On-page activity is listed; exact pages, changes and responsibilities are agreed in scope." },
      { title: "Off-page SEO", detail: "Off-page activity is listed; external relationships and any outreach responsibilities need definition." },
      { title: "Keyword research", detail: "Research activity is listed; deliverable format and target markets require agreement." },
      { title: "SEO competitor analysis", detail: "Analysis is listed; competitor selection, methods and outputs are not standardized in the available record." },
      { title: "SEO content strategy", detail: "Search-focused content strategy is listed; its boundary with the separate Content Strategy service needs agreement." },
      { title: "SEO content writing and optimization", detail: "Writing and optimization are listed; topics, review, publishing and client approval responsibilities need agreement." },
      { title: "Website SEO audits", detail: "Audit activity is listed; technical depth, recommendations and implementation are separate scope decisions." },
      { title: "Website structure and internal linking optimization", detail: "This activity is listed; recommendations versus site changes must be specified." },
      { title: "Link building and backlink analysis", detail: "Analysis and link-building are listed; methods, third-party dependencies and outreach are not assumed." },
      { title: "E-commerce SEO", detail: "Commerce SEO is listed; platform and catalogue requirements are assessed per project." },
      { title: "Local SEO", detail: "Local SEO is listed; location and business-profile responsibilities need confirmation." },
      { title: "International SEO", detail: "International SEO is listed; language, region and market availability are scoped separately." },
      { title: "SEO performance monitoring and reporting", detail: "Monitoring and reporting are listed; sources, definitions and cadence require agreement." },
      { title: "Website indexing and crawlability optimization", detail: "This activity is listed; technical checks and changes should be coordinated with Technical SEO where relevant." },
    ],
    technicalHeading: "Technical and measurement boundaries",
    technicalFactors: [
      { title: "Tools and access", detail: "No specific SEO tools, integrations, versions or account responsibilities are confirmed in the SEO record." },
      { title: "Recommendations and implementation", detail: "The scope must say whether Solensa audits, recommends, implements, validates, or coordinates changes with another team." },
      { title: "Measurement", detail: "Metrics, data sources, baselines, attribution and reporting windows remain project-specific; no target is recorded." },
      { title: "Content and technical work", detail: "SEO content work and Technical SEO are separate boundary decisions; neither is automatically included in every SEO engagement." },
    ],
    scopeQuestions: [
      "Which of the 15 confirmed activities are selected for this site and objective?",
      "Who implements on-page, technical, content and structural changes?",
      "Which site, search and analytics access is available, and what tools are technically verified?",
      "How are SEO content work and the separate Technical SEO service coordinated?",
      "Which measures, sources and reporting period are approved for this engagement?",
    ],
    exampleContexts: [
      "A site team deciding which SEO activity areas to prioritize.",
      "A commerce organization evaluating its catalogue and search requirements.",
      "A business considering local or international search work, subject to market and language scope.",
    ],
    boundaries: [
      "SEO covers the broader set of search activity areas. Technical SEO is a separate catalogue service focused on technical site discovery and interpretation; ownership is agreed per engagement.",
      "SEO content strategy and writing are listed, but broader editorial planning and governance belong to the separate Content Strategy boundary unless explicitly co-scoped.",
      "Specific activities, tools, outputs, implementation responsibilities and reporting cadence are not assumed from the service name.",
      "The service record does not establish ranking, traffic, lead or time-to-result guarantees; do not publish a guarantee or imply a predictable outcome.",
    ],
    related: [
      { slug: "technical-seo", title: "Technical SEO", distinction: "A separate catalogue service for technical search diagnostics and changes, with exact coverage still to be scoped." },
      { slug: "content-strategy", title: "Content Strategy", distinction: "Broader content planning and governance versus SEO-specific content activity." },
      { slug: "digital-marketing", title: "Digital Marketing", distinction: "A broader channel and campaign service that includes other confirmed activity areas." },
    ],
    faqs: [
      { question: "Are all 15 activity areas included in every SEO engagement?", answer: "No. The activities are confirmed as offered; the engagement selects the relevant areas and assigns responsibility." },
      { question: "Is Technical SEO included in SEO?", answer: "No automatic inclusion is established. Technical SEO is a separate service and its relationship to each SEO scope should be made explicit." },
      { question: "Which SEO tools are supported?", answer: "The available SEO record does not confirm named tools or integrations. Tooling, access and technical responsibility need verification for the project." },
      { question: "What results or reporting should be expected?", answer: "Measures, data sources, definitions and reporting windows must be agreed. The service record does not establish ranking, traffic, lead or timing guarantees." },
    ],
    ownerConfirmedActivities: [
      "Technical SEO",
      "On-page SEO",
      "Off-page SEO",
      "Keyword research",
      "SEO competitor analysis",
      "SEO content strategy",
      "SEO content writing and optimization",
      "Website SEO audits",
      "Website structure and internal linking optimization",
      "Link building and backlink analysis",
      "E-commerce SEO",
      "Local SEO",
      "International SEO",
      "SEO performance monitoring and reporting",
      "Website indexing and crawlability optimization",
    ],
  },
  {
    id: "SOL-DTM-003",
    slug: "technical-seo",
    title: "Technical SEO",
    seoTitle: "Technical SEO Services | Solensa Enterprise",
    metaDescription: "Explore technical SEO considerations for crawling, indexing, rendering and site signals. Audit, recommendations, implementation and validation are scoped separately.",
    positioning: "Give search systems a clearer technical path through a website.",
    buyerProblem: "Search visibility can be affected by how a site exposes URLs, renders content and communicates page relationships. The relevant technical checks and responsibility for changes depend on the website and its operating team.",
    businessImpact: "Technical recommendations are more useful when they account for the site's structure and release process, so proposed changes can be reviewed by the people responsible for implementation.",
    scopeHeading: "Technical areas to scope",
    scopeIntro: "These are subject areas to investigate, not a confirmed standard checklist. Confirm the site, symptoms, access and required responsibility before defining work.",
    scopeAreas: [
      { title: "Crawlability and indexability", detail: "Review whether the intended pages can be discovered and considered for indexing; exact tests and fixes are project-specific." },
      { title: "Rendering and JavaScript", detail: "Consider whether page content and links are available to search systems after rendering." },
      { title: "Canonicalization", detail: "Assess how preferred URLs and duplicate or variant pages are represented." },
      { title: "Structured data", detail: "Review applicable structured data only where the page genuinely qualifies; no rich-result outcome is implied." },
      { title: "XML sitemaps", detail: "Consider sitemap coverage, URL selection and alignment with the live site." },
      { title: "Redirects and HTTP status", detail: "Investigate URL transitions and response behavior where they affect discovery or migration." },
      { title: "Site architecture and internal links", detail: "Review paths between important pages and the relationship between technical structure and SEO content." },
      { title: "Diagnostics and validation", detail: "Separate diagnosis, recommendations, implementation and post-change validation in the agreed scope." },
    ],
    technicalHeading: "Engineering responsibilities to define",
    technicalFactors: [
      { title: "Environment", detail: "Confirm the live, staging or development site, access, deployment owner and change controls." },
      { title: "Implementation boundary", detail: "An audit or recommendation does not itself establish that code or CMS changes are included." },
      { title: "Validation", detail: "Define what is checked after changes, who approves them and what evidence is retained." },
      { title: "Dependencies", detail: "Rendering, routing, CMS behavior and infrastructure can depend on systems or vendors outside the engagement." },
    ],
    scopeQuestions: [
      "What technical search issue, migration or change is the engagement intended to address?",
      "Does the scope include diagnostics, recommendations, implementation, validation or only some of these?",
      "Which environments and access permissions are available?",
      "Who owns website code, CMS settings, deployment and approval?",
      "How will a change be validated and documented?",
    ],
    exampleContexts: [
      "A site team investigating whether pages are discoverable and indexable.",
      "A website with JavaScript-rendered content or significant URL changes to assess.",
      "A team reviewing sitemap, canonical, structured-data or internal-link behavior.",
    ],
    boundaries: [
      "Technical SEO is a separate service from broader SEO. Shared activity such as audits, indexing and internal linking requires explicit responsibility assignment.",
      "Technical topics on this page are investigation areas; the available owner record does not confirm a standard checklist or automatic implementation scope.",
      "Structured data must match content that qualifies. It does not imply rich results, rankings or a performance outcome.",
      "Named tools, supported CMS platforms, service levels and operating commitments are not established in the available record.",
    ],
    related: [
      { slug: "search-engine-optimization-seo", title: "Search Engine Optimization (SEO)", distinction: "Broader search activity, including content, local, international and commerce areas." },
      { slug: "content-strategy", title: "Content Strategy", distinction: "Content planning and governance rather than technical site diagnostics." },
    ],
    faqs: [
      { question: "Does a Technical SEO engagement implement every recommended change?", answer: "That responsibility is not established as standard. Diagnostics, recommendations, implementation and validation must be specified separately." },
      { question: "Does Technical SEO guarantee indexing or rankings?", answer: "No such guarantee is established. Search-system behavior and site conditions are outside a single implementation's control." },
      { question: "Which tools or CMS platforms are supported?", answer: "The available service record does not confirm named tools or platforms. Verify the environment and technical requirements during scoping." },
      { question: "How does this differ from SEO?", answer: "SEO is the broader search activity catalogue. Technical SEO is its own listed service; coordination and ownership are agreed for each engagement." },
    ],
  },
  {
    id: "SOL-DTM-004",
    slug: "content-strategy",
    title: "Content Strategy",
    seoTitle: "Content Strategy Services | Solensa Enterprise",
    metaDescription: "Explore content strategy questions around audiences, objectives, planning, governance and measurement. Production, publishing and tools are defined per engagement.",
    positioning: "Make content decisions easier to connect to audiences, objectives and ownership.",
    buyerProblem: "Content can involve multiple teams, channels and subject-matter owners. The planning question is how priorities, responsibilities and review fit together before production or publishing is assigned.",
    businessImpact: "A shared view of audience needs, ownership and review responsibilities can help teams make content decisions with less ambiguity across their work.",
    scopeHeading: "Planning topics to define",
    scopeIntro: "The available owner record confirms the service offering but does not confirm a standard method or deliverable set. These are useful questions for defining a project, not guaranteed inclusions.",
    scopeAreas: [
      { title: "Audience and purpose", detail: "Clarify who the content is for and what an organization wants each content area to support." },
      { title: "Objectives and priorities", detail: "Connect content decisions to agreed business, product, support or communication needs." },
      { title: "Topics and architecture", detail: "Consider how subjects, formats and content locations relate to each other." },
      { title: "Editorial planning", detail: "Define how priorities, timing, owners and review steps may be organized." },
      { title: "Governance", detail: "Clarify ownership, accuracy review, approval and maintenance responsibilities." },
      { title: "Production and distribution", detail: "Determine whether writing, design, publishing and channel distribution are separate or included tasks." },
      { title: "Measurement", detail: "Agree what signals can be measured, by whom, with which data and over what period." },
    ],
    technicalHeading: "Content systems and dependencies",
    technicalFactors: [
      { title: "Research inputs", detail: "Audience research, existing content and internal knowledge sources must be identified and available." },
      { title: "CMS and publishing", detail: "No specific CMS or publishing platform is confirmed. Access and implementation ownership require verification." },
      { title: "SEO relationship", detail: "SEO content strategy and writing are separate confirmed SEO activity names; the content and search boundary needs agreement." },
      { title: "Approval", detail: "Subject-matter, brand, legal and other review responsibilities depend on the content and client context." },
    ],
    scopeQuestions: [
      "Which audiences, goals and content areas are in scope?",
      "Does the work cover planning only, or also writing, design, production and publishing?",
      "Who supplies subject-matter input and approves accuracy and brand use?",
      "How does this work relate to SEO content strategy and Digital Marketing?",
      "Which CMS, research data and measurement access are available?",
    ],
    exampleContexts: [
      "A team trying to align content decisions across functions.",
      "An organization that needs to clarify editorial ownership and review steps.",
      "A project deciding how content planning should relate to SEO and channel publishing.",
    ],
    boundaries: [
      "Content Strategy is a separate catalogue service. The specific boundary between strategy, content writing, SEO and channel publishing is not confirmed as policy and must be agreed.",
      "No standard research framework, content calendar, governance model, CMS support or production package is established by the available record.",
      "Client-provided facts and subject-matter approval remain important to content accuracy; exact responsibilities are engagement-specific.",
      "No traffic, engagement, conversion or business outcome is promised by the available service record.",
    ],
    related: [
      { slug: "search-engine-optimization-seo", title: "Search Engine Optimization (SEO)", distinction: "Includes the separately listed SEO content strategy and writing activities." },
      { slug: "digital-marketing", title: "Digital Marketing", distinction: "Includes broad channel and campaign activity, with content work scoped within the engagement." },
      { slug: "digital-strategy-consulting", title: "Digital Strategy Consulting", distinction: "Concerns broader digital priorities and decisions rather than content ownership alone." },
    ],
    faqs: [
      { question: "Does Content Strategy include writing and publishing?", answer: "The available owner record does not establish these as standard inclusions. Planning, production, publishing and approvals should be listed separately in scope." },
      { question: "How is this different from SEO content strategy?", answer: "SEO content strategy is one of the confirmed SEO activities. The boundary between search-focused planning and broader content planning needs to be agreed." },
      { question: "Which CMS or editorial tools are supported?", answer: "No named platform or tool is confirmed for this service in the available records." },
      { question: "How is content performance measured?", answer: "Measures, sources and reporting windows need to be defined for the engagement. No target or outcome guarantee is recorded." },
    ],
  },
  {
    id: "SOL-DTM-005",
    slug: "digital-strategy-consulting",
    title: "Digital Strategy Consulting",
    seoTitle: "Digital Strategy Consulting | Solensa Enterprise",
    metaDescription: "Explore digital strategy questions around objectives, technology choices, priorities and dependencies. Advisory outputs and implementation boundaries are scoped per engagement.",
    positioning: "Connect digital choices to business priorities and the decisions behind them.",
    buyerProblem: "Organizations may have multiple digital initiatives, technology options and dependencies to evaluate. The strategic question is which decisions need attention and what information is needed to make them.",
    businessImpact: "Making the decision and its constraints explicit can help leaders compare options and dependencies before committing to a direction or implementation scope.",
    scopeHeading: "Decision areas to define",
    scopeIntro: "The service is confirmed as offered, but its detailed advisory remit, method and standard outputs are not confirmed. These topics help define a useful consulting scope.",
    scopeAreas: [
      { title: "Business objectives", detail: "Clarify the business question and intended direction the digital work is meant to support." },
      { title: "Current context", detail: "Review relevant systems, processes, plans, constraints and stakeholder perspectives supplied for the engagement." },
      { title: "Options and trade-offs", detail: "Compare possible directions against stated requirements, dependencies and constraints." },
      { title: "Priorities and sequencing", detail: "Consider how proposed initiatives relate and what decision or dependency comes first." },
      { title: "Roadmap questions", detail: "If a roadmap is requested and agreed, define its horizon, level of detail and decision owners." },
      { title: "Decision rights", detail: "Identify who provides advice, who decides and whether any implementation work is separate." },
    ],
    technicalHeading: "Advisory and engineering boundaries",
    technicalFactors: [
      { title: "Technical assessment", detail: "Any architecture, system or platform review needs a defined depth, access level and technical reviewer." },
      { title: "Vendor neutrality", detail: "No preferred vendor, partnership or certification is confirmed in the service record." },
      { title: "Implementation", detail: "Consulting or advice does not automatically establish software, cloud, procurement or change-management delivery." },
      { title: "Evidence", detail: "Recommendations should be based on supplied and validated context; no client outcomes or prior engagements are implied." },
    ],
    scopeQuestions: [
      "What decision or set of decisions should the work help clarify?",
      "Which business objectives, stakeholders and constraints should be included?",
      "What current-state information and technical access can be provided?",
      "Which outputs are requested, and who approves the recommendations?",
      "Where does advisory work stop and implementation or programme ownership begin?",
    ],
    exampleContexts: [
      "A leadership team deciding how to sequence digital initiatives.",
      "An organization comparing technical options against business requirements.",
      "A project needing to clarify dependencies before commissioning implementation work.",
    ],
    boundaries: [
      "Digital Strategy Consulting concerns organization-level digital direction and choices. Business Process Optimization concerns a defined workflow; that distinction is a proposed content boundary, not an approved business policy.",
      "Decision authority remains with the client unless a specific delegation is approved in writing.",
      "Implementation, procurement, organizational change and ongoing programme management are not established as automatic inclusions.",
      "No formal consulting framework, vendor preference, certification, client outcome or savings claim is confirmed.",
    ],
    related: [
      { slug: "business-process-optimization", title: "Business Process Optimization", distinction: "A proposed process-level focus, with assessment and implementation boundaries to confirm." },
      { slug: "marketing-automation", title: "Marketing Automation", distinction: "A separate, more specific workflow service with platform and operating scope still to verify." },
    ],
    faqs: [
      { question: "Does consulting include implementation?", answer: "Implementation is not established as a standard inclusion. Advisory and engineering responsibilities should be stated separately." },
      { question: "Who makes the final strategy decisions?", answer: "The client decision-maker and approval process should be identified at the start of the engagement." },
      { question: "What does an engagement produce?", answer: "The available owner record does not establish standard deliverables. Agree the requested outputs and acceptance criteria before work begins." },
      { question: "Does Solensa recommend specific technology vendors?", answer: "No preferred vendor or partnership is confirmed in the accessible service records." },
    ],
  },
  {
    id: "SOL-DTM-006",
    slug: "marketing-automation",
    title: "Marketing Automation",
    seoTitle: "Marketing Automation Services | Solensa Enterprise",
    metaDescription: "Explore marketing automation considerations for workflows, triggers, data, integrations and operations. Platforms, consent responsibilities and deliverables require project confirmation.",
    positioning: "Consider how repeatable marketing steps could be connected through a defined workflow.",
    buyerProblem: "Repeated communications and handoffs can depend on audience data, triggers, approvals and connected systems. Before automation is configured, the workflow and the people responsible for its data and operation need to be clear.",
    businessImpact: "Clear data, approval and operating ownership matters because an automated workflow continues to act on its configured rules after launch.",
    scopeHeading: "Workflow topics to define",
    scopeIntro: "Marketing Automation is a separate catalogue service. The available records do not confirm a platform, standard workflow, integration or operations package; the areas below guide project scoping.",
    scopeAreas: [
      { title: "Lifecycle and workflow design", detail: "Identify the process, audiences and decisions a workflow is intended to support." },
      { title: "Triggers and segmentation", detail: "Define what event or rule starts a step and what audience criteria apply." },
      { title: "CRM and data boundaries", detail: "Identify system ownership, data sources, fields and any integration requirements." },
      { title: "Communication content", detail: "Agree who supplies, reviews and approves messages or templates." },
      { title: "Testing", detail: "Define expected paths, edge cases, test data and approval before activation." },
      { title: "Reporting and operations", detail: "Clarify measures, monitoring, ownership and support after any agreed launch." },
    ],
    technicalHeading: "Platforms, data and consent",
    technicalFactors: [
      { title: "Platform verification", detail: "Mailchimp, Brevo and HubSpot appear in the Digital Marketing fact pack; that does not establish support for this separate service." },
      { title: "Integration feasibility", detail: "Confirm systems, permissions, available interfaces, data quality and third-party dependencies." },
      { title: "Consent responsibility", detail: "Identify who supplies and validates consent records and communication rules. No legal advice or compliance certification is implied." },
      { title: "Ongoing ownership", detail: "Specify who monitors, edits and operates workflows after any project handover." },
    ],
    scopeQuestions: [
      "Which lifecycle or campaign workflow is in scope and what starts each step?",
      "Which platform and system connections are required and technically verified?",
      "Who owns audience data, permissions, content and approvals?",
      "What testing and acceptance criteria apply before activation?",
      "Who operates and supports the workflow after handover?",
    ],
    exampleContexts: [
      "A team mapping repeatable communication steps before choosing an automation approach.",
      "An organization clarifying CRM and audience-data dependencies for a workflow.",
      "A project assigning testing and operational ownership for agreed automated steps.",
    ],
    boundaries: [
      "Marketing Automation is distinct from ordinary campaign execution and from CRM implementation; exact boundaries require owner confirmation.",
      "Email marketing and automation are broad Digital Marketing activity areas. They do not verify platform or integration support for this separate service.",
      "Consent, privacy and data-processing duties must be assigned appropriately; this page does not provide legal advice or imply a compliance certification.",
      "Platform subscriptions, integrations, content production, ongoing operation and support are not automatic inclusions.",
    ],
    related: [
      { slug: "digital-marketing", title: "Digital Marketing", distinction: "Broader channel and campaign activities, including confirmed email marketing and automation at a general level." },
      { slug: "business-process-optimization", title: "Business Process Optimization", distinction: "A proposed process-level assessment focus rather than the configuration of a marketing workflow." },
    ],
    faqs: [
      { question: "Which automation platforms are supported?", answer: "No platform is confirmed for this separate service. A platform must be checked for project fit and technical support." },
      { question: "Does this include CRM implementation?", answer: "The available record does not establish CRM implementation. Define any integration or platform responsibilities explicitly." },
      { question: "Who supplies consent and audience data?", answer: "The client and Solensa responsibilities must be defined for the project. Compliance advice or certification is not implied." },
      { question: "Who operates workflows after launch?", answer: "Ongoing operation and support need to be assigned in the engagement agreement." },
    ],
  },
  {
    id: "SOL-DTM-007",
    slug: "business-process-optimization",
    title: "Business Process Optimization",
    seoTitle: "Business Process Optimization | Solensa Enterprise",
    metaDescription: "Explore business process optimization around workflow context, handoffs and constraints. Assessment, recommendations, implementation and measures are agreed per engagement.",
    positioning: "Make a defined business workflow easier to understand and improve.",
    buyerProblem: "A process may cross roles, systems and approval points. Understanding its current steps, exceptions and constraints helps an organization decide what change is appropriate before responsibilities or outcomes are assumed.",
    businessImpact: "Understanding handoffs, exceptions and controls first can help decision-makers consider changes without overlooking who depends on the current process.",
    scopeHeading: "Process questions to investigate",
    scopeIntro: "The service is confirmed as offered, while specific process types, methods, deliverables and implementation responsibilities remain open. These topics help shape an engagement without promising a fixed result.",
    scopeAreas: [
      { title: "Current-state understanding", detail: "Agree the process boundary, owner, participants, inputs and exceptions to examine." },
      { title: "Handoffs and bottlenecks", detail: "Consider where work waits, repeats or depends on unclear ownership, using evidence supplied for the process." },
      { title: "Controls and constraints", detail: "Record operational, policy, technical or regulatory constraints that affect possible changes." },
      { title: "Improvement options", detail: "Compare potential changes against agreed needs and implementation dependencies." },
      { title: "Future-state decisions", detail: "If redesign is in scope, identify who approves a proposed workflow and how it will be documented." },
      { title: "Implementation and measurement", detail: "Separate recommendations from system changes, change management and measurement responsibilities." },
    ],
    technicalHeading: "Process, systems and evidence",
    technicalFactors: [
      { title: "Process evidence", detail: "Identify procedures, examples, baseline data and staff input needed to understand the current workflow." },
      { title: "Systems involved", detail: "Map relevant applications and handoffs; no specific process-modeling or analytics tool is confirmed." },
      { title: "Control responsibilities", detail: "Client process owners remain responsible for decisions and any required policy or qualified compliance review." },
      { title: "Change implementation", detail: "Any software configuration, automation or operational rollout needs its own agreed scope and technical validation." },
    ],
    scopeQuestions: [
      "Which process and owner are in scope, and where does the process begin and end?",
      "What records, staff input and baseline information can be reviewed?",
      "Is the work assessment, recommendations, future-state design, implementation or a defined combination?",
      "Which controls, approvals and system dependencies apply?",
      "Who approves changes and how will any agreed measures be defined?",
    ],
    exampleContexts: [
      "A team documenting a multi-step workflow with several handoffs.",
      "An organization investigating repeated work or delays in a defined process.",
      "A process owner evaluating whether a proposed improvement depends on software or policy change.",
    ],
    boundaries: [
      "Business Process Optimization is framed here around a defined workflow. Digital Strategy Consulting concerns broader digital choices; this is a proposed content distinction, not approved policy.",
      "Recommendations do not automatically include process ownership, workforce decisions, software implementation, change management or ongoing operations.",
      "Legal, policy and regulated-control interpretation require appropriate client review; no certification or compliance determination is implied.",
      "No savings, productivity, cycle-time or financial outcome is guaranteed or supported by evidence in the available service record.",
    ],
    related: [
      { slug: "digital-strategy-consulting", title: "Digital Strategy Consulting", distinction: "Broader digital objectives and options versus a defined process and its workflow-level questions." },
      { slug: "marketing-automation", title: "Marketing Automation", distinction: "A separate marketing workflow service; platform and operating scope require confirmation." },
    ],
    faqs: [
      { question: "Does this service implement software?", answer: "The available record does not confirm software implementation as a standard inclusion. Any engineering or automation must be scoped explicitly." },
      { question: "Who approves a process change?", answer: "The client process owner and decision rights should be named for the engagement." },
      { question: "How are improvements measured?", answer: "Measures and baselines require agreement and reliable data. No savings, speed or productivity guarantee is recorded." },
      { question: "Does the service cover regulated processes?", answer: "Applicable controls and qualified responsibilities require explicit confirmation. No compliance certification is implied." },
    ],
  },
];

export const digitalTransformationServiceBySlug = Object.fromEntries(
  digitalTransformationServices.map((service) => [service.slug, service]),
) as Record<string, DigitalTransformationServiceContent>;

export const digitalTransformationGroups = [
  {
    title: "Growth and search",
    description: "Start with Digital Marketing for channel and campaign activity, SEO for organic-search work, or Technical SEO for site-level search considerations. Confirm the boundary and responsibility for each activity.",
    slugs: ["digital-marketing", "search-engine-optimization-seo", "technical-seo"],
  },
  {
    title: "Content and direction",
    description: "Use Content Strategy to discuss broader content choices and Digital Strategy Consulting to examine organization-level digital priorities. Deliverables and advisory scope are agreed for each engagement.",
    slugs: ["content-strategy", "digital-strategy-consulting"],
  },
  {
    title: "Workflows and operations",
    description: "Use Marketing Automation to discuss repeatable marketing workflows, or Business Process Optimization to examine a defined operating process. Neither implies a fixed platform or implementation package.",
    slugs: ["marketing-automation", "business-process-optimization"],
  },
] as const;
