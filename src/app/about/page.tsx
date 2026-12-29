import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = {
  title: "About Our Technology & Innovation Company",
  description:
    "Learn about Solensa Enterprise, our software engineering, artificial intelligence, applied research and responsible technology vision.",
  keywords: [
    "technology and innovation company",
    "software engineering company",
    "artificial intelligence company",
    "applied research team",
  ],
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Solensa Enterprise"
        title="Built for technology and innovation."
        description="Solensa Enterprise develops software, artificial intelligence and digital capabilities through applied research and engineering."        visualSrc="/images/solensa/showcase/silver-systems.webp"
        visualAlt="Silver glass structures connected as an engineered system"
      />
      <section className="bg-[var(--solensa-white)] py-24 lg:py-32">
        <div className="container-main grid gap-12 lg:grid-cols-[.7fr_1.3fr]">
          <p className="eyebrow text-[var(--solensa-gunmetal)]">Company Overview</p>
          <div>
            <h2 className="display text-5xl text-[var(--solensa-obsidian)] sm:text-6xl">
              Connected expertise. Practical outcomes.
            </h2>
            <p className="mt-8 max-w-3xl text-lg leading-9 text-[var(--solensa-obsidian)]/72">
              Solensa Enterprise brings together digital transformation, software development,
              artificial intelligence and research. Our teams connect technical exploration with
              practical solutions for organizational needs.
            </p>
          </div>
        </div>
      </section>
      <section className="bg-[var(--solensa-obsidian)] py-24 text-[var(--solensa-white)]">
        <div className="container-main grid gap-6 md:grid-cols-3">
          {[
            [
              "Our Mission",
              "To develop technology and engineering solutions that help organizations address complex challenges.",
            ],
            [
              "Our Vision",
              "To become a trusted technology group advancing useful, responsible innovation.",
            ],
            [
              "Our Philosophy",
              "Long-term capability grows through disciplined research, thoughtful engineering and continuous learning.",
            ],
          ].map(([title, text]) => (
            <div key={title} className="rounded-xl border border-[var(--solensa-white)]/12 bg-[var(--solensa-obsidian)] p-10">
              <h2 className="font-serif text-4xl text-[var(--solensa-platinum)]">{title}</h2>
              <p className="mt-8 leading-8 text-[var(--solensa-white)]/74">{text}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="bg-[var(--solensa-ice-silver)] py-24 lg:py-32">
        <div className="container-main">
          <p className="eyebrow mb-6 text-[var(--solensa-gunmetal)]">Core Values</p>
          <h2 className="display max-w-3xl text-5xl text-[var(--solensa-obsidian)] sm:text-6xl">
            Principles for responsible progress.
          </h2>
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[
              "Innovation",
              "Integrity",
              "Engineering excellence",
              "Research",
              "Accountability",
              "Long-term thinking",
            ].map((value, index) => (
              <div
                key={value}
                className="editorial-card-shadow rounded-xl border border-[var(--solensa-obsidian)]/8 bg-[var(--solensa-ice-silver)] p-8"
              >
                <span className="text-xs font-semibold text-[var(--solensa-gunmetal)]">0{index + 1}</span>
                <h3 className="mt-8 font-serif text-3xl text-[var(--solensa-obsidian)]">{value}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-[var(--solensa-white)] py-24 lg:py-32">
        <div className="container-main grid gap-14 lg:grid-cols-2">
          <div>
            <p className="eyebrow mb-6 text-[var(--solensa-gunmetal)]">Business Philosophy</p>
            <h2 className="display text-5xl text-[var(--solensa-obsidian)]">
              Research connected to implementation.
            </h2>
          </div>
          <div className="space-y-8 text-base leading-8 text-[var(--solensa-obsidian)]/72">
            <p>
              We view technology development as an integrated process. Research, software, data and
              organizational needs must inform one another.
            </p>
            <p>
              Our long-term strategy emphasizes thoughtful experimentation, engineering discipline
              and responsible innovation.
            </p>
          </div>
        </div>
      </section>
      <section className="border-t border-[var(--solensa-obsidian)]/15 bg-[var(--solensa-ice-silver)] py-24">
        <div className="container-main">
          <p className="eyebrow mb-10 text-[var(--solensa-gunmetal)]">Corporate Timeline</p>
          <div className="grid gap-8 md:grid-cols-4">
            {[
              ["Founding", "Established by Ali Hamza, Ali Hussain and Sajeel Amjad."],
              ["Formation", "A unified direction for research, software and engineering."],
              ["Expansion", "Continued development across emerging technology domains."],
              ["Long Term", "A globally minded technology group in formation."],
            ].map(([year, text]) => (
              <div key={year} className="border-t border-[var(--solensa-obsidian)]/30 pt-5">
                <h3 className="font-serif text-3xl text-[var(--solensa-obsidian)]">{year}</h3>
                <p className="mt-4 text-sm leading-7 text-[var(--solensa-obsidian)]/72">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
