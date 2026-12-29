export type IndustryService = {
  title: string;
  category: string;
  slug: string;
};

export type IndustryContext = {
  slug: string;
  title: string;
  shortTitle: string;
  introduction: string;
  context: string;
  eyebrow: string;
  composition: "editorial" | "sequence" | "layers" | "boundaries" | "field-notes";
  applications: string[];
  considerations: string[];
  services: IndustryService[];
};

export const industryContexts: IndustryContext[] = [
  {
    slug: "professional-services",
    title: "Professional Services",
    shortTitle: "Knowledge-led work",
    eyebrow: "01 / Knowledge systems",
    composition: "editorial",
    introduction: "Connect information, client workflows and internal operations through software shaped around the way professional teams work.",
    context: "Professional organizations may coordinate work across client relationships, documents, engagements and internal approvals. Digital systems can help make those connections clearer when their scope is grounded in existing processes.",
    applications: ["Client and relationship workflows", "Document and knowledge management", "Engagement and task coordination"],
    considerations: ["Understand existing tools and handoffs", "Set clear access and information boundaries", "Plan for integration and ongoing ownership"],
    services: [
      { title: "Customer Relationship Management (CRM) Systems", category: "management-systems", slug: "customer-relationship-management-crm-systems" },
      { title: "Document Management Systems", category: "management-systems", slug: "document-management-systems" },
      { title: "Project Management Systems", category: "management-systems", slug: "project-management-systems" },
      { title: "Business Intelligence Dashboards", category: "management-systems", slug: "business-intelligence-dashboards" },
    ],
  },
  {
    slug: "retail-digital-commerce",
    title: "Retail & Digital Commerce",
    shortTitle: "Connected commerce",
    eyebrow: "02 / Commerce systems",
    composition: "sequence",
    introduction: "Explore how web, mobile and operational software can connect commerce experiences with the systems that support them.",
    context: "Commerce teams often work across product information, customer journeys, orders, inventory and service. A coherent digital system begins by mapping which of those workflows matter and how current platforms exchange information.",
    applications: ["Commerce websites and web applications", "Inventory and order workflows", "Customer-facing mobile experiences"],
    considerations: ["Keep customer experience and operational processes aligned", "Define integration and data ownership", "Consider accessibility, performance and maintenance"],
    services: [
      { title: "E-commerce Website Development", category: "website-development", slug: "e-commerce-website-development" },
      { title: "E-commerce Mobile Applications", category: "mobile-application-development", slug: "e-commerce-mobile-applications" },
      { title: "Inventory Management Systems", category: "management-systems", slug: "inventory-management-systems" },
      { title: "Marketing Automation", category: "digital-transformation", slug: "marketing-automation" },
    ],
  },
  {
    slug: "education",
    title: "Education",
    shortTitle: "Learning operations",
    eyebrow: "03 / Learning platforms",
    composition: "layers",
    introduction: "Consider digital platforms for learning delivery, administration and the everyday workflows around educational services.",
    context: "Educational organizations can have distinct needs across learners, educators, administration and supporting operations. Platform requirements should reflect the institution’s processes, user groups, data responsibilities and existing systems.",
    applications: ["Learning management and course workflows", "Education administration systems", "Web and mobile access for users"],
    considerations: ["Design for different user roles and access needs", "Review data handling and integration requirements", "Plan migration, support and change management"],
    services: [
      { title: "Learning Management Systems (LMS)", category: "management-systems", slug: "learning-management-systems-lms" },
      { title: "School and Education Management Systems", category: "management-systems", slug: "school-and-education-management-systems" },
      { title: "Custom Software Engineering", category: "software-development", slug: "custom-software-engineering" },
      { title: "Mobile Application UI/UX Development", category: "mobile-application-development", slug: "mobile-application-ui-ux-development" },
    ],
  },
  {
    slug: "healthcare",
    title: "Healthcare",
    shortTitle: "Care information systems",
    eyebrow: "04 / Information boundaries",
    composition: "boundaries",
    introduction: "Explore software and information-system considerations for healthcare organizations, with scope and data responsibilities defined carefully.",
    context: "Healthcare-related systems can involve sensitive information, multiple roles and consequential workflows. Any proposed technology needs a clearly defined purpose, appropriate review and organization-specific privacy, security and regulatory assessment.",
    applications: ["Healthcare management workflows", "Information and document handling", "Operational reporting and coordination"],
    considerations: ["Confirm legal, privacy and security requirements with qualified stakeholders", "Do not use illustrative content as clinical or regulatory guidance", "Define human review and accountability for consequential decisions"],
    services: [
      { title: "Healthcare Management Systems", category: "management-systems", slug: "healthcare-management-systems" },
      { title: "Document Management Systems", category: "management-systems", slug: "document-management-systems" },
      { title: "Business Intelligence Dashboards", category: "management-systems", slug: "business-intelligence-dashboards" },
      { title: "Data Management Solutions", category: "cloud-infrastructure", slug: "data-management-solutions" },
    ],
  },
  {
    slug: "field-operations",
    title: "Field Operations",
    shortTitle: "Work beyond the desk",
    eyebrow: "05 / Connected operations",
    composition: "field-notes",
    introduction: "Connect mobile workflows, operational systems and infrastructure considerations for teams working across locations.",
    context: "Field teams may need dependable access to schedules, records, assets and support while working in varied environments. Discovery should establish connectivity constraints, offline needs, device use and how information returns to central systems.",
    applications: ["Mobile workflows for distributed teams", "Fleet and asset information systems", "Operational monitoring and data exchange"],
    considerations: ["Map connectivity and device constraints", "Clarify offline behavior and synchronization needs", "Design for support, access control and operational continuity"],
    services: [
      { title: "Enterprise Mobile Applications", category: "mobile-application-development", slug: "enterprise-mobile-applications" },
      { title: "Fleet Management Systems", category: "management-systems", slug: "fleet-management-systems" },
      { title: "Asset Management Systems", category: "management-systems", slug: "asset-management-systems" },
      { title: "System Integration", category: "software-development", slug: "system-integration" },
      { title: "Infrastructure Monitoring", category: "cloud-infrastructure", slug: "infrastructure-monitoring" },
    ],
  },
];

export function getIndustryContext(slug: string) {
  return industryContexts.find((industry) => industry.slug === slug);
}
