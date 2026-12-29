import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { SilverImageFrame } from "@/components/silver-image-frame";

type Props = { params: Promise<{ slug: string }> };

const pages: Record<string, { title: string; eyebrow: string; intro: string; sections: string[] }> = {
  "career-opportunities": {
    title: "Career Opportunities",
    eyebrow: "Careers",
    intro: "Explore opportunities in software, artificial intelligence, digital transformation and applied research.",
    sections: ["Software development", "Artificial intelligence", "Digital transformation", "Data systems", "Applied research"],
  },
  "technology-collaboration": {
    title: "Technology Collaboration",
    eyebrow: "Partnerships",
    intro: "Explore technology development and engineering collaboration across evolving technical domains.",
    sections: ["Joint development", "System integration", "Technology transfer", "Applied innovation"],
  },
  "research-collaboration": {
    title: "Research Collaboration",
    eyebrow: "Partnerships",
    intro: "Initiate collaboration around applied research, prototyping and emerging technology exploration.",
    sections: ["Research scope", "Experimental development", "Technical exchange", "Publication pathways"],
  },
  "our-story": {
    title: "Our Story",
    eyebrow: "Corporate",
    intro: "Solensa Enterprise is formed around a shared ambition to connect research, engineering and practical technology.",
    sections: ["Founding leadership", "Applied research", "Technology development", "Long-term capability"],
  },
  "corporate-overview": {
    title: "Corporate Overview",
    eyebrow: "Corporate",
    intro: "Solensa Enterprise brings digital transformation, software and applied research into one technology group.",
    sections: ["Company overview", "Technology services", "Applied research", "Long-term vision"],
  },
  "corporate-philosophy": {
    title: "Corporate Philosophy",
    eyebrow: "Corporate",
    intro: "The group is guided by engineering rigor, institutional integrity and a belief in durable technological progress.",
    sections: ["Purpose", "Responsibility", "Integration", "Endurance"],
  },
  "leadership-governance": {
    title: "Leadership & Governance",
    eyebrow: "Corporate",
    intro: "A founding leadership structure guides strategic direction, organizational development and research priorities.",
    sections: ["Leadership", "Strategic oversight", "Accountability", "Responsible growth"],
  },
  "our-vision": {
    title: "Our Vision",
    eyebrow: "Corporate",
    intro: "To become a trusted technology group advancing useful and responsible innovation.",
    sections: ["Digital progress", "Technology development", "Engineering discipline", "Long-term contribution"],
  },
  "mission-values": {
    title: "Mission & Values",
    eyebrow: "Corporate",
    intro: "We develop technology and engineering solutions that help organizations address complex challenges.",
    sections: ["Innovation", "Integrity", "Engineering excellence", "Research", "Accountability", "Long-term thinking"],
  },
  "corporate-strategy": {
    title: "Corporate Strategy",
    eyebrow: "Corporate",
    intro: "Solensa Enterprise is developing capability across software, artificial intelligence and applied research.",
    sections: ["Research integration", "Software development", "Digital transformation", "Responsible innovation", "Long-term capability"],
  },
  "our-approach": {
    title: "Our Approach",
    eyebrow: "Corporate",
    intro: "A structured approach connects discovery, research, engineering and practical application.",
    sections: ["Discover", "Research", "Engineer", "Validate", "Advance"],
  },
  "innovation-philosophy": {
    title: "Innovation Philosophy",
    eyebrow: "Corporate",
    intro: "Innovation means converting difficult technical questions into useful, responsible and durable capabilities.",
    sections: ["Useful inquiry", "Disciplined experimentation", "Technical integrity", "Responsible advancement"],
  },
  "research-philosophy": {
    title: "Research Philosophy",
    eyebrow: "Corporate",
    intro: "Research provides the foundation for understanding, experimentation and evidence-led engineering.",
    sections: ["Applied questions", "Transparent process", "Prototype learning", "Shared knowledge"],
  },
  "global-presence": {
    title: "Global Presence",
    eyebrow: "Corporate",
    intro: "Solensa Enterprise is building an internationally minded technology group through collaboration, adaptable capabilities and long-term partnerships.",
    sections: ["Global perspective", "Cross-border collaboration", "Technology transfer", "Regional relevance"],
  },
  partnerships: {
    title: "Business Partnerships",
    eyebrow: "Connections",
    intro: "Explore collaboration across technology development, research, engineering and enterprise transformation.",
    sections: ["Technology partnerships", "Research collaboration", "Enterprise engagement", "Business proposals"],
  },
  "submit-proposal": {
    title: "Submit a Proposal",
    eyebrow: "Business",
    intro: "Share a technology, research or business proposal with the appropriate team.",
    sections: ["Define the opportunity", "Describe the context", "Identify the desired outcome", "Submit an inquiry"],
  },
  "request-consultation": {
    title: "Request a Consultation",
    eyebrow: "Business",
    intro: "Begin a focused conversation about technology development, software or applied research.",
    sections: ["Discovery conversation", "Technical context", "Capability alignment", "Next steps"],
  },
  "company-news": {
    title: "Company News",
    eyebrow: "Newsroom",
    intro: "Updates, announcements and institutional developments from Solensa Enterprise.",
    sections: ["Corporate updates", "Research updates", "Technology developments", "Publication releases"],
  },
  "press-media": {
    title: "Press & Media",
    eyebrow: "Newsroom",
    intro: "Media resources and official information about Solensa Enterprise.",
    sections: ["Company overview", "Leadership", "Technology areas", "Media inquiries"],
  },
  faq: {
    title: "Frequently Asked Questions",
    eyebrow: "Information",
    intro: "Answers to common questions about Solensa Enterprise's technology and research capabilities.",
    sections: [
      "What does Solensa Enterprise do?",
      "What technology services are available?",
      "How are projects scoped?",
      "How does research collaboration work?",
      "How can we begin a conversation?",
    ],
  },
  sitemap: {
    title: "Website Directory",
    eyebrow: "Navigation",
    intro: "A complete directory of Solensa Enterprise corporate, technology and research pages.",
    sections: ["Corporate", "Technology Services", "Technology Library", "Research & Insights", "Careers & Contact"],
  },
};

