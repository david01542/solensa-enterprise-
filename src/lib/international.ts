export const supportedLocales = [
  { code: "en", name: "English", dir: "ltr" },
  { code: "zh", name: "Chinese", dir: "ltr" },
  { code: "es", name: "Spanish", dir: "ltr" },
  { code: "fr", name: "French", dir: "ltr" },
  { code: "ar", name: "Arabic", dir: "rtl" },
  { code: "de", name: "German", dir: "ltr" },
  { code: "ru", name: "Russian", dir: "ltr" },
] as const;

export type LocaleCode = (typeof supportedLocales)[number]["code"];

export function slugifyService(title: string): string {
  return title
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/\//g, "-")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export type ServiceCategory = {
  id: string;
  slug: string;
  title: string;
  short: string;
  description: string;
  image: string;
  applications: string[];
  services: { id: string; title: string }[];
};

const service = (title: string) => ({
  id: slugifyService(title),
  title,
});

export const serviceCategories: ServiceCategory[] = [
  {
    id: "digital-transformation",
    slug: "digital-transformation",
    title: "Digital Transformation & Marketing",
    short: "Strategy, optimization and connected growth",
    description: "Digital strategy and marketing capabilities aligned with organizational goals and real operating needs.",
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1800&q=85",
    applications: ["Professional services", "Retail and digital commerce", "B2B organizations"],
    services: [
      service("Digital Marketing"),
      service("Search Engine Optimization (SEO)"),
      service("Technical SEO"),
      service("Content Strategy"),
      service("Digital Strategy Consulting"),
      service("Marketing Automation"),
      service("Business Process Optimization"),
    ],
  },
  {
    id: "management-systems",
    slug: "management-systems",
    title: "Management Systems & Enterprise Solutions",
    short: "Connected platforms for enterprise operations",
    description: "Enterprise management platforms that connect processes, teams, information and customers across the organization.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1800&q=85",
    applications: ["Multi-team operations", "Growing enterprises", "Customer-facing organizations"],
    services: [
      service("Enterprise Resource Planning (ERP) Systems"),
      service("Customer Relationship Management (CRM) Systems"),
      service("Human Resource Management Systems (HRMS)"),
      service("Human Capital Management (HCM) Systems"),
      service("Project Management Systems"),
      service("Task and Workflow Management Systems"),
      service("Inventory Management Systems"),
      service("Warehouse Management Systems"),
      service("Supply Chain Management Systems"),
      service("Financial Management Systems"),
      service("Accounting Management Systems"),
      service("Customer Support Management Systems"),
      service("Document Management Systems"),
      service("Enterprise Content Management Systems"),
      service("Learning Management Systems (LMS)"),
      service("School and Education Management Systems"),
      service("Healthcare Management Systems"),
      service("Fleet Management Systems"),
      service("Asset Management Systems"),
      service("Business Intelligence Dashboards"),
      service("Custom Enterprise Management Platforms"),
      service("Business Process Automation Systems"),
    ],
  },
  {
    id: "software-development",
    slug: "software-development",
    title: "Software Development",
    short: "Enterprise systems engineered for scale",
    description: "Custom applications and software platforms developed around specific operating requirements.",
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1800&q=85",
    applications: ["Enterprise operations", "Digital products", "Cloud-connected services"],
    services: [
      service("Custom Software Engineering"),
      service("Enterprise Software Development"),
      service("Business Software Development"),
      service("Desktop Application Development"),
      service("Web-Based Software Development"),
      service("Cloud-Based Software Development"),
      service("SaaS Platform Development"),
      service("Multi-Tenant Software Architecture"),
      service("Software Modernization"),
      service("Legacy System Modernization"),
      service("Software Maintenance and Support"),
      service("API Development"),
      service("API Integration"),
      service("Third-Party Software Integration"),
      service("Database Design and Development"),
      service("Backend Development"),
      service("Frontend Development"),
      service("Cloud Application Development"),
      service("Software Architecture Design"),
      service("System Integration"),
      service("Quality Assurance and Software Testing"),
    ],
  },
  {
    id: "website-development",
    slug: "website-development",
    title: "Website Development",
    short: "Digital experiences built for organizations",
    description: "Corporate, enterprise and commerce websites designed for performance, accessibility and maintainability.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1800&q=85",
    applications: ["Corporate communications", "Digital commerce", "Customer portals"],
    services: [
      service("Corporate Website Development"),
      service("Enterprise Website Development"),
      service("Business Website Development"),
      service("E-commerce Website Development"),
      service("Custom Website Development"),
      service("Web Application Development"),
      service("Progressive Web Application Development"),
      service("SaaS Website Development"),
      service("CMS Development"),
      service("Custom CMS Development"),
      service("Website Redesign"),
      service("Website Migration"),
      service("Website Maintenance"),
      service("Website Security and Optimization"),
      service("Website Performance Optimization"),
      service("Responsive Website Development"),
      service("Web Portal Development"),
      service("Landing Page Development"),
      service("Website Architecture and Technical Implementation"),
    ],
  },
  {
    id: "mobile-application-development",
    slug: "mobile-application-development",
    title: "Mobile Application Development",
    short: "Mobile software for connected teams and customers",
    description: "Mobile applications engineered for the devices, workflows and services organizations rely on.",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1800&q=85",
    applications: ["Field teams", "Customer-facing services", "Cross-platform products"],
    services: [
      service("Android Application Development"),
      service("iOS Application Development"),
      service("Cross-Platform Application Development"),
      service("Native Mobile Application Development"),
      service("Flutter Application Development"),
      service("React Native Application Development"),
      service("Enterprise Mobile Applications"),
      service("Business Mobile Applications"),
      service("E-commerce Mobile Applications"),
      service("Custom Mobile Application Development"),
      service("Mobile API Integration"),
      service("Mobile Application UI/UX Development"),
      service("Mobile Application Testing"),
      service("Mobile Application Maintenance"),
      service("Mobile Application Modernization"),
    ],
  },
  {
    id: "artificial-intelligence",
    slug: "artificial-intelligence",
    title: "Artificial Intelligence & Intelligent Systems",
    short: "Applied AI and intelligent automation",
    description: "Custom AI systems that analyze data, automate workflows and support more informed decisions.",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1800&q=85",
    applications: ["Business workflow automation", "Data analysis", "Decision support"],
    services: [
      service("Custom AI Software Development"),
      service("AI Application Development"),
      service("AI-Powered Business Solutions"),
      service("Machine Learning Solutions"),
      service("Deep Learning Solutions"),
      service("Generative AI Applications"),
      service("Large Language Model (LLM) Integration"),
      service("Natural Language Processing (NLP)"),
      service("Computer Vision Systems"),
      service("Predictive Analytics"),
      service("Intelligent Data Processing"),
      service("AI-Based Image and Video Analysis"),
      service("AI-Powered Recommendation Systems"),
      service("Intelligent Automation"),
      service("AI Workflow Automation"),
      service("Business Process Automation"),
      service("AI Chatbot Development"),
      service("AI Virtual Assistant Development"),
      service("AI API Integration"),
      service("Enterprise AI Integration"),
      service("AI Data Analysis Platforms"),
      service("Intelligent Decision-Support Systems"),
    ],
  },
  {
    id: "research-development",
    slug: "research-development",
    title: "Research & Development (R&D)",
    short: "From emerging ideas to practical technology",
    description: "Software, AI and applied engineering research that moves technology concepts toward validated products and systems.",
    image: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=1800&q=85",
    applications: ["Emerging technology", "Product innovation", "Applied engineering"],
    services: [
      service("Artificial Intelligence Research"),
      service("Machine Learning Research"),
      service("Deep Learning Research"),
      service("Generative AI Research"),
      service("Intelligent Systems Research"),
      service("Emerging Software Technology Research"),
      service("Advanced Data Processing Research"),
      service("Computer Vision Research"),
      service("Advanced Engineering Research"),
      service("Applied Technology Research"),
      service("Computational Engineering Research"),
      service("Materials Research"),
      service("Product Research and Development"),
      service("Technology Feasibility Studies"),
      service("Conceptual System Design"),
      service("Engineering Prototyping"),
      service("Experimental Engineering"),
      service("Emerging Technology Investigation"),
      service("Technology Demonstrator Development"),
      service("Experimental Product Development"),
    ],
  },
  {
    id: "cloud-infrastructure",
    slug: "cloud-infrastructure",
    title: "Cloud, Infrastructure & Technology Integration",
    short: "Reliable foundations for modern systems",
    description: "Cloud, infrastructure and integration capabilities for dependable applications, data platforms and connected operations.",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1800&q=85",
    applications: ["Cloud modernization", "Enterprise infrastructure", "System integration"],
    services: [
      service("Cloud Infrastructure Consulting"),
      service("Cloud Application Development"),
      service("Cloud Migration"),
      service("Cloud System Integration"),
      service("Database Infrastructure Development"),
      service("Enterprise Infrastructure Planning"),
      service("Server and Application Deployment"),
      service("Infrastructure Monitoring"),
      service("Data Management Solutions"),
      service("Software Deployment and Maintenance"),
      service("Technology Infrastructure Integration"),
    ],
  },
];

