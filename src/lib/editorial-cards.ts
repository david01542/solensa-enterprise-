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
  { frontBg: "var(--solensa-ice-silver)", frontInk: "var(--solensa-obsidian)", frontMuted: "#535d64", frontAccent: "var(--solensa-gunmetal)", frontDivider: "rgba(23, 27, 31, 0.18)", backBg: "var(--solensa-obsidian)", backInk: "var(--solensa-white)", backMuted: "rgba(245, 246, 247, 0.76)", backAccent: "var(--solensa-platinum)", backDivider: "rgba(190, 197, 202, 0.24)", backPillBg: "rgba(190, 197, 202, 0.12)", backPillText: "var(--solensa-white)" },
  { frontBg: "#f5f6f7", frontInk: "var(--solensa-obsidian)", frontMuted: "#535d64", frontAccent: "var(--solensa-gunmetal)", frontDivider: "rgba(23, 27, 31, 0.16)", backBg: "var(--solensa-graphite)", backInk: "var(--solensa-white)", backMuted: "rgba(245, 246, 247, 0.76)", backAccent: "var(--solensa-platinum)", backDivider: "rgba(190, 197, 202, 0.24)", backPillBg: "rgba(190, 197, 202, 0.12)", backPillText: "var(--solensa-white)" },
  { frontBg: "#d7dde1", frontInk: "var(--solensa-obsidian)", frontMuted: "#465158", frontAccent: "var(--solensa-graphite)", frontDivider: "rgba(23, 27, 31, 0.18)", backBg: "var(--solensa-obsidian)", backInk: "var(--solensa-white)", backMuted: "rgba(245, 246, 247, 0.76)", backAccent: "var(--solensa-platinum)", backDivider: "rgba(190, 197, 202, 0.24)", backPillBg: "rgba(190, 197, 202, 0.12)", backPillText: "var(--solensa-white)" },
  { frontBg: "#e5e9ec", frontInk: "var(--solensa-obsidian)", frontMuted: "#535d64", frontAccent: "var(--solensa-gunmetal)", frontDivider: "rgba(23, 27, 31, 0.18)", backBg: "var(--solensa-graphite)", backInk: "var(--solensa-white)", backMuted: "rgba(245, 246, 247, 0.76)", backAccent: "var(--solensa-platinum)", backDivider: "rgba(190, 197, 202, 0.24)", backPillBg: "rgba(190, 197, 202, 0.12)", backPillText: "var(--solensa-white)" },
  { frontBg: "#c9d0d5", frontInk: "var(--solensa-obsidian)", frontMuted: "#465158", frontAccent: "var(--solensa-graphite)", frontDivider: "rgba(23, 27, 31, 0.2)", backBg: "var(--solensa-obsidian)", backInk: "var(--solensa-white)", backMuted: "rgba(245, 246, 247, 0.76)", backAccent: "var(--solensa-platinum)", backDivider: "rgba(190, 197, 202, 0.24)", backPillBg: "rgba(190, 197, 202, 0.12)", backPillText: "var(--solensa-white)" },
  { frontBg: "#eef1f3", frontInk: "var(--solensa-obsidian)", frontMuted: "#535d64", frontAccent: "var(--solensa-gunmetal)", frontDivider: "rgba(23, 27, 31, 0.16)", backBg: "var(--solensa-graphite)", backInk: "var(--solensa-white)", backMuted: "rgba(245, 246, 247, 0.76)", backAccent: "var(--solensa-platinum)", backDivider: "rgba(190, 197, 202, 0.24)", backPillBg: "rgba(190, 197, 202, 0.12)", backPillText: "var(--solensa-white)" },
  { frontBg: "#dde2e5", frontInk: "var(--solensa-obsidian)", frontMuted: "#465158", frontAccent: "var(--solensa-graphite)", frontDivider: "rgba(23, 27, 31, 0.18)", backBg: "var(--solensa-obsidian)", backInk: "var(--solensa-white)", backMuted: "rgba(245, 246, 247, 0.76)", backAccent: "var(--solensa-platinum)", backDivider: "rgba(190, 197, 202, 0.24)", backPillBg: "rgba(190, 197, 202, 0.12)", backPillText: "var(--solensa-white)" },
  { frontBg: "#bec5ca", frontInk: "var(--solensa-obsidian)", frontMuted: "#465158", frontAccent: "var(--solensa-graphite)", frontDivider: "rgba(23, 27, 31, 0.18)", backBg: "var(--solensa-graphite)", backInk: "var(--solensa-white)", backMuted: "rgba(245, 246, 247, 0.76)", backAccent: "var(--solensa-platinum)", backDivider: "rgba(190, 197, 202, 0.24)", backPillBg: "rgba(190, 197, 202, 0.12)", backPillText: "var(--solensa-white)" },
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
