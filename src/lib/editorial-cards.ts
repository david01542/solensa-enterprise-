export type CapabilityCardTheme = {
  frontBg: string;
  frontInk: string;
  frontMuted: string;
  frontAccent: string;
  frontDivider: string;
  backBg: string;
  backInk: string;
  backMuted: string;
  backAccent: string;
  backDivider: string;
  backPillBg: string;
  backPillText: string;
};

export const CAPABILITY_CARD_THEMES: CapabilityCardTheme[] = [
  {
    // 01: Ice Blue Mist front -> Deep Editorial Ink back
    frontBg: "#DCF0FA",
    frontInk: "#162E3A",
    frontMuted: "rgba(22, 46, 58, 0.72)",
    frontAccent: "#B94B2B",
    frontDivider: "rgba(22, 46, 58, 0.16)",
    backBg: "#162E3A",
    backInk: "#FBF7F3",
    backMuted: "rgba(251, 247, 243, 0.78)",
    backAccent: "#F4A588",
    backDivider: "rgba(251, 247, 243, 0.2)",
    backPillBg: "rgba(251, 247, 243, 0.12)",
    backPillText: "#FBF7F3",
  },
  {
    // 02: Warm Ivory Cream front -> Terracotta Peach back
    frontBg: "#FFF9F4",
    frontInk: "#162E3A",
    frontMuted: "rgba(22, 46, 58, 0.72)",
    frontAccent: "#B94B2B",
    frontDivider: "rgba(22, 46, 58, 0.14)",
    backBg: "#EC8866",
    backInk: "#162E3A",
    backMuted: "rgba(22, 46, 58, 0.85)",
    backAccent: "#162E3A",
    backDivider: "rgba(22, 46, 58, 0.22)",
    backPillBg: "rgba(22, 46, 58, 0.1)",
    backPillText: "#162E3A",
  },
  {
    // 03: Soft Pastel Peach front -> Deep Editorial Ink back
    frontBg: "#F9C6AB",
    frontInk: "#162E3A",
    frontMuted: "rgba(22, 46, 58, 0.78)",
    frontAccent: "#9E3E22",
    frontDivider: "rgba(22, 46, 58, 0.18)",
    backBg: "#162E3A",
    backInk: "#FBF7F3",
    backMuted: "rgba(251, 247, 243, 0.78)",
    backAccent: "#F4A588",
    backDivider: "rgba(251, 247, 243, 0.2)",
    backPillBg: "rgba(251, 247, 243, 0.12)",
    backPillText: "#FBF7F3",
  },
  {
    // 04: Blush Apricot front -> Warm Coral Peach back
    frontBg: "#FCE8DD",
    frontInk: "#162E3A",
    frontMuted: "rgba(22, 46, 58, 0.74)",
    frontAccent: "#B94B2B",
    frontDivider: "rgba(22, 46, 58, 0.16)",
    backBg: "#F4A588",
    backInk: "#162E3A",
    backMuted: "rgba(22, 46, 58, 0.86)",
    backAccent: "#162E3A",
    backDivider: "rgba(22, 46, 58, 0.22)",
    backPillBg: "rgba(22, 46, 58, 0.1)",
    backPillText: "#162E3A",
  },
  {
    // 05: Cool Seafoam Mist front -> Deep Slate Teal back
    frontBg: "#E1F0EC",
    frontInk: "#162E3A",
    frontMuted: "rgba(22, 46, 58, 0.74)",
    frontAccent: "#B94B2B",
    frontDivider: "rgba(22, 46, 58, 0.16)",
    backBg: "#1D3B4A",
    backInk: "#FBF7F3",
    backMuted: "rgba(251, 247, 243, 0.78)",
    backAccent: "#F6B095",
    backDivider: "rgba(251, 247, 243, 0.2)",
    backPillBg: "rgba(251, 247, 243, 0.12)",
    backPillText: "#FBF7F3",
  },
  {
    // 06: Warm Sand Linen front -> Terracotta Peach back
    frontBg: "#F6ECE1",
    frontInk: "#162E3A",
    frontMuted: "rgba(22, 46, 58, 0.74)",
    frontAccent: "#B94B2B",
    frontDivider: "rgba(22, 46, 58, 0.16)",
    backBg: "#EC8866",
    backInk: "#162E3A",
    backMuted: "rgba(22, 46, 58, 0.85)",
    backAccent: "#162E3A",
    backDivider: "rgba(22, 46, 58, 0.22)",
    backPillBg: "rgba(22, 46, 58, 0.1)",
    backPillText: "#162E3A",
  },
  {
    // 07: Soft Shell Rose front -> Deep Editorial Ink back
    frontBg: "#F7EAE4",
    frontInk: "#162E3A",
    frontMuted: "rgba(22, 46, 58, 0.74)",
    frontAccent: "#B94B2B",
    frontDivider: "rgba(22, 46, 58, 0.16)",
    backBg: "#162E3A",
    backInk: "#FBF7F3",
    backMuted: "rgba(251, 247, 243, 0.78)",
    backAccent: "#F4A588",
    backDivider: "rgba(251, 247, 243, 0.2)",
    backPillBg: "rgba(251, 247, 243, 0.12)",
    backPillText: "#FBF7F3",
  },
  {
    // 08: Pale Sky Horizon front -> Warm Apricot Peach back
    frontBg: "#E3F0FA",
    frontInk: "#162E3A",
    frontMuted: "rgba(22, 46, 58, 0.74)",
    frontAccent: "#B94B2B",
    frontDivider: "rgba(22, 46, 58, 0.16)",
    backBg: "#F5B297",
    backInk: "#162E3A",
    backMuted: "rgba(22, 46, 58, 0.85)",
    backAccent: "#162E3A",
    backDivider: "rgba(22, 46, 58, 0.22)",
    backPillBg: "rgba(22, 46, 58, 0.1)",
    backPillText: "#162E3A",
  },
];

