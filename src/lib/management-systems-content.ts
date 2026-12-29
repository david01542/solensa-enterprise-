export type ManagementSystemsServiceContent = {
  id: string;
  slug: string;
  positioning: string;
  problem: string;
  whyItMatters: string;
  scopeHeading: string;
  scopeIntro: string;
  scopeAreas: { title: string; detail: string }[];
  considerations: { title: string; detail: string }[];
  contexts: string[];
  related: { slug: string; title: string; distinction: string }[];
  faqs: { question: string; answer: string }[];
};

export const managementSystemsServices: ManagementSystemsServiceContent[] = [
  {
    id: "SOL-MSE-001", slug: "enterprise-resource-planning-erp-systems",
    positioning: "Connect finance, inventory and operations with an ERP system shaped around your workflows.",
    problem: "Business information can be spread across separate finance, stock and operational tools, leaving teams to reconcile records and handoffs manually.",
    whyItMatters: "An ERP decision affects how core records, processes and reporting fit together, so requirements should reflect the way the organization actually operates.",
    scopeHeading: "Bring the operating picture together.", scopeIntro: "Use these areas to define the ERP question and the boundaries of a project. The catalogue does not confirm a vendor, module set or standard implementation package.",
    scopeAreas: [
      { title: "Finance and operations", detail: "Identify the business records and processes that need to be considered together." },
      { title: "Inventory and fulfillment", detail: "Clarify how stock information relates to purchasing, storage and operational decisions." },
      { title: "Workflow and roles", detail: "Map who creates, reviews and relies on each core transaction or record." },
      { title: "Reporting and control", detail: "Define the information leaders need and the access or approval requirements around it." },
    ],
    considerations: [
      { title: "Existing systems", detail: "List current applications, data sources, interfaces and ownership." },
      { title: "Migration and fit", detail: "Assess source-data quality, process fit and any vendor or licensing requirements before selecting an approach." },
      { title: "Delivery boundaries", detail: "Clarify whether discovery, configuration, custom engineering, integration, rollout or support is requested; none is implied by the catalogue description." },
    ],
    contexts: ["An organization reviewing how finance, inventory and operations records relate.", "A team evaluating whether one ERP direction fits its workflows and reporting needs."],
    related: [
      { slug: "financial-management-systems", title: "Financial Management Systems", distinction: "A finance-focused system area; an ERP may also include other operating domains, depending on agreed scope." },
      { slug: "accounting-management-systems", title: "Accounting Management Systems", distinction: "Accounting needs center on financial records and controls; ERP scope may cover a broader set of workflows." },
      { slug: "inventory-management-systems", title: "Inventory Management Systems", distinction: "Inventory focuses on stock records and movement; ERP considers how these relate to other enterprise processes." },
    ],
    faqs: [
      { question: "Which ERP product does Solensa implement?", answer: "The available service records do not confirm a named vendor, product, certification or partnership. Confirm any required platform with the team." },
      { question: "Does ERP scope include migration or integration?", answer: "The catalogue description does not establish those deliverables. Source systems, data condition and responsibility should be confirmed for the project." },
      { question: "What is the starting point?", answer: "Describe the finance, inventory and operational workflows involved, the current systems, and the decision you need to make." },
    ],
  },
  {
    id: "SOL-MSE-002", slug: "customer-relationship-management-crm-systems",
    positioning: "Clarify how customer information and relationship workflows should be organized across teams.",
    problem: "Customer records and interactions may be divided across teams or tools, making it harder to agree where information belongs and how work moves between people.",
    whyItMatters: "A CRM scope touches customer data, team responsibilities and operating processes; a system choice is useful only when those needs are clear.",
    scopeHeading: "Define the relationship workflow.", scopeIntro: "These are questions for CRM discovery, not a confirmed feature or vendor list.",
    scopeAreas: [
      { title: "Customer records", detail: "Identify the people, organizations and relationship information the system should represent." },
      { title: "Team handoffs", detail: "Map how information is created, updated and passed between relevant roles." },
      { title: "Interaction history", detail: "Decide what interaction context teams need and which sources are authoritative." },
      { title: "Views and reporting", detail: "Specify the questions the organization needs its customer information to answer." },
    ],
    considerations: [
      { title: "Data ownership", detail: "Agree record ownership, access expectations and duplicate-resolution responsibilities." },
      { title: "Connected tools", detail: "List required interfaces and verify them against actual platform capabilities." },
      { title: "Change and adoption", detail: "Identify process owners, approval needs and how affected teams will review proposed changes." },
    ],
    contexts: ["Teams clarifying where customer records should be maintained.", "Organizations reviewing how relationship information moves between functions."],
    related: [
      { slug: "customer-support-management-systems", title: "Customer Support Management Systems", distinction: "Support systems focus on service requests and support workflows; CRM scope may cover broader relationship records." },
      { slug: "business-intelligence-dashboards", title: "Business Intelligence Dashboards", distinction: "Dashboards present information for analysis; CRM concerns the underlying customer records and workflows." },
      { slug: "enterprise-resource-planning-erp-systems", title: "Enterprise Resource Planning (ERP) Systems", distinction: "ERP addresses broader enterprise processes; CRM focuses on customer relationship information and work." },
    ],
    faqs: [
      { question: "Is a particular CRM platform supported?", answer: "No named CRM platform, partnership or certification is confirmed in the available records. Technical fit and support must be checked." },
      { question: "Does the service include moving customer data?", answer: "Migration is not established as a standard deliverable. Data sources, quality, permissions and responsibilities need a project decision." },
      { question: "How is CRM different from customer support management?", answer: "The distinction used here is customer relationship records and broader team workflows versus support requests and service handling. Confirm the boundary for your situation." },
    ],
  },
  {
    id: "SOL-MSE-003", slug: "human-resource-management-systems-hrms",
    positioning: "Frame HR system needs around workforce records, administrative workflows and the people responsible for them.",
    problem: "People-related records and administrative steps can be spread across teams and tools, creating uncertainty about access, updates and process ownership.",
    whyItMatters: "HR systems handle sensitive organizational information. Requirements need to address roles, data handling and policy review as well as workflow fit.",
    scopeHeading: "Clarify people operations and records.", scopeIntro: "The service title identifies a system area; the actual HR workflows and technical scope require confirmation.",
    scopeAreas: [
      { title: "Workforce information", detail: "Determine which employee or organizational records are relevant and who owns them." },
      { title: "Administrative workflows", detail: "Map the HR processes, review steps and handoffs that matter to the organization." },
      { title: "Roles and access", detail: "Identify who may view or update different information and who approves access rules." },
      { title: "Reporting needs", detail: "Specify operational questions and reporting definitions without assuming a particular analytics feature." },
    ],
    considerations: [
      { title: "Sensitive data", detail: "Have the appropriate client owners determine data classification, retention, privacy and access requirements." },
      { title: "Existing people systems", detail: "Document current sources, interfaces and responsibilities before proposing changes." },
      { title: "Policy and review", detail: "Client HR, legal and security owners retain their applicable policy and compliance decisions." },
    ],
    contexts: ["An organization mapping people-administration workflows and their owners.", "A team clarifying role-based access and information needs for an HR system review."],
    related: [
      { slug: "human-capital-management-hcm-systems", title: "Human Capital Management (HCM) Systems", distinction: "HRMS is framed around HR records and administration; HCM may span broader workforce planning and development questions. Confirm the intended distinction." },
      { slug: "learning-management-systems-lms", title: "Learning Management Systems (LMS)", distinction: "LMS focuses on learning administration; HRMS scope may include other people operations." },
      { slug: "school-and-education-management-systems", title: "School and Education Management Systems", distinction: "School systems concern education-provider operations rather than workforce administration alone." },
    ],
    faqs: [
      { question: "What HR functions are included?", answer: "The fact pack does not establish a standard HR function set. Identify the workflows and records required for this engagement." },
      { question: "Does the service provide HR or legal advice?", answer: "No such advisory or compliance certification is established. Client subject-matter and qualified reviewers should approve policy requirements." },
      { question: "How should sensitive employee data be handled?", answer: "The client must identify applicable data, access, retention and privacy requirements for technical review before scope is agreed." },
    ],
  },
  {
    id: "SOL-MSE-004", slug: "human-capital-management-hcm-systems",
    positioning: "Consider how workforce information and people-related processes fit the organization’s operating needs.",
    problem: "Workforce information can support different teams and decisions, but ownership and definitions may vary between administrative, managerial and development processes.",
    whyItMatters: "HCM scope can intersect with HR administration, learning and reporting. A clear boundary helps prevent duplicated records and unclear responsibilities.",
    scopeHeading: "Connect workforce needs to system decisions.", scopeIntro: "The HCM label is not a verified feature specification. Confirm the functions, users and technical requirements that apply.",
    scopeAreas: [
      { title: "Workforce model", detail: "Clarify the people, roles and organizational structures that need to be represented." },
      { title: "People processes", detail: "Identify the administration, planning or development processes the organization wants to examine." },
      { title: "Information relationships", detail: "Decide how workforce information relates to HR, learning and other systems." },
      { title: "Decision support", detail: "Define the questions, definitions and access controls that inform workforce decisions." },
    ],
    considerations: [
      { title: "Relationship to HRMS", detail: "Agree what is in scope for HCM and what remains with a separate HR system or process." },
      { title: "Data and permissions", detail: "Have client owners confirm sensitive data, access and governance requirements." },
      { title: "Platform and integration", detail: "Verify required interfaces and available product behavior; no vendor support is confirmed in the record." },
    ],
    contexts: ["A leadership team clarifying workforce information needs across functions.", "An organization distinguishing HCM questions from HR administration and learning systems."],
    related: [
      { slug: "human-resource-management-systems-hrms", title: "Human Resource Management Systems (HRMS)", distinction: "HRMS centers on HR administration; HCM may involve a wider workforce-management perspective, subject to owner confirmation." },
      { slug: "learning-management-systems-lms", title: "Learning Management Systems (LMS)", distinction: "LMS focuses on learning workflows and records; HCM may connect to broader workforce questions." },
      { slug: "business-intelligence-dashboards", title: "Business Intelligence Dashboards", distinction: "Dashboards can present defined data; HCM concerns the people-system context and requirements." },
    ],
    faqs: [
      { question: "How does HCM differ from HRMS?", answer: "The proposed distinction is broader workforce context versus HR administration. Solensa has not confirmed this as a contractual boundary; define it for the engagement." },
      { question: "Which HCM platform is available?", answer: "No named product, vendor relationship or certification is established in the available service records." },
      { question: "Does HCM include learning management?", answer: "Learning Management Systems is a separate catalogue service. Any shared scope or integration should be stated explicitly." },
    ],
  },
  {
    id: "SOL-MSE-005", slug: "project-management-systems",
    positioning: "Align project information, coordination needs and decision visibility around the way work is governed.",
    problem: "Project information may be distributed across plans, updates, shared documents and team conversations, making it harder to see responsibilities and dependencies in one context.",
    whyItMatters: "A project system should reflect the organization’s delivery practices and decision needs; adopting a tool alone does not settle roles or governance.",
    scopeHeading: "Make project coordination explicit.", scopeIntro: "These areas help define a project-system requirement; they are not confirmed product features.",
    scopeAreas: [
      { title: "Project structure", detail: "Identify how initiatives, workstreams, milestones and dependencies should be represented." },
      { title: "Ownership and decisions", detail: "Clarify who updates plans, resolves dependencies and approves changes." },
      { title: "Progress visibility", detail: "Define the status information and review cadence stakeholders need." },
      { title: "Portfolio context", detail: "Decide whether the question concerns one project or relationships across multiple initiatives." },
    ],
    considerations: [
      { title: "Existing methods", detail: "Document current planning conventions and governance before considering system changes." },
      { title: "User groups", detail: "Identify contributors, managers and stakeholders and their different information needs." },
      { title: "Connections", detail: "Confirm if document, task, finance or identity systems must connect and how feasibility will be assessed." },
    ],
    contexts: ["Teams reviewing how milestones, ownership and dependencies are communicated.", "Organizations defining project reporting needs across more than one team."],
    related: [
      { slug: "task-and-workflow-management-systems", title: "Task and Workflow Management Systems", distinction: "Project management concerns project structure and oversight; task/workflow systems focus on repeatable work steps and handoffs." },
      { slug: "business-intelligence-dashboards", title: "Business Intelligence Dashboards", distinction: "Dashboards report on defined information; project systems organize project work and context." },
      { slug: "business-process-automation-systems", title: "Business Process Automation Systems", distinction: "Automation concerns executing defined process steps; project systems coordinate time-bounded work." },
    ],
    faqs: [
      { question: "Does this include project delivery management?", answer: "The catalogue lists Project Management Systems, not a project-management operating service. Confirm whether the request concerns system scope, advisory work or delivery responsibility." },
      { question: "Which project platform is supported?", answer: "No named platform or vendor partnership is confirmed. Specific platform requirements need technical verification." },
      { question: "How is this different from task management?", answer: "The proposed distinction is project-level structure and oversight versus task-level execution and workflow. Actual scope should be agreed." },
    ],
  },
  {
    id: "SOL-MSE-006", slug: "task-and-workflow-management-systems",
    positioning: "Clarify how tasks, handoffs and repeatable work should be represented across a team.",
    problem: "Work can rely on informal assignments and status updates, leaving teams unclear about the next step, owner or information needed to move a task forward.",
    whyItMatters: "Workflow requirements affect roles, exceptions and approvals. These need to be understood before selecting or changing a system.",
    scopeHeading: "Map work from request to completion.", scopeIntro: "The following topics help describe a task or workflow-system need. No platform or automation package is implied.",
    scopeAreas: [
      { title: "Work items", detail: "Define the tasks, attributes, priority and ownership information teams need." },
      { title: "Steps and handoffs", detail: "Describe how work moves between roles and what information each step needs." },
      { title: "Exceptions and approvals", detail: "Capture alternate paths, review points and decision responsibilities." },
      { title: "Status and visibility", detail: "Agree which status changes and summaries are useful to participants and managers." },
    ],
    considerations: [
      { title: "Repeatable versus project work", detail: "Decide if the need is ongoing process execution, a project plan or a combination." },
      { title: "Permissions and notifications", detail: "Specify role access and communication expectations for technical review." },
      { title: "Operational ownership", detail: "Name who will maintain workflow definitions and handle changes after any agreed work." },
    ],
    contexts: ["A team documenting recurring approvals and handoffs.", "An organization comparing task tracking needs with a broader project-management system."],
    related: [
      { slug: "project-management-systems", title: "Project Management Systems", distinction: "Project systems organize initiatives and dependencies; task/workflow systems focus on steps and repeatable handoffs." },
      { slug: "business-process-automation-systems", title: "Business Process Automation Systems", distinction: "Workflow systems may track and structure work; automation specifically raises questions about executing steps through software." },
      { slug: "customer-support-management-systems", title: "Customer Support Management Systems", distinction: "Support platforms concern customer-service cases; task/workflow systems can apply across other organizational work." },
    ],
    faqs: [
      { question: "Does this service automate every workflow?", answer: "No standard automation capability is specified by the catalogue. Tracking, routing, configuration and automation must be distinguished in the requested scope." },
      { question: "How does it differ from project management?", answer: "The proposed distinction is repeatable work steps versus initiative-level planning and oversight. Confirm the right focus during discovery." },
      { question: "Who owns workflow updates?", answer: "Ongoing system and process ownership is not established in the fact pack and should be assigned in the agreement." },
    ],
  },
  {
    id: "SOL-MSE-007", slug: "inventory-management-systems",
    positioning: "Define how stock records and inventory decisions should fit the organization’s operations.",
    problem: "Inventory information may be maintained in disconnected records, leaving teams to reconcile quantities, locations and changes manually.",
    whyItMatters: "Inventory processes connect purchasing, storage, fulfillment and finance. The system scope needs clear data ownership and operational boundaries.",
    scopeHeading: "Clarify the inventory picture.", scopeIntro: "These are inventory-system scoping topics, not a verified feature list or commitment to a particular deployment.",
    scopeAreas: [
      { title: "Items and records", detail: "Define the product or material information, identifiers and record owners involved." },
      { title: "Stock movement", detail: "Map the receipts, transfers, adjustments and issues that are relevant to the organization." },
      { title: "Locations and visibility", detail: "Clarify whether teams need to understand stock across one or multiple locations." },
      { title: "Planning and reporting", detail: "Identify inventory questions, thresholds or reports that the business wants to evaluate." },
    ],
    considerations: [
      { title: "Warehouse relationship", detail: "Decide which inventory records or movements belong with a warehouse-system scope." },
      { title: "Data capture", detail: "List existing data sources and any device or scanning requirements for feasibility review." },
      { title: "Financial and supply links", detail: "Identify connected processes, then verify interfaces and responsibilities rather than assuming them." },
    ],
    contexts: ["An organization clarifying how it records stock across operational locations.", "A team deciding how inventory questions relate to warehouse or finance systems."],
    related: [
      { slug: "warehouse-management-systems", title: "Warehouse Management Systems", distinction: "Inventory concerns stock records and decisions; warehouse management concerns the operating context of storage and movement." },
      { slug: "supply-chain-management-systems", title: "Supply Chain Management Systems", distinction: "Supply chain concerns flows and coordination across organizations or stages; inventory is one part of that picture." },
      { slug: "enterprise-resource-planning-erp-systems", title: "Enterprise Resource Planning (ERP) Systems", distinction: "ERP may connect inventory with other business domains; inventory management focuses on stock-related needs." },
    ],
    faqs: [
      { question: "Does this include warehouse operations?", answer: "Warehouse Management Systems is a separate catalogue service. Define which stock records and warehouse activities are in scope." },
      { question: "Are barcode or scanning devices supported?", answer: "No device or integration support is confirmed in the service records. Requirements need technical review." },
      { question: "Can inventory connect to finance or ERP?", answer: "The relationship is a scoping question. Required interfaces, data and platform feasibility must be confirmed." },
    ],
  },
  {
    id: "SOL-MSE-008", slug: "warehouse-management-systems",
    positioning: "Frame warehouse-system requirements around storage locations, movement and the work performed on site.",
    problem: "Warehouse activities may depend on separate records or informal coordination, making location, movement and task information difficult to keep aligned.",
    whyItMatters: "Warehouse system choices affect frontline processes, stock records and connected operations. Device, data and integration needs should be established first.",
    scopeHeading: "Describe the warehouse work.", scopeIntro: "These topics shape a warehouse-system conversation; the fact pack does not verify product features, devices or integrations.",
    scopeAreas: [
      { title: "Locations and storage", detail: "Clarify the site, zone, bin or other location concepts important to the operation." },
      { title: "Movement and handling", detail: "Map the receiving, put-away, transfer, picking or dispatch steps relevant to the request." },
      { title: "Work coordination", detail: "Identify roles, task assignments and exceptions that need attention." },
      { title: "Stock visibility", detail: "Define how warehouse records should relate to inventory records and business reporting." },
    ],
    considerations: [
      { title: "Site conditions", detail: "Document locations, operating constraints, connectivity and user context supplied by the client." },
      { title: "Devices and data capture", detail: "Record scanning, label or hardware requirements for verification; no device support is pre-confirmed." },
      { title: "Upstream and downstream systems", detail: "Identify inventory, order, transport or ERP interfaces and validate each dependency." },
    ],
    contexts: ["A team documenting storage, picking and movement information needs.", "An organization clarifying the boundary between warehouse activity and inventory records."],
    related: [
      { slug: "inventory-management-systems", title: "Inventory Management Systems", distinction: "Inventory centers on stock records; warehouse management on the operating activities and locations that handle stock." },
      { slug: "supply-chain-management-systems", title: "Supply Chain Management Systems", distinction: "Supply chain systems address coordination across a broader flow; warehouse management focuses on a facility context." },
      { slug: "business-process-automation-systems", title: "Business Process Automation Systems", distinction: "Automation concerns software-executed process steps; a warehouse system frames warehouse-specific information and work." },
    ],
    faqs: [
      { question: "Are warehouse scanners or hardware included?", answer: "Hardware, device compatibility and procurement are not confirmed. List the requirements for technical and commercial review." },
      { question: "Does this service include inventory management?", answer: "Inventory Management Systems is listed separately. The project must define shared records, processes and responsibilities." },
      { question: "Can warehouse software integrate with other systems?", answer: "No specific integration is verified by the service record. Interfaces and data exchange need project-specific assessment." },
    ],
  },
  {
    id: "SOL-MSE-009", slug: "supply-chain-management-systems",
    positioning: "Make supply-chain information needs and coordination points clear before considering system scope.",
    problem: "Supply-chain decisions can rely on information from multiple teams, partners and operating stages, with differing records and timing.",
    whyItMatters: "A system discussion may span internal processes and external dependencies. Participants, data access and system boundaries need to be explicit.",
    scopeHeading: "Map the flow and its information.", scopeIntro: "Use these questions to describe a supply-chain system need. They do not establish partner integrations or specific planning capabilities.",
    scopeAreas: [
      { title: "Flow and participants", detail: "Identify the stages, roles and external parties relevant to the problem." },
      { title: "Information needs", detail: "Define what status, quantity, timing or exception information matters to decisions." },
      { title: "Coordination and handoffs", detail: "Map how decisions and updates move across teams and process boundaries." },
      { title: "Operational constraints", detail: "Record service, inventory, timing or policy constraints provided by the business." },
    ],
    considerations: [
      { title: "External dependencies", detail: "Confirm partner access, data agreements and ownership before designing system connections." },
      { title: "Relationship to logistics", detail: "Clarify which supply-chain questions are in scope and which belong to transport, warehouse or inventory work." },
      { title: "Data and exceptions", detail: "Agree source-of-truth rules and how incomplete or delayed information should be handled." },
    ],
    contexts: ["A business identifying information gaps across supply and fulfillment steps.", "Teams deciding how internal operations and partner data should be considered together."],
    related: [
      { slug: "inventory-management-systems", title: "Inventory Management Systems", distinction: "Inventory focuses on stock records and decisions; supply chain addresses coordination across a wider flow." },
      { slug: "warehouse-management-systems", title: "Warehouse Management Systems", distinction: "Warehouse systems concern facility operations and stock handling; supply chain scope may span additional stages." },
      { slug: "fleet-management-systems", title: "Fleet Management Systems", distinction: "Fleet concerns vehicles and fleet-related information; supply chain systems address broader coordination needs." },
    ],
    faqs: [
      { question: "Does the service connect to supplier systems?", answer: "No partner interface, integration or external access is confirmed. Each dependency must be assessed and approved." },
      { question: "Does supply-chain scope include warehouse and fleet systems?", answer: "Those are separate catalogue services. Define the relationship and ownership for any shared work." },
      { question: "Can the system forecast or optimize supply?", answer: "No forecasting or optimization capability is verified by the current service records. Treat these as requirements to review, not a promised feature." },
    ],
  },
  {
    id: "SOL-MSE-010", slug: "financial-management-systems",
    positioning: "Define the financial information, planning and oversight needs behind a management-system decision.",
    problem: "Financial information may be spread across records and processes, making it difficult to align operational questions, approvals and reporting definitions.",
    whyItMatters: "Financial systems can affect sensitive records and business controls. Requirements and acceptance must be reviewed by the responsible finance owners.",
    scopeHeading: "Clarify the financial management context.", scopeIntro: "This page helps define the business question; no product, accounting advice or regulatory capability is established.",
    scopeAreas: [
      { title: "Financial information", detail: "Identify the records and summaries relevant to the organization’s management needs." },
      { title: "Planning and oversight", detail: "Clarify the review, approval and decision processes that rely on financial information." },
      { title: "Reporting definitions", detail: "Agree terminology, timing and ownership for requested financial views." },
      { title: "Operating relationships", detail: "Map how financial records relate to operations and other systems in scope." },
    ],
    considerations: [
      { title: "Finance ownership", detail: "Name the client decision-makers who validate processes, definitions and controls." },
      { title: "Sensitive data and controls", detail: "Confirm access, audit, retention and review requirements with client owners." },
      { title: "Accounting boundary", detail: "Distinguish financial management requirements from accounting records and transaction processing." },
    ],
    contexts: ["A finance team clarifying information and approval needs for a system discussion.", "An organization reviewing how financial views relate to operating systems."],
    related: [
      { slug: "accounting-management-systems", title: "Accounting Management Systems", distinction: "Financial management focuses on broader management information and oversight questions; accounting systems focus on accounting records and processes." },
      { slug: "enterprise-resource-planning-erp-systems", title: "Enterprise Resource Planning (ERP) Systems", distinction: "ERP may bring finance into a wider operating picture; financial management centers on finance-related requirements." },
      { slug: "business-intelligence-dashboards", title: "Business Intelligence Dashboards", distinction: "Dashboards present selected data; financial management systems concern the underlying finance context and processes." },
    ],
    faqs: [
      { question: "Is financial or accounting advice included?", answer: "The available record confirms a system service, not professional finance, tax, audit or accounting advice." },
      { question: "Does this include accounting functions?", answer: "Accounting Management Systems is a separate catalogue service. Specify which processes and records are involved." },
      { question: "Are compliance controls certified?", answer: "No certification or compliance determination is established. Client finance, legal and qualified reviewers must confirm applicable requirements." },
    ],
  },
  {
    id: "SOL-MSE-011", slug: "accounting-management-systems",
    positioning: "Frame accounting-system needs around records, transaction workflows and the controls the client requires.",
    problem: "Accounting work depends on consistent records, review responsibilities and timing. When these are unclear, a system decision can miss important operating or control needs.",
    whyItMatters: "Accounting records carry financial and organizational significance; client finance owners must validate the definitions and controls used in scope.",
    scopeHeading: "Set the accounting-system boundaries.", scopeIntro: "These are requirements to clarify, not confirmation of a standard accounting package or professional accounting service.",
    scopeAreas: [
      { title: "Records and transactions", detail: "Identify the accounting information and transaction types relevant to the request." },
      { title: "Review and approval", detail: "Map responsibilities, review points and any client-defined control requirements." },
      { title: "Periods and reporting", detail: "Clarify relevant timing, reporting views and terminology with finance owners." },
      { title: "Connections to operations", detail: "Determine how accounting information relates to other business records and systems." },
    ],
    considerations: [
      { title: "Client accounting policy", detail: "The client’s qualified finance team supplies and validates applicable accounting rules and decisions." },
      { title: "Access and auditability", detail: "Specify roles, record history and review expectations for technical assessment." },
      { title: "System relationship", detail: "Clarify whether accounting needs are standalone or part of a wider financial or ERP scope." },
    ],
    contexts: ["A business defining accounting records and review responsibilities for a system evaluation.", "A finance owner distinguishing accounting needs from broader financial planning questions."],
    related: [
      { slug: "financial-management-systems", title: "Financial Management Systems", distinction: "Accounting concerns records and accounting workflows; financial management may address wider oversight and management information." },
      { slug: "enterprise-resource-planning-erp-systems", title: "Enterprise Resource Planning (ERP) Systems", distinction: "ERP can frame accounting within wider enterprise operations, subject to confirmed scope." },
      { slug: "business-intelligence-dashboards", title: "Business Intelligence Dashboards", distinction: "Dashboards present data for review; accounting systems concern the records and processes behind accounting information." },
    ],
    faqs: [
      { question: "Does Solensa provide bookkeeping or accounting?", answer: "The catalogue lists Accounting Management Systems. It does not establish bookkeeping, audit, tax or professional accounting services." },
      { question: "Which accounting product is supported?", answer: "No named accounting platform or vendor relationship is confirmed. Validate any product requirement with the team." },
      { question: "Who approves accounting rules and controls?", answer: "The client’s authorized finance and qualified reviewers must own policy, accounting and control decisions." },
    ],
  },
  {
    id: "SOL-MSE-012", slug: "customer-support-management-systems",
    positioning: "Organize the information and workflow questions behind customer-support systems.",
    problem: "Support requests may pass through different channels and teams, making it harder to understand ownership, status and the context needed to respond.",
    whyItMatters: "Support processes affect customer communication and internal handoffs. The system should be evaluated against the organization’s service model and data responsibilities.",
    scopeHeading: "Make support work and ownership clear.", scopeIntro: "Use these topics to define a support-system need. No ticketing product, channel integration or response commitment is confirmed.",
    scopeAreas: [
      { title: "Requests and cases", detail: "Describe the kinds of customer-support records and information needed." },
      { title: "Assignment and handoffs", detail: "Map ownership, escalation and transfer points that may need to be represented." },
      { title: "Knowledge and context", detail: "Identify what reference information or customer context teams need to access." },
      { title: "Service visibility", detail: "Define the operational questions teams and managers want to review." },
    ],
    considerations: [
      { title: "Support channels", detail: "List current and desired channels, then verify any required interfaces or data flows." },
      { title: "Customer data", detail: "Confirm access, privacy and retention responsibilities with client owners." },
      { title: "Service commitments", detail: "Do not infer staffing, response times or support outcomes from a system-service listing." },
    ],
    contexts: ["A team reviewing how requests are assigned and transferred.", "An organization clarifying support information needs across customer channels."],
    related: [
      { slug: "customer-relationship-management-crm-systems", title: "Customer Relationship Management (CRM) Systems", distinction: "Support systems focus on requests and service handling; CRM focuses on broader customer relationships and records." },
      { slug: "document-management-systems", title: "Document Management Systems", distinction: "Document systems organize controlled information; support systems frame customer-request workflows." },
      { slug: "task-and-workflow-management-systems", title: "Task and Workflow Management Systems", distinction: "Support is a service context; task/workflow systems address repeatable steps across different functions." },
    ],
    faqs: [
      { question: "Does this include a customer-service team or managed support?", answer: "No staffing or managed support service is established by this catalogue entry. It concerns a management-system category; exact scope needs confirmation." },
      { question: "Which channels can be connected?", answer: "No channel integrations are confirmed. Identify required sources and verify technical support." },
      { question: "How is this different from CRM?", answer: "The proposed focus is request handling and support workflows versus broader relationship information. Confirm boundaries for the project." },
    ],
  },
  {
    id: "SOL-MSE-013", slug: "document-management-systems",
    positioning: "Clarify how business documents are organized, found, governed and connected to work.",
    problem: "Documents can be stored across locations and teams with inconsistent naming, access and version practices, making it harder to find the right record.",
    whyItMatters: "Document requirements involve users, permissions, lifecycle and retention. These decisions should reflect client policy and applicable obligations.",
    scopeHeading: "Define document work and control.", scopeIntro: "These topics help describe document-system requirements, without asserting a specific platform, migration or compliance capability.",
    scopeAreas: [
      { title: "Document types and records", detail: "Identify the information, record owners and business contexts the system should address." },
      { title: "Organization and retrieval", detail: "Define how people need to classify, search for and access records." },
      { title: "Review and versioning", detail: "Clarify collaboration, approvals and change-history expectations." },
      { title: "Lifecycle", detail: "Have client owners state retention, archival and disposal requirements for review." },
    ],
    considerations: [
      { title: "Permissions", detail: "Specify user roles and sensitive information boundaries." },
      { title: "Existing repositories", detail: "List locations and content sources; assess migration only if it is requested and confirmed." },
      { title: "Policy ownership", detail: "Client legal, records and security owners validate retention and compliance expectations." },
    ],
    contexts: ["Teams clarifying where controlled documents should live and how people find them.", "An organization reviewing document approval, version or access requirements."],
    related: [
      { slug: "enterprise-content-management-systems", title: "Enterprise Content Management Systems", distinction: "Document management centers on document records and related controls; ECM may address a wider content lifecycle and organizational scope." },
      { slug: "customer-support-management-systems", title: "Customer Support Management Systems", distinction: "Support systems organize request handling; document management concerns controlled information and records." },
      { slug: "business-process-automation-systems", title: "Business Process Automation Systems", distinction: "Automation concerns executing process steps; document systems concern information organization and control." },
    ],
    faqs: [
      { question: "Does this include migration of existing files?", answer: "Migration is not confirmed as a standard deliverable. Volume, formats, permissions and source conditions must be assessed." },
      { question: "Does the service certify records compliance?", answer: "No certification or legal determination is established. Client policy and qualified review remain necessary." },
      { question: "How is this different from ECM?", answer: "The proposed distinction is document-focused records and controls versus a potentially broader content lifecycle. Confirm the boundary during scoping." },
    ],
  },
  {
    id: "SOL-MSE-014", slug: "enterprise-content-management-systems",
    positioning: "Consider how organizational content, governance and lifecycle needs should be brought into a system discussion.",
    problem: "Enterprise content may be created and used across departments, with different storage, approval and lifecycle practices.",
    whyItMatters: "Content-system scope can span repositories, users and governance. Roles, content ownership and policy must be clear before implementation decisions.",
    scopeHeading: "See content across its lifecycle.", scopeIntro: "The label suggests an enterprise content-system context; the actual content types, platform and governance scope remain to be confirmed.",
    scopeAreas: [
      { title: "Content sources", detail: "Inventory the content types, repositories and departments relevant to the business question." },
      { title: "Lifecycle and ownership", detail: "Identify who creates, reviews, approves, updates and retires content." },
      { title: "Discovery and access", detail: "Define how users find content and which permissions or audiences apply." },
      { title: "Governance context", detail: "Record client-defined metadata, retention and review rules for appropriate owners to validate." },
    ],
    considerations: [
      { title: "Document-system boundary", detail: "Clarify which requirements are document-specific and which apply to broader enterprise content." },
      { title: "Repository and integration needs", detail: "List systems and interfaces for technical feasibility review; do not assume connectors." },
      { title: "Content migration", detail: "Assess source content and permissions only when migration is explicitly part of the requested scope." },
    ],
    contexts: ["An organization mapping content ownership across departments.", "Teams reviewing repository, discovery and lifecycle requirements together."],
    related: [
      { slug: "document-management-systems", title: "Document Management Systems", distinction: "Document management focuses on document records; ECM may cover broader content types and lifecycle questions." },
      { slug: "learning-management-systems-lms", title: "Learning Management Systems (LMS)", distinction: "LMS frames learning administration and content access in a learning context; ECM concerns wider enterprise content needs." },
      { slug: "business-process-automation-systems", title: "Business Process Automation Systems", distinction: "Content management organizes content; process automation concerns software-supported execution of workflow steps." },
    ],
    faqs: [
      { question: "Is ECM a named product Solensa owns?", answer: "No owned product or platform is identified in the service record. This page describes a catalogue service area only." },
      { question: "Does ECM include document management?", answer: "The areas may overlap. The project should state which content types, records and lifecycle needs are in scope." },
      { question: "Are retention and compliance rules provided?", answer: "No compliance advice or certification is established. Client policy and qualified reviewers must supply and validate applicable requirements." },
    ],
  },
  {
    id: "SOL-MSE-015", slug: "learning-management-systems-lms",
    positioning: "Frame learning-system requirements around learners, learning administration and the information organizations need.",
    problem: "Learning activities may involve different audiences, materials and administrative steps, while records and participation information are maintained separately.",
    whyItMatters: "An LMS decision should account for learning goals, accessibility, data ownership and the teams responsible for content and administration.",
    scopeHeading: "Clarify the learning context.", scopeIntro: "These topics help define an LMS requirement; no learning platform, content library or instructional service is established.",
    scopeAreas: [
      { title: "Learners and programs", detail: "Identify audiences, learning contexts and program structures relevant to the system question." },
      { title: "Content and access", detail: "Describe how learning materials are organized and who may access or maintain them." },
      { title: "Administration", detail: "Map enrollment, completion or review processes only as relevant and confirmed." },
      { title: "Learning information", detail: "Define the records and reporting questions for client owners to validate." },
    ],
    considerations: [
      { title: "Accessibility and user context", detail: "State user needs and accessibility requirements for design and technical review." },
      { title: "Learning content responsibility", detail: "Clarify who authors, owns and approves materials; content production is not implied." },
      { title: "Education-system boundary", detail: "Decide whether needs concern learning delivery or broader school administration." },
    ],
    contexts: ["An organization clarifying how learners access and complete internal learning.", "A team distinguishing learning administration from wider education management."],
    related: [
      { slug: "school-and-education-management-systems", title: "School and Education Management Systems", distinction: "LMS focuses on learning access and administration; school systems may address broader institution operations." },
      { slug: "human-resource-management-systems-hrms", title: "Human Resource Management Systems (HRMS)", distinction: "HRMS covers people administration; an LMS focuses on learning-related processes and information." },
      { slug: "human-capital-management-hcm-systems", title: "Human Capital Management (HCM) Systems", distinction: "HCM may relate learning to wider workforce needs; an LMS focuses on learning-system context." },
    ],
    faqs: [
      { question: "Does Solensa provide courses or training content?", answer: "The catalogue lists Learning Management Systems, not a learning-content library or training-delivery service." },
      { question: "Which LMS product is supported?", answer: "No named platform or vendor partnership is confirmed. Check technical fit and support for any required product." },
      { question: "How does an LMS differ from school management?", answer: "The proposed distinction is learning administration versus broader education-provider operations. Define which functions the project needs." },
    ],
  },
  {
    id: "SOL-MSE-016", slug: "school-and-education-management-systems",
    positioning: "Explore education-system needs through the institution’s people, information and operating processes.",
    problem: "Education providers may coordinate academic and administrative information across roles and departments, with systems that serve different parts of the institution.",
    whyItMatters: "Institutional requirements can involve sensitive learner information, multiple user groups and policy-specific workflows; these require careful client review.",
    scopeHeading: "Start with institutional needs.", scopeIntro: "The topics below are illustrative questions about education systems, not a verified product feature set.",
    scopeAreas: [
      { title: "Institutional records", detail: "Identify the information and record owners relevant to the organization’s question." },
      { title: "Academic and administrative processes", detail: "Clarify which workflows concern the request and who is responsible for them." },
      { title: "Users and access", detail: "Map staff, learner, family or other user groups only where relevant to the client context." },
      { title: "Information and reporting", detail: "Define useful views and reporting terms with the responsible institution owners." },
    ],
    considerations: [
      { title: "Sensitive learner data", detail: "Client privacy, security and education policy owners determine applicable requirements." },
      { title: "Learning platform boundary", detail: "Separate institution-wide management questions from the Learning Management Systems service." },
      { title: "Existing environment", detail: "List current systems, data sources and interfaces for verification; no product integrations are pre-confirmed." },
    ],
    contexts: ["An education provider mapping information and responsibilities across departments.", "A team distinguishing learning-system questions from wider institutional management needs."],
    related: [
      { slug: "learning-management-systems-lms", title: "Learning Management Systems (LMS)", distinction: "LMS focuses on learning-related access and administration; this service frames broader education-management questions." },
      { slug: "document-management-systems", title: "Document Management Systems", distinction: "Document systems address controlled records; education systems concern institutional processes and information context." },
      { slug: "business-intelligence-dashboards", title: "Business Intelligence Dashboards", distinction: "Dashboards can present agreed information; education management defines the institutional system context." },
    ],
    faqs: [
      { question: "Are student information or admissions features confirmed?", answer: "No detailed feature list is established. Identify the institution’s required processes and have technical and business owners verify them." },
      { question: "Does this include an LMS?", answer: "Learning Management Systems is listed separately. Define whether the inquiry concerns learning processes, institution operations or both." },
      { question: "Can the service make education-compliance claims?", answer: "No compliance certification or jurisdiction-specific determination is established. The institution’s qualified reviewers must validate requirements." },
    ],
  },
  {
    id: "SOL-MSE-017", slug: "healthcare-management-systems",
    positioning: "Clarify healthcare-organization system needs while keeping clinical, administrative and information boundaries explicit.",
    problem: "Healthcare organizations may coordinate operational information across teams and systems with distinct responsibilities and sensitivity requirements.",
    whyItMatters: "Healthcare contexts can involve regulated or sensitive information. Client clinical, privacy, security and compliance owners must define and validate applicable requirements.",
    scopeHeading: "Define the organizational context first.", scopeIntro: "This is a service-area introduction, not a clinical system specification, compliance claim or verified integration list.",
    scopeAreas: [
      { title: "Organizational need", detail: "Describe the operational question and the teams involved without assuming a clinical workflow." },
      { title: "Information boundaries", detail: "Identify the data categories and authorized owners who should review requirements." },
      { title: "Roles and process", detail: "Map users, decision rights and handoffs relevant to the system being considered." },
      { title: "Reporting context", detail: "Specify required views and definitions for responsible healthcare owners to validate." },
    ],
    considerations: [
      { title: "Clinical versus administrative scope", detail: "State whether the need is operational or clinical and identify qualified client reviewers." },
      { title: "Privacy and security", detail: "Client owners determine jurisdictional obligations, access, data handling and review requirements." },
      { title: "Technical and supplier dependencies", detail: "Verify every system interface, hosting assumption, product and third-party dependency." },
    ],
    contexts: ["A healthcare organization defining system boundaries and responsible reviewers.", "Teams clarifying whether an inquiry concerns administrative information or a clinical process."],
    related: [
      { slug: "customer-support-management-systems", title: "Customer Support Management Systems", distinction: "Support systems address customer request handling; healthcare management requires its own organizational and information context." },
      { slug: "document-management-systems", title: "Document Management Systems", distinction: "Document systems focus on records and lifecycle; healthcare system scope must identify its applicable information and process boundaries." },
      { slug: "business-intelligence-dashboards", title: "Business Intelligence Dashboards", distinction: "Dashboards present defined information; they do not establish healthcare management or clinical-system capability." },
    ],
    faqs: [
      { question: "Does this include electronic health records or clinical software?", answer: "No such product or clinical capability is confirmed by the available fact pack. Treat it as a requirement needing explicit business and technical verification." },
      { question: "Is the solution certified for healthcare compliance?", answer: "No certification or compliance status is established. Qualified client and technical reviewers must determine applicable requirements." },
      { question: "How should sensitive data be scoped?", answer: "Identify data categories, access and applicable obligations with client privacy, security and clinical owners before technical design." },
    ],
  },
  {
    id: "SOL-MSE-018", slug: "fleet-management-systems",
    positioning: "Frame fleet-system requirements around vehicles, operational information and the decisions teams need to make.",
    problem: "Fleet information may be distributed across vehicles, people and operating records, leaving teams to reconcile status and responsibility manually.",
    whyItMatters: "Fleet-system scope can depend on data sources, devices, locations and operational ownership; those dependencies should be understood before committing to an approach.",
    scopeHeading: "Make fleet information needs concrete.", scopeIntro: "The catalogue identifies a fleet-management system service; specific tracking, telematics or device support is not confirmed.",
    scopeAreas: [
      { title: "Vehicles and records", detail: "Identify fleet assets and the information the organization needs to maintain." },
      { title: "Operational events", detail: "Describe the updates, assignments or exceptions relevant to the fleet context." },
      { title: "Location and status", detail: "State whether location, availability or status data is needed and where it would originate." },
      { title: "Review and reporting", detail: "Define operational views and the teams responsible for their interpretation." },
    ],
    considerations: [
      { title: "Devices and telemetry", detail: "Specify any hardware or data-feed requirements; no device or telematics support is pre-confirmed." },
      { title: "Privacy and location data", detail: "Have client owners define data, access, retention and workforce considerations." },
      { title: "Fleet and supply-chain boundary", detail: "Clarify what belongs to vehicle operations and what belongs to broader logistics or supply-chain scope." },
    ],
    contexts: ["An organization documenting vehicle records and fleet-status information needs.", "A team separating fleet-system requirements from wider supply-chain coordination."],
    related: [
      { slug: "asset-management-systems", title: "Asset Management Systems", distinction: "Asset management may cover varied organizational assets; fleet management focuses on vehicle-related operating context." },
      { slug: "supply-chain-management-systems", title: "Supply Chain Management Systems", distinction: "Supply chain addresses broader flow coordination; fleet systems frame vehicle and fleet information needs." },
      { slug: "inventory-management-systems", title: "Inventory Management Systems", distinction: "Inventory concerns stock records and movement; fleet concerns vehicles and related operating information." },
    ],
    faqs: [
      { question: "Does the service include vehicle tracking?", answer: "No tracking, GPS, telematics or device capability is confirmed. Identify requirements and verify the relevant technical and privacy conditions." },
      { question: "Are integrations with vehicle hardware supported?", answer: "No hardware interfaces are listed in the fact pack. Treat them as project-specific technical verification items." },
      { question: "How is fleet management different from asset management?", answer: "The proposed distinction is vehicle-focused operational context versus a potentially wider asset set; confirm what assets and processes are in scope." },
    ],
  },
  {
    id: "SOL-MSE-019", slug: "asset-management-systems",
    positioning: "Clarify which organizational assets, records and lifecycle decisions a management system needs to support.",
    problem: "Asset information can be held across teams and records, making ownership, status and lifecycle context difficult to understand consistently.",
    whyItMatters: "An asset-system project needs an agreed asset definition, record owner and lifecycle boundary; otherwise separate operational and finance needs can be conflated.",
    scopeHeading: "Start by defining the asset.", scopeIntro: "These are asset-management requirements to explore, not confirmed tracking, maintenance or accounting features.",
    scopeAreas: [
      { title: "Asset scope", detail: "Agree which asset classes and organizational units are relevant." },
      { title: "Record and ownership", detail: "Define identifiers, custodians and the source of authoritative information." },
      { title: "Lifecycle events", detail: "Identify acquisition, assignment, movement, review or retirement questions that matter." },
      { title: "Visibility and accountability", detail: "Specify status views and responsibilities expected from the system context." },
    ],
    considerations: [
      { title: "Asset versus inventory", detail: "Distinguish tracked organizational assets from stock held for use, sale or fulfillment." },
      { title: "Asset versus fleet", detail: "Clarify if vehicles are included and whether separate fleet context applies." },
      { title: "Devices and maintenance", detail: "Verify any tracking hardware, service data or maintenance integration; none is confirmed by the service record." },
    ],
    contexts: ["A team defining ownership and records for organizational assets.", "An organization reviewing whether a fleet or inventory question fits a separate system area."],
    related: [
      { slug: "fleet-management-systems", title: "Fleet Management Systems", distinction: "Fleet focuses on vehicle-related operations; asset management may cover a wider set of assets." },
      { slug: "inventory-management-systems", title: "Inventory Management Systems", distinction: "Inventory concerns stock and movement; asset management concerns identified organizational assets and their lifecycle." },
      { slug: "enterprise-resource-planning-erp-systems", title: "Enterprise Resource Planning (ERP) Systems", distinction: "ERP can frame assets within broader business processes; asset management focuses on asset records and lifecycle needs." },
    ],
    faqs: [
      { question: "Does asset management include maintenance scheduling?", answer: "No maintenance or scheduling capability is confirmed in the available record. Specify it as a requirement for verification." },
      { question: "Which assets are covered?", answer: "The catalogue does not define asset classes. The organization must identify the assets and record owners in scope." },
      { question: "How is this different from inventory?", answer: "The proposed distinction is identified organizational assets versus stock and quantities. Some operational boundaries may overlap and should be agreed." },
    ],
  },
  {
    id: "SOL-MSE-020", slug: "business-intelligence-dashboards",
    positioning: "Turn reporting questions into a clear discussion about information, definitions and dashboard needs.",
    problem: "Teams may review different reports or definitions for the same business question, making it difficult to interpret information consistently.",
    whyItMatters: "A dashboard is only as useful as its source data, definitions, access and intended decisions. Those foundations need agreement before visual design.",
    scopeHeading: "Start with the decision, then the view.", scopeIntro: "The service name identifies a dashboard area; data connectors, analytics methods, metrics and tools need project-specific verification.",
    scopeAreas: [
      { title: "Business questions", detail: "Identify decisions and audiences the dashboard is intended to inform." },
      { title: "Measures and definitions", detail: "Agree terminology, calculation ownership and time periods with subject-matter owners." },
      { title: "Sources and data quality", detail: "List source systems and known limitations for technical assessment." },
      { title: "Views and access", detail: "Clarify useful summaries, detail levels, roles and refresh expectations." },
    ],
    considerations: [
      { title: "Source-system access", detail: "Verify data availability, permissions, freshness and interface feasibility." },
      { title: "Metric ownership", detail: "Business owners validate definitions and interpretation; no standard KPI set is established." },
      { title: "Tools and refresh", detail: "No visualization platform, connector or refresh schedule is confirmed in the fact pack." },
    ],
    contexts: ["A leadership team clarifying which operating questions need consistent reporting.", "An organization reviewing data definitions before commissioning dashboard work."],
    related: [
      { slug: "financial-management-systems", title: "Financial Management Systems", distinction: "Financial management concerns finance processes and information; dashboards present selected, agreed information." },
      { slug: "customer-relationship-management-crm-systems", title: "Customer Relationship Management (CRM) Systems", distinction: "CRM concerns customer records and workflows; dashboards may present data only where access and definitions are confirmed." },
      { slug: "enterprise-resource-planning-erp-systems", title: "Enterprise Resource Planning (ERP) Systems", distinction: "ERP concerns connected operating systems; dashboards concern views and decisions built on verified sources." },
    ],
    faqs: [
      { question: "Which dashboard or BI product is supported?", answer: "No named platform or connector is confirmed. Verify product requirements, licensing, access and technical fit." },
      { question: "Will dashboards include specific KPIs?", answer: "No KPI set or performance target is established. Business owners must define and approve measures and calculations." },
      { question: "Can data be combined from several systems?", answer: "Multi-source integration is not guaranteed. List systems, permissions and data quality concerns for feasibility review." },
    ],
  },
  {
    id: "SOL-MSE-021", slug: "custom-enterprise-management-platforms",
    positioning: "Explore a tailored enterprise platform when requirements do not fit neatly within a single system area.",
    problem: "Organizations may have operating requirements that cross teams or do not map cleanly to existing system categories, creating questions about fit, ownership and boundaries.",
    whyItMatters: "A custom platform decision has long-term implications for architecture, data, security, operation and support. First establish whether custom work is appropriate.",
    scopeHeading: "Test the case for a tailored platform.", scopeIntro: "The catalogue lists custom enterprise management platforms. It does not establish a particular product, architecture, technology or implementation package.",
    scopeAreas: [
      { title: "Operating problem", detail: "Define the workflows, users and constraints that existing systems do not address." },
      { title: "Requirements and boundaries", detail: "Separate essential needs from preferences and identify dependencies or external systems." },
      { title: "Information model", detail: "Clarify important records, data ownership, permissions and reporting context." },
      { title: "Lifecycle expectations", detail: "Discuss deployment, maintenance, future changes and operational ownership as separate decisions." },
    ],
    considerations: [
      { title: "Build, configure or connect", detail: "Compare custom engineering with existing products or integration only after technical assessment." },
      { title: "Architecture and security", detail: "Confirm technology, hosting, access, threat and review requirements with responsible owners." },
      { title: "Long-term operation", detail: "Define who supports, maintains and funds the system after any initial project." },
    ],
    contexts: ["A business documenting a cross-functional requirement that spans existing systems.", "A team comparing custom development with configuration or integration options."],
    related: [
      { slug: "enterprise-resource-planning-erp-systems", title: "Enterprise Resource Planning (ERP) Systems", distinction: "ERP is a named system domain; custom platform work should be considered only when requirements and alternatives are assessed." },
      { slug: "business-process-automation-systems", title: "Business Process Automation Systems", distinction: "Automation addresses execution of defined process steps; a custom platform may cover a broader, tailored system need." },
      { slug: "task-and-workflow-management-systems", title: "Task and Workflow Management Systems", distinction: "Task/workflow systems frame recurring work; custom enterprise platform scope must be justified by the broader requirements." },
    ],
    faqs: [
      { question: "Does this mean Solensa has a ready-made enterprise product?", answer: "No owned or ready-made product is identified in the catalogue or fact pack. This page describes a listed service area only." },
      { question: "How is custom work compared with an existing product?", answer: "Requirements and constraints should be documented, then available options and dependencies assessed. No specific build-versus-buy method is confirmed." },
      { question: "Is ongoing support included?", answer: "Support and maintenance are not established as automatic inclusions. Agree operational responsibility and commercial terms explicitly." },
    ],
  },
  {
    id: "SOL-MSE-022", slug: "business-process-automation-systems",
    positioning: "Separate the process problem from the automation decision, then define what a system would need to do.",
    problem: "Repeated work may involve manual handoffs or routine steps, but automating an unclear process can preserve exceptions and ownership problems rather than resolve them.",
    whyItMatters: "Automation affects how work is initiated, reviewed and handled when conditions differ. Process owners need to define those rules and responsibilities.",
    scopeHeading: "Understand the process before automation.", scopeIntro: "These topics support a requirements conversation. No specific automation platform, integration, process or guaranteed efficiency result is confirmed.",
    scopeAreas: [
      { title: "Process boundary", detail: "Identify where the process starts and ends, its owner and the people involved." },
      { title: "Rules and exceptions", detail: "Document decisions, alternate paths and conditions that change the next step." },
      { title: "Information and approvals", detail: "Clarify inputs, records, permission and review responsibilities." },
      { title: "Human oversight", detail: "Determine where staff review, override or own outcomes in the process." },
    ],
    considerations: [
      { title: "Process versus system", detail: "Separate process analysis or redesign from software configuration and implementation." },
      { title: "Integration dependencies", detail: "List systems and interfaces for verification; feasibility and access are not assumed." },
      { title: "Control and operations", detail: "Assign monitoring, exception handling, change control and ongoing ownership with client decision-makers." },
    ],
    contexts: ["A process owner evaluating whether defined repeatable steps could be supported by software.", "A team clarifying handoffs and exception paths before considering automation."],
    related: [
      { slug: "task-and-workflow-management-systems", title: "Task and Workflow Management Systems", distinction: "Workflow systems may organize and track steps; process automation raises separate questions about system-executed actions." },
      { slug: "custom-enterprise-management-platforms", title: "Custom Enterprise Management Platforms", distinction: "Automation focuses on process execution; a custom platform may address a wider tailored system requirement." },
      { slug: "project-management-systems", title: "Project Management Systems", distinction: "Project systems coordinate time-bounded initiatives; process automation concerns repeatable operating work." },
    ],
    faqs: [
      { question: "Does this include process redesign?", answer: "The catalogue does not specify whether analysis, redesign or implementation is included. State the requested responsibility and outputs." },
      { question: "Which processes can be automated?", answer: "No process type or automation capability is verified. Assess process rules, exceptions, systems and human oversight for each project." },
      { question: "Does automation guarantee faster or lower-cost operations?", answer: "No outcome or performance guarantee is established. Define measures and baselines only if they can be supported and approved." },
    ],
  },
];

