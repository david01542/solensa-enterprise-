import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";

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

const heroImages: Record<string, { src: string; alt: string }> = {
  "career-opportunities": { src: "photo-1581091226825-a6a2a5aee158", alt: "Technology research workspace" },
  "technology-collaboration": { src: "photo-1498050108023-c5249f4df085", alt: "Software and technology collaboration workspace" },
  "research-collaboration": { src: "photo-1532094349884-543bc11b234d", alt: "Applied research laboratory" },
  "our-story": { src: "photo-1497366754035-f200968a6e72", alt: "Professional collaboration environment" },
  "corporate-overview": { src: "photo-1518770660439-4636190af475", alt: "Technology components and systems" },
  "corporate-philosophy": { src: "photo-1565043589221-1a6fd9ae45c7", alt: "Advanced engineering environment" },
  "leadership-governance": { src: "photo-1497366216548-37526070297c", alt: "Corporate leadership environment" },
  "our-vision": { src: "photo-1487958449943-2429e8be8625", alt: "Contemporary architecture representing long-term vision" },
  "mission-values": { src: "photo-1581091226825-a6a2a5aee158", alt: "Engineering work supporting technology development" },
  "corporate-strategy": { src: "photo-1497366811353-6870744d04b2", alt: "Planning environment for corporate strategy" },
  "our-approach": { src: "photo-1498050108023-c5249f4df085", alt: "Software and project development workspace" },
  "innovation-philosophy": { src: "photo-1555255707-c07966088b7b", alt: "Artificial intelligence research environment" },
  "research-philosophy": { src: "photo-1532094349884-543bc11b234b", alt: "Research equipment in a laboratory" },
  "global-presence": { src: "photo-1486406146926-c627a92ad1ab", alt: "International business architecture" },
  partnerships: { src: "photo-1497366754035-f200968a6e72", alt: "Professional collaboration environment" },
  "submit-proposal": { src: "photo-1450101499163-c8848c66ca85", alt: "Business proposal and planning documents" },
  "request-consultation": { src: "photo-1497366811353-6870744d04b2", alt: "Consultation and project planning space" },
  "company-news": { src: "photo-1497366754035-f200968a6e72", alt: "Solensa Enterprise newsroom environment" },
  "press-media": { src: "photo-1495020689067-958852a7765e", alt: "Press and publication workspace" },
  faq: { src: "photo-1518770660439-4636190af475", alt: "Technology components and systems" },
  sitemap: { src: "photo-1486406146926-c627a92ad1ab", alt: "Structured corporate architecture" },
};

const cardTints = ["#FFF9F4", "#FDECE2", "#DCF0FA", "#E1F0EC", "#F6ECE1", "#FCE8DD"];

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
  const hero = heroImages[slug] ?? {
    src: "photo-1486406146926-c627a92ad1ab",
    alt: "Solensa Enterprise corporate environment",
  };

  return (
    <>
      <section className="relative min-h-[540px] overflow-hidden bg-[#10232D] text-[#FBF7F3]">
        <Image
          fill
          priority
          src={`https://images.unsplash.com/${hero.src}?auto=format&fit=crop&w=2200&q=85`}
          alt={hero.alt}
          sizes="100vw"
          className="object-cover opacity-28"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_84%_22%,rgba(236,136,102,0.2),transparent_48%),linear-gradient(90deg,rgba(16,35,45,0.95),rgba(16,35,45,0.52))]"
        />
        <div className="container-main relative flex min-h-[540px] items-end pb-16 pt-36">
          <div className="max-w-5xl">
            <p className="eyebrow mb-6 text-[#F4A588]">{page.eyebrow}</p>
            <h1 className="display text-5xl sm:text-7xl lg:text-8xl">{page.title}</h1>
            <p className="mt-8 max-w-2xl text-lg leading-8 text-[#FBF7F3]/75">{page.intro}</p>
          </div>
        </div>
      </section>

      <section className="bg-[#FBF7F3] py-24">
        <div className="container-main">
          {slug === "faq" ? (
            <div className="max-w-4xl divide-y divide-[#162E3A]/15">
              {page.sections.map((q) => (
                <details key={q} className="group py-7">
                  <summary className="cursor-pointer list-none font-serif text-3xl text-[#162E3A]">
                    {q}
                    <span className="float-right text-[#B94B2B]">+</span>
                  </summary>
                  <p className="mt-5 max-w-2xl leading-8 text-[#162E3A]/72">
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
                  className="editorial-card-shadow rounded-xl border border-[#162E3A]/8 p-8"
                >
                  <h2 className="font-serif text-2xl text-[#162E3A]">{column.heading}</h2>
                  <ul className="mt-4 space-y-2.5">
                    {column.links.map(([label, href]) => (
                      <li key={href}>
                        <Link href={href} className="text-sm font-medium text-[#B94B2B] hover:underline">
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
                  className="editorial-card-shadow rounded-xl border border-[#162E3A]/8 p-8"
                >
                  <span className="text-xs font-semibold text-[#B94B2B]">0{index + 1}</span>
                  <h2 className="mt-8 font-serif text-3xl text-[#162E3A]">{section}</h2>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="bg-[#162E3A] py-20 text-[#FBF7F3]">
        <div className="container-main flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <h2 className="display max-w-3xl text-5xl">Continue the conversation.</h2>
          <Link
            href="/contact"
            className="inline-flex items-center gap-8 rounded-xl border border-[#F4A588]/45 px-7 py-5 text-sm font-semibold text-[#F4A588] transition hover:bg-[#EC8866] hover:text-[#10232D]"
          >
            Contact Solensa <ArrowUpRight size={17} />
          </Link>
        </div>
      </section>
    </>
  );
}