export const standardCategoryIds = [
  "digital-transformation",
  "management-systems",
  "software-development",
  "website-development",
  "mobile-application-development",
] as const;

const fullCategoryIds = serviceCategories.map((category) => category.id);
const standardServices = serviceCategories
  .filter((category) => standardCategoryIds.includes(category.id as (typeof standardCategoryIds)[number]))
  .flatMap((category) => category.services.map((item) => item.id));
const fullCommercialServices = serviceCategories.flatMap((category) =>
  category.services.map((item) => item.id),
);

export type Market = {
  slug: string;
  name: string;
  isoCode: string;
  kind: "country" | "region";
  introduction: string;
  availabilityCategory: "full-commercial" | "standard-international";
  supportedLanguages: LocaleCode[];
  availableCategoryIds: string[];
  availableServiceIds: string[];
  contactInformation: null;
  inquiryDestination: null;
};

function market(
  slug: string,
  name: string,
  isoCode: string,
  kind: Market["kind"],
  availabilityCategory: Market["availabilityCategory"],
  supportedLanguages: LocaleCode[],
  introduction: string,
): Market {
  const isFullCommercial = availabilityCategory === "full-commercial";
  return {
    slug,
    name,
    isoCode,
    kind,
    introduction,
    availabilityCategory,
    supportedLanguages,
    availableCategoryIds: isFullCommercial ? fullCategoryIds : [...standardCategoryIds],
    availableServiceIds: isFullCommercial ? fullCommercialServices : standardServices,
    contactInformation: null,
    inquiryDestination: null,
  };
}

