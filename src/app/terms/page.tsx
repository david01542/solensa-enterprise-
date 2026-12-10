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
        description="Terms governing use of the Solensa Enterprise website."
        image="https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=2200&q=85"
        imageAlt="Business documents prepared for terms review"
      />
      <section className="bg-[#FBF7F3] py-24">
        <div className="container-main max-w-4xl">
          <p className="leading-8 text-[#162E3A]/72">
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
