import type { Metadata } from "next";
import { EditorialCapabilityCard } from "@/components/editorial-capability-card";
import { technologies } from "@/lib/catalog";
import { SilverImageFrame } from "@/components/silver-image-frame";

export const metadata: Metadata = {
  title: "Technology Library",
  description: "Explore Solensa Enterprise technology domains, applications and relevance.",
  alternates: { canonical: "/technology" },
};

export default function TechnologyLibraryPage() {
  return (
    <>
      <section className="editorial-page-hero relative overflow-hidden bg-[var(--solensa-obsidian)] text-[var(--solensa-white)]">
        <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(90deg,transparent_49.95%,rgba(229,233,236,.055)_50%,transparent_50.05%)]" />
        <div className="container-main editorial-page-hero-inner relative">
          <div className="editorial-page-hero-copy">
            <p className="eyebrow mb-6 text-[var(--solensa-platinum)]">Technology Library</p>
            <h1 className="type-page-title">
              One ecosystem. Connected technical disciplines.
            </h1>
            <p className="editorial-page-hero-description">Explore Solensa Enterprise technology domains and their relevance to software, systems and applied engineering.</p>
          </div>
          <SilverImageFrame src="/images/solensa/showcase/silver-wire-mesh.webp" alt="A silver mesh representing connected technical disciplines" caption="Technology / connected disciplines" />
        </div>
      </section>
      <section className="bg-[var(--solensa-ice-silver)] py-24">
        <div className="container-main grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {technologies.map((tech, index) => (
            <EditorialCapabilityCard
              key={tech[0]}
              variant="editorial"
              index={index}
              categoryLabel="Technology Domain"
              title={tech[1]}
              description={tech[2]}
              href={`/technology/${tech[0]}`}
              ctaLabel="Explore this technology"
            />
          ))}
        </div>
      </section>
    </>
  );
}
