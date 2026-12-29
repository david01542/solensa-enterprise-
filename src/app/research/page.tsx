import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = {
  title: "Research & Development",
  description: "Applied technology research, experimental engineering and product development.",
  alternates: { canonical: "/research" },
};

const cardTints = [
  "var(--solensa-ice-silver)",
  "var(--solensa-ice-silver)",
  "var(--solensa-ice-silver)",
  "var(--solensa-ice-silver)",
  "var(--solensa-ice-silver)",
  "var(--solensa-ice-silver)",
  "var(--solensa-platinum)",
  "var(--solensa-ice-silver)",
];

export default function ResearchPage() {
  const areas = [
    "Applied technology research",
    "Artificial intelligence research",
    "Software research",
    "Data systems research",
    "Product development",
    "Emerging technology",
    "Experimental engineering",
    "Technology evaluation",
  ];
  return (
    <>
      <PageHero
        eyebrow="Research & Development"
        title="Research for practical innovation."
        description="Applied research connects technical questions, experimentation and engineering to explore useful technology solutions."        visualSrc="/images/solensa/showcase/silver-wire-mesh.webp"
        visualAlt="A silver mesh form representing research and engineering connections"
      />
      <section className="bg-[var(--solensa-ice-silver)] py-24">
        <div className="container-main grid gap-12 lg:grid-cols-[.65fr_1.35fr]">
          <p className="eyebrow text-[var(--solensa-gunmetal)]">Research Programs</p>
          <div className="grid gap-5 md:grid-cols-2">
            {areas.map((area, index) => (
              <div
                key={area}
                style={{ backgroundColor: cardTints[index % cardTints.length] }}
                className="editorial-card-shadow rounded-xl border border-[var(--solensa-obsidian)]/8 p-8"
              >
                <span className="text-xs font-semibold text-[var(--solensa-gunmetal)]">0{index + 1}</span>
                <h2 className="mt-10 font-serif text-3xl text-[var(--solensa-obsidian)]">{area}</h2>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-[var(--solensa-obsidian)] py-24 text-[var(--solensa-white)]">
        <div className="container-main grid gap-12 lg:grid-cols-2">
          <div>
            <p className="eyebrow mb-6 text-[var(--solensa-platinum)]">Research Philosophy</p>
            <h2 className="display text-5xl sm:text-6xl">
              Evidence, iteration and practical learning.
            </h2>
          </div>
          <p className="text-lg leading-9 text-[var(--solensa-white)]/74">
            Research at Solensa Enterprise explores technical possibilities and evaluates how
            emerging ideas can address real organizational needs. Disciplined experimentation helps
            turn promising questions into informed engineering decisions.
          </p>
        </div>
      </section>
    </>
  );
}