export const managementSystemsServiceBySlug = Object.fromEntries(
  managementSystemsServices.map((service) => [service.slug, service]),
) as Record<string, ManagementSystemsServiceContent>;

export const managementSystemsGroups = [
  {
    title: "Core enterprise administration and finance",
    description: "Compare system questions across enterprise operations, customer relationships, workforce administration and financial records. Related domains may overlap, so define the records, owners and processes in scope.",
    slugs: ["enterprise-resource-planning-erp-systems", "customer-relationship-management-crm-systems", "human-resource-management-systems-hrms", "human-capital-management-hcm-systems", "financial-management-systems", "accounting-management-systems"],
  },
  {
    title: "Operations, delivery and assets",
    description: "Start with how work is coordinated, stock is recorded, materials move or organizational assets are managed. Separate facility, inventory, fleet and wider supply-chain questions before defining system boundaries.",
    slugs: ["project-management-systems", "task-and-workflow-management-systems", "inventory-management-systems", "warehouse-management-systems", "supply-chain-management-systems", "fleet-management-systems", "asset-management-systems"],
  },
  {
    title: "Information, content and service systems",
    description: "Explore how information is managed, found, presented or used in customer-support and learning contexts. Clarify whether the need concerns records, broader content, reporting, service workflows or learning administration.",
    slugs: ["customer-support-management-systems", "document-management-systems", "enterprise-content-management-systems", "business-intelligence-dashboards", "learning-management-systems-lms"],
  },
  {
    title: "Sector and tailored systems",
    description: "Use these entries for institution-specific or cross-functional requirements. Education and healthcare contexts need their own owner reviews; custom platforms and process automation require explicit technical scoping.",
    slugs: ["school-and-education-management-systems", "healthcare-management-systems", "custom-enterprise-management-platforms", "business-process-automation-systems"],
  },
] as const;
