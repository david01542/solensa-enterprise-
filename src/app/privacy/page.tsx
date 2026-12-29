import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = {
  title: "Privacy Policy",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Privacy Policy"
        description="Information about how this website handles submitted information."        visualSrc="/images/solensa/showcase/silver-ribbon.webp"
        visualAlt="A continuous silver ribbon representing careful information flow"
      />
      <section className="bg-[var(--solensa-white)] py-24">
        <div className="container-main max-w-4xl">
          <h2 className="font-serif text-4xl text-[var(--solensa-obsidian)]">Website information</h2>
          <p className="mt-6 leading-8 text-[var(--solensa-obsidian)]/72">
            This policy should be reviewed and finalized with applicable legal requirements before
            production use. The site should collect only information voluntarily submitted through
            inquiry and application forms, and should retain it only for the purpose described when
            the form is provided.
          </p>
          <h2 className="mt-12 font-serif text-4xl text-[var(--solensa-obsidian)]">Contact</h2>
          <p className="mt-6 leading-8 text-[var(--solensa-obsidian)]/72">
            Privacy inquiries can be submitted through the Solensa Enterprise contact page.
          </p>
        </div>
      </section>
    </>
  );
}
