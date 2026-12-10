import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { InquiryForm } from "@/components/inquiry-form";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Solensa Enterprise for business, technology, research and career inquiries.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Start a meaningful conversation."
        description="For enterprise partnerships, technology development, research collaboration and general inquiries."
        image="https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=2200&q=85"
        imageAlt="Meeting space for business and technology discussions"
      />
      <section className="bg-[#FBF7F3] py-24">
        <div className="container-main grid gap-16 lg:grid-cols-[.7fr_1.3fr]">
          <div>
            <p className="eyebrow mb-8 text-[#B94B2B]">How Can We Help?</p>
            <div className="space-y-5 text-sm leading-7 text-[#162E3A]/72">
              <p>General inquiries</p>
              <p>Enterprise partnerships</p>
              <p>Technology development inquiries</p>
              <p>Research collaborations</p>
              <p>Business proposals</p>
              <p>Careers inquiries</p>
            </div>
          </div>
          <div className="editorial-card-shadow rounded-xl border border-[#162E3A]/8 bg-[#FFF9F4] p-8 sm:p-10">
            <InquiryForm />
          </div>
        </div>
      </section>
    </>
  );
}