export type DivisionEditorialCopy = {
  hook: string;
  label: string;
  technologies: string[];
};

export const DIVISION_EDITORIAL_COPY: Record<string, DivisionEditorialCopy> = {
  "digital-transformation": {
    hook: "Spot complexity early. Act with confidence.",
    label: "Digital Transformation",
    technologies: ["Digital strategy", "Technical SEO", "Marketing automation", "Process optimization"],
  },
  "management-systems": {
    hook: "Connected systems. Clearer decisions.",
    label: "Enterprise Solutions",
    technologies: ["ERP & CRM platforms", "Workflow automation", "BI dashboards", "Enterprise data"],
  },
  "software-development": {
    hook: "Build software around real work.",
    label: "Software Development",
    technologies: ["Custom architecture", "Cloud APIs", "Web & SaaS systems", "QA engineering"],
  },
  "website-development": {
    hook: "Digital experiences built for clarity.",
    label: "Website Development",
    technologies: ["Responsive web", "Custom CMS", "Web portals", "Performance & security"],
  },
  "mobile-application-development": {
    hook: "Dependable software in every hand.",
    label: "Mobile Applications",
    technologies: ["iOS & Android", "Cross-platform", "Mobile APIs", "UI/UX engineering"],
  },
  "artificial-intelligence": {
    hook: "Make intelligent technology useful.",
    label: "AI & Intelligent Systems",
    technologies: ["Machine learning", "LLM & NLP", "Computer vision", "Predictive analytics"],
  },
  "research-development": {
    hook: "Turn technical questions into direction.",
    label: "Research & Development",
    technologies: ["Applied AI research", "Prototyping", "Feasibility studies", "Systems modeling"],
  },
  "cloud-infrastructure": {
    hook: "Connect infrastructure with intent.",
    label: "Cloud & Integration",
    technologies: ["Cloud platforms", "System integration", "Database systems", "Infrastructure monitoring"],
  },
};
