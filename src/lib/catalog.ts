import { serviceCategories, slugifyService } from "@/lib/international";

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
  image: string;
};

const images = [
  "photo-1516321318423-f06f85e504b3",
  "photo-1454165804606-c3d57bc86b40",
  "photo-1460925895917-afdab827c52f",
  "photo-1498050108023-c5249f4df085",
  "photo-1551288049-bebda4e38f71",
  "photo-1677442136019-21780ecad995",
  "photo-1555255707-c07966088b7b",
  "photo-1497366754035-f200968a6e72",
  "photo-1581091226825-a6a2a5aee158",
  "photo-1532094349884-543bc11b234d",
];

function makeServices(division: string, divisionSlug: string, names: string[], start: number): CatalogItem[] {
  return names.map((title, index) => {
    const slug = slugifyService(title);
    const description = `${title} solutions designed by Solensa Enterprise combine requirements discovery, engineering expertise and secure implementation to support efficient, scalable and maintainable operations.`;
    const problem = `Organizations need ${title.toLowerCase()} solutions that fit existing systems, operational workflows, data requirements and long-term technology strategy. Our structured delivery approach helps teams define priorities, reduce implementation risk and plan for measurable outcomes.`;
    return {
      slug,
      divisionSlug,
      title,
      division,
      headline: `${title} for Modern, Complex Operations`,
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
      image: `https://images.unsplash.com/${images[(start + index) % images.length]}?auto=format&fit=crop&w=1800&q=85`,
    };
  });
}

export const services: CatalogItem[] = [
  ...serviceCategories.flatMap((category, index) =>
    makeServices(category.title, category.slug, category.services.map((item) => item.title), index * 3),
  ),
];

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
