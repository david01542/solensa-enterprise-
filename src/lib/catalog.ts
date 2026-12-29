import { serviceCategories, slugifyService, standardCategoryIds } from "@/lib/international";

export type CatalogItem = {
  slug: string;
  divisionSlug: string;
  title: string;
  division: string;
  headline: string;
  description: string;
  problem: string;
  capabilities: string[];
  technologies: string[];
  industries: string[];
};

function makeServices(division: string, divisionSlug: string, names: string[]): CatalogItem[] {
  return names.map((title) => {
    const slug = slugifyService(title);
    const isErp = slug === "enterprise-resource-planning-erp-systems";
    const description = isErp
      ? "Connect finance, inventory and operations with an ERP system shaped around your workflows."
      : `${title} aligned with your workflows, systems and business goals.`;
    const problem = `Teams need ${title.toLowerCase()} that fit their workflows and systems. We define requirements and map a practical delivery path.`;
    return {
      slug,
      divisionSlug,
      title,
      division,
      headline: isErp ? "ERP Systems" : title,
      description,
      problem,
      capabilities: [
        "Requirements discovery and solution definition",
        "Architecture, engineering and implementation planning",
        "Integration with relevant workflows and systems",
        "Validation, documentation and operational handover",
      ],
      technologies: ["Enterprise architecture", "Cloud platforms", "Data systems", "Automation", "Secure integrations"],
      industries: ["Professional services", "Financial services", "Healthcare", "Education", "Retail"],
    };
  });
}

export const services: CatalogItem[] = [
  ...serviceCategories.flatMap((category) =>
    makeServices(category.title, category.slug, category.services.map((item) => item.title)),
  ),
];

export function canonicalServicePath(item: CatalogItem): string {
  const matching = services.filter((candidate) => candidate.slug === item.slug);
  const canonical = matching.find((candidate) =>
    standardCategoryIds.some((categoryId) => categoryId === candidate.divisionSlug),
  ) ?? matching[0] ?? item;
  return `/services/${canonical.divisionSlug}/${canonical.slug}`;
}

export const industries = [] as const;

export const technologies = [
  ["ai-applications","AI Applications","Artificial intelligence can support analysis, automation and decision-making across business workflows."],
  ["enterprise-software","Enterprise Software","Enterprise software connects people, processes and information through systems designed for operational needs."],
  ["cloud-platforms","Cloud Platforms","Cloud platforms provide flexible foundations for applications, services and organizational data."],
  ["data-systems","Data Systems","Data systems organize information so it can be managed, understood and used effectively."],
  ["intelligent-automation","Intelligent Automation","Automation combines software and defined workflows to reduce repetitive work and improve consistency."],
  ["digital-transformation","Digital Transformation","Digital transformation aligns technology, processes and organizational goals."],
  ["applied-research","Applied Research","Applied research explores technical questions and evaluates ideas against practical needs."],
  ["computer-vision","Computer Vision","Computer vision applies AI methods to interpret and extract information from visual data."],
] as const;
