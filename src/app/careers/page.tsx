import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { InquiryForm } from "@/components/inquiry-form";

export const metadata: Metadata = {
  title: "Careers",
  description: "Explore technology, engineering and research opportunities at Solensa Enterprise.",
  alternates: { canonical: "/careers" },
};

export default function CareersPage() {
  return (
    <>
      <PageHero
        eyebrow="Careers"
        title="Help build the next generation of technology."
        description="Join a team focused on software, artificial intelligence, digital transformation and applied research."        visualSrc="/images/solensa/showcase/silver-wire-mesh.webp"
        visualAlt="A silver wire form representing connected engineering disciplines"
      />
      <section className="bg-[var(--solensa-white)] py-24">
        <div className="container-main grid gap-12 lg:grid-cols-[.7fr_1.3fr]">
          <p className="eyebrow text-[var(--solensa-gunmetal)]">Working at Solensa Enterprise</p>
          <div>
            <h2 className="display max-w-3xl text-5xl text-[var(--solensa-obsidian)]">
              A culture of curiosity, discipline and purposeful work.
            </h2>
            <p className="mt-8 max-w-2xl leading-8 text-[var(--solensa-obsidian)]/72">
              We seek people who combine intellectual curiosity with engineering discipline and a
              willingness to develop across disciplines.
            </p>
          </div>
        </div>
      </section>
      <section className="bg-[var(--solensa-obsidian)] py-24 text-[var(--solensa-white)]">
        <div className="container-main">
          <p className="eyebrow mb-10 text-[var(--solensa-platinum)]">Opportunity Areas</p>
          <div className="grid border-t border-[var(--solensa-white)]/15 md:grid-cols-2">
            {[
              "Software development",
              "Artificial intelligence",
              "Digital transformation",
              "Applied research",
              "Data systems",
              "Technology consulting",
            ].map((role, index) => (
              <div
                key={role}
                className="flex items-center border-b border-[var(--solensa-white)]/15 py-7 md:odd:border-r md:odd:pr-8 md:even:pl-8"
              >
                <span className="mr-6 text-xs text-[var(--solensa-platinum)]">0{index + 1}</span>
                <h3 className="font-serif text-3xl">{role}</h3>
              </div>
            ))}
          </div>
          <p className="mt-8 text-sm text-[var(--solensa-white)]/60">
            Specific openings are not listed at this time. Applications may be submitted for
            general consideration.
          </p>
        </div>
      </section>
      <section className="bg-[var(--solensa-ice-silver)] py-24">
        <div className="container-main grid gap-12 lg:grid-cols-[.65fr_1.35fr]">
          <div>
            <p className="eyebrow mb-6 text-[var(--solensa-gunmetal)]">Application</p>
            <h2 className="display text-5xl text-[var(--solensa-obsidian)]">Introduce yourself.</h2>
          </div>
          <div className="editorial-card-shadow rounded-xl border border-[var(--solensa-obsidian)]/8 bg-[var(--solensa-ice-silver)] p-8 sm:p-10">
            <InquiryForm careers />
          </div>
        </div>
      </section>
    </>
  );
}
