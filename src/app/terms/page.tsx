import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = {
  title: "Terms of Service",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Terms of Service"
        description="Terms governing use of the Solensa Enterprise website."        visualSrc="/images/solensa/showcase/silver-systems.webp"
        visualAlt="A precise silver structure against a dark background"
      />
      <section className="bg-[var(--solensa-white)] py-24">
        <div className="container-main max-w-4xl">
          <p className="leading-8 text-[var(--solensa-obsidian)]/72">
            These terms are a general placeholder and should be reviewed and finalized with
            applicable legal requirements before production use. Website content is provided for
            general corporate and informational purposes and should not be relied upon as
            commercial, technical or legal advice.
          </p>
        </div>
      </section>
    </>
  );
}
