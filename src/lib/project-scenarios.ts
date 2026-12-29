export type ProjectScenario = {
  slug: string;
  title: string;
  category: string;
  categoryId: string;
  summary: string;
  context: string;
  objective: string;
  scope: string[];
  capabilities: string[];
  relatedServices: { title: string; category: string; slug: string }[];
  diagram: "workflow" | "intelligence" | "commerce" | "field";
};

export const projectScenarios: ProjectScenario[] = [
  {
    slug: "reviewable-ai-knowledge-workflow",
    title: "Reviewable AI Knowledge Workflow",
    category: "Applied AI",
    categoryId: "ai-intelligent-automation",
    summary: "An illustrative scenario for helping teams find and organize information with human review.",
    context: "A team with large volumes of internal material might explore search, classification or summarization workflows, subject to approved data sources and appropriate review responsibilities.",
    objective: "The scenario explores how a bounded AI-assisted workflow could help users locate relevant material while keeping source context, uncertainty and human judgment visible.",
    scope: ["Select a narrow task and approved information sources", "Define access, retention and human-review requirements", "Evaluate outputs against representative examples before broader use"],
    capabilities: ["AI application planning", "Document and information workflows", "Access-aware system integration", "Validation and operational handover"],
    relatedServices: [
      { title: "AI Application Development", category: "artificial-intelligence", slug: "ai-application-development" },
      { title: "Document Management Systems", category: "management-systems", slug: "document-management-systems" },
      { title: "Enterprise AI Integration", category: "artificial-intelligence", slug: "enterprise-ai-integration" },
    ],
    diagram: "intelligence",
  },
  {
    slug: "commerce-platform-connections",
    title: "Commerce Platform Connections",
    category: "Web and commerce",
    categoryId: "web-development",
    summary: "An illustrative scenario for aligning a digital storefront with related operational systems.",
    context: "An organization planning a commerce experience might need to coordinate product content, customer journeys and information exchanged with inventory or support tools.",
    objective: "This scenario considers how a web experience and its connected systems could be scoped as one operating environment rather than a standalone interface.",
    scope: ["Review audience, content and platform needs", "Map integrations and data responsibilities", "Plan accessible responsive interfaces and ongoing maintenance"],
    capabilities: ["Commerce website planning", "API and system integration", "Content management", "Performance and accessibility review"],
    relatedServices: [
      { title: "E-commerce Website Development", category: "website-development", slug: "e-commerce-website-development" },
      { title: "Inventory Management Systems", category: "management-systems", slug: "inventory-management-systems" },
      { title: "Website Performance Optimization", category: "website-development", slug: "website-performance-optimization" },
    ],
    diagram: "commerce",
  },
  {
    slug: "mobile-field-coordination",
    title: "Mobile Field Coordination",
    category: "Mobile systems",
    categoryId: "mobile-app-development",
    summary: "An illustrative scenario for connecting field users with operational information and services.",
    context: "A distributed team might need mobile access to selected schedules, records or asset information. Requirements depend on devices, network conditions, identity, synchronization and the systems already in use.",
    objective: "The scenario explores a clear, bounded mobile workflow and the service connections needed to support it in varied operating conditions.",
    scope: ["Map field tasks, user roles and device constraints", "Define offline and synchronization behavior", "Plan secure connections, testing and support boundaries"],
    capabilities: ["Mobile application design", "Service and API integration", "Operational data handling", "Device and workflow testing"],
    relatedServices: [
      { title: "Enterprise Mobile Applications", category: "mobile-application-development", slug: "enterprise-mobile-applications" },
      { title: "Mobile API Integration", category: "mobile-application-development", slug: "mobile-api-integration" },
      { title: "Fleet Management Systems", category: "management-systems", slug: "fleet-management-systems" },
    ],
    diagram: "field",
  },
];

export function getProjectScenario(slug: string) {
  return projectScenarios.find((scenario) => scenario.slug === slug);
}
