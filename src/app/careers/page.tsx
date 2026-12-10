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
        description="Join a team focused on software, artificial intelligence, digital transformation and applied research."
        image="https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=2200&q=85"
        imageAlt="Team collaborating in a professional technology workspace"
      />
      <section className="bg-[#FBF7F3] py-24">
        <div className="container-main grid gap-12 lg:grid-cols-[.7fr_1.3fr]">
          <p className="eyebrow text-[#B94B2B]">Working at Solensa Enterprise</p>
          <div>
            <h2 className="display max-w-3xl text-5xl text-[#162E3A]">
              A culture of curiosity, discipline and purposeful work.
            </h2>
            <p className="mt-8 max-w-2xl leading-8 text-[#162E3A]/72">
              We seek people who combine intellectual curiosity with engineering discipline and a
              willingness to develop across disciplines.
            </p>
          </div>
        </div>
      </section>
      <section className="bg-[#162E3A] py-24 text-[#FBF7F3]">
        <div className="container-main">
          <p className="eyebrow mb-10 text-[#F4A588]">Opportunity Areas</p>
          <div className="grid border-t border-[#FBF7F3]/15 md:grid-cols-2">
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
                className="flex items-center border-b border-[#FBF7F3]/15 py-7 md:odd:border-r md:odd:pr-8 md:even:pl-8"
              >
                <span className="mr-6 text-xs text-[#F4A588]">0{index + 1}</span>
                <h3 className="font-serif text-3xl">{role}</h3>
              </div>
            ))}
          </div>
          <p className="mt-8 text-sm text-[#FBF7F3]/60">
            Specific openings are not listed at this time. Applications may be submitted for
            general consideration.
          </p>
        </div>
      </section>
      <section className="bg-[#FDECE2] py-24">
        <div className="container-main grid gap-12 lg:grid-cols-[.65fr_1.35fr]">
          <div>
            <p className="eyebrow mb-6 text-[#B94B2B]">Application</p>
            <h2 className="display text-5xl text-[#162E3A]">Introduce yourself.</h2>
          </div>
          <div className="editorial-card-shadow rounded-xl border border-[#162E3A]/8 bg-[#FFF9F4] p-8 sm:p-10">
            <InquiryForm careers />
          </div>
        </div>
      </section>
    </>
  );
}
