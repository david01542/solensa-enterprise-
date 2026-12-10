import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = {
  title: "Research & Development",
  description: "Applied technology research, experimental engineering and product development.",
  alternates: { canonical: "/research" },
};

const cardTints = [
  "#FFF9F4",
  "#DCF0FA",
  "#FDECE2",
  "#E1F0EC",
  "#F6ECE1",
  "#FCE8DD",
  "#F9C6AB",
  "#E3F0FA",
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
        description="Applied research connects technical questions, experimentation and engineering to explore useful technology solutions."
        image="https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=2200&q=85"
        imageAlt="Technology research laboratory and experimental engineering"
      />
      <section className="bg-[#EAF4FB] py-24">
        <div className="container-main grid gap-12 lg:grid-cols-[.65fr_1.35fr]">
          <p className="eyebrow text-[#B94B2B]">Research Programs</p>
          <div className="grid gap-5 md:grid-cols-2">
            {areas.map((area, index) => (
              <div
                key={area}
                style={{ backgroundColor: cardTints[index % cardTints.length] }}
                className="editorial-card-shadow rounded-xl border border-[#162E3A]/8 p-8"
              >
                <span className="text-xs font-semibold text-[#B94B2B]">0{index + 1}</span>
                <h2 className="mt-10 font-serif text-3xl text-[#162E3A]">{area}</h2>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-[#162E3A] py-24 text-[#FBF7F3]">
        <div className="container-main grid gap-12 lg:grid-cols-2">
          <div>
            <p className="eyebrow mb-6 text-[#F4A588]">Research Philosophy</p>
            <h2 className="display text-5xl sm:text-6xl">
              Evidence, iteration and practical learning.
            </h2>
          </div>
          <p className="text-lg leading-9 text-[#FBF7F3]/74">
            Research at Solensa Enterprise explores technical possibilities and evaluates how
            emerging ideas can address real organizational needs. Disciplined experimentation helps
            turn promising questions into informed engineering decisions.
          </p>
        </div>
      </section>
    </>
  );
}