export const markets: Market[] = [
  market("united-states", "United States", "US", "country", "full-commercial", ["en"], "Explore Solensa Enterprise commercial technology services for organizations in the United States."),
  market("canada", "Canada", "CA", "country", "full-commercial", ["en", "fr"], "Explore Solensa Enterprise commercial technology services for organizations in Canada."),
  market("united-kingdom", "United Kingdom", "GB", "country", "full-commercial", ["en"], "Explore Solensa Enterprise commercial technology services for organizations in the United Kingdom."),
  market("ukraine", "Ukraine", "UA", "country", "standard-international", ["en"], "Explore the core digital, management, software, website and mobile application services listed for Ukraine."),
  market("russia", "Russia", "RU", "country", "standard-international", ["en"], "Explore the core digital, management, software, website and mobile application services listed for Russia, subject to applicable regulations."),
  market("united-arab-emirates", "United Arab Emirates", "AE", "country", "full-commercial", ["en", "ar"], "Explore Solensa Enterprise commercial technology services for organizations in the United Arab Emirates."),
  market("europe", "Europe", "EU", "region", "standard-international", ["en"], "Explore the core digital, management, software, website and mobile application services listed for Europe."),
  market("australia", "Australia", "AU", "country", "standard-international", ["en"], "Explore the core digital, management, software, website and mobile application services listed for Australia."),
  market("china", "China", "CN", "country", "standard-international", ["en"], "Explore the core digital, management, software, website and mobile application services listed for China."),
  market("qatar", "Qatar", "QA", "country", "standard-international", ["en", "ar"], "Explore the core digital, management, software, website and mobile application services listed for Qatar."),
];

export function getMarket(slug: string): Market | undefined {
  return markets.find((item) => item.slug === slug || item.isoCode.toLowerCase() === slug.toLowerCase());
}

export function getMarketServices(marketEntry: Market): ServiceCategory[] {
  return serviceCategories
    .filter((category) => marketEntry.availableCategoryIds.includes(category.id))
    .map((category) => ({
      ...category,
      services: category.services.filter((item) =>
        marketEntry.availableServiceIds.includes(item.id),
      ),
    }));
}

export function getAvailableCategoryIds(marketEntry: Market | null): readonly string[] {
  return marketEntry?.availableCategoryIds ?? standardCategoryIds;
}

export function getAvailableServiceIds(marketEntry: Market | null): readonly string[] {
  return marketEntry?.availableServiceIds ?? standardServices;
}

export function isServiceAvailable(marketEntry: Market | null, serviceId: string): boolean {
  return getAvailableServiceIds(marketEntry).includes(serviceId);
}