const cardTints = ["var(--solensa-ice-silver)", "var(--solensa-ice-silver)", "var(--solensa-ice-silver)", "var(--solensa-ice-silver)", "var(--solensa-ice-silver)", "var(--solensa-ice-silver)"];

export function generateStaticParams() {
  return Object.keys(pages).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const page = pages[slug];
  return page
    ? { title: page.title, description: page.intro, alternates: { canonical: `/${slug}` } }
    : { title: "Page" };
}

export default async function CorporateAndUtilityPage({ params }: Props) {
  const { slug } = await params;
  const page = pages[slug];
  if (!page) return notFound();
  return (
    <>
      <section className="editorial-page-hero relative overflow-hidden bg-[var(--solensa-obsidian)] text-[var(--solensa-white)]">
        <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(90deg,transparent_49.95%,rgba(229,233,236,.055)_50%,transparent_50.05%)]" />
        <div className="container-main editorial-page-hero-inner relative">
          <div className="editorial-page-hero-copy">
            <p className="eyebrow text-[var(--solensa-platinum)]">{page.eyebrow}</p>
            <h1 className="type-page-title">{page.title}</h1>
            <p className="editorial-page-hero-description">{page.intro}</p>
          </div>
          <SilverImageFrame src="/images/solensa/showcase/silver-wire-mesh.webp" alt={`Silver engineering visual for ${page.title}`} caption={`Solensa / ${page.eyebrow}`} />
        </div>
      </section>

      <section className="bg-[var(--solensa-white)] py-24">
        <div className="container-main">
          {slug === "faq" ? (
            <div className="max-w-4xl divide-y divide-[var(--solensa-obsidian)]/15">
              {page.sections.map((q) => (
                <details key={q} className="group py-7">
                  <summary className="cursor-pointer list-none font-serif text-3xl text-[var(--solensa-obsidian)]">
                    {q}
                    <span className="float-right text-[var(--solensa-gunmetal)]">+</span>
                  </summary>
                  <p className="mt-5 max-w-2xl leading-8 text-[var(--solensa-obsidian)]/72">
                    This capability is considered in relation to the applicable technical,
                    operational and organizational context. Contact Solensa Enterprise for a
                    focused conversation.
                  </p>
                </details>
              ))}
            </div>
          ) : slug === "sitemap" ? (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {[
                {
                  heading: "Corporate",
                  links: [
                    ["Company Overview", "/about"],
                    ["Our Vision", "/our-vision"],
                    ["Mission & Values", "/mission-values"],
                    ["Leadership", "/leadership"],
                  ],
                },
                {
                  heading: "Technology Services",
                  links: [
                    ["All Capabilities", "/businesses"],
                    ["Artificial Intelligence", "/businesses/artificial-intelligence"],
                    ["Software Development", "/businesses/software-development"],
                    ["Research & Development", "/businesses/research-development"],
                  ],
                },
                {
                  heading: "Technology Library",
                  links: [
                    ["Overview", "/technology"],
                    ["AI Applications", "/technology/ai-applications"],
                    ["Enterprise Software", "/technology/enterprise-software"],
                    ["Applied Research", "/technology/applied-research"],
                  ],
                },
                {
                  heading: "Research & Insights",
                  links: [
                    ["Research Programs", "/research"],
                    ["Insights", "/insights"],
                    ["Blog", "/blog"],
                    ["News", "/company-news"],
                  ],
                },
                {
                  heading: "Connect",
                  links: [
                    ["Careers", "/careers"],
                    ["Partnerships", "/partnerships"],
                    ["Contact", "/contact"],
                    ["Privacy Policy", "/legal/privacy-policy"],
                  ],
                },
              ].map((column, index) => (
                <div
                  key={column.heading}
                  style={{ backgroundColor: cardTints[index % cardTints.length] }}
                  className="editorial-card-shadow rounded-xl border border-[var(--solensa-obsidian)]/8 p-8"
                >
                  <h2 className="font-serif text-2xl text-[var(--solensa-obsidian)]">{column.heading}</h2>
                  <ul className="mt-4 space-y-2.5">
                    {column.links.map(([label, href]) => (
                      <li key={href}>
                        <Link href={href} className="text-sm font-medium text-[var(--solensa-gunmetal)] hover:underline">
                          {label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2">
              {page.sections.map((section, index) => (
                <div
                  key={section}
                  style={{ backgroundColor: cardTints[index % cardTints.length] }}
                  className="editorial-card-shadow rounded-xl border border-[var(--solensa-obsidian)]/8 p-8"
                >
                  <span className="text-xs font-semibold text-[var(--solensa-gunmetal)]">0{index + 1}</span>
                  <h2 className="mt-8 font-serif text-3xl text-[var(--solensa-obsidian)]">{section}</h2>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="bg-[var(--solensa-obsidian)] py-20 text-[var(--solensa-white)]">
        <div className="container-main flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <h2 className="display max-w-3xl text-5xl">Continue the conversation.</h2>
          <Link
            href="/contact"
            className="inline-flex items-center gap-8 rounded-xl border border-[var(--solensa-platinum)]/45 px-7 py-5 text-sm font-semibold text-[var(--solensa-platinum)] transition hover:bg-[var(--solensa-platinum)] hover:text-[var(--solensa-obsidian)]"
          >
            Contact Solensa <ArrowUpRight size={17} />
          </Link>
        </div>
      </section>
    </>
  );
}
