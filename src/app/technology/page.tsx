import type { Metadata } from "next";
import Image from "next/image";
import { EditorialCapabilityCard } from "@/components/editorial-capability-card";
import { technologies } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Technology Library",
  description: "Explore Solensa Enterprise technology domains, applications and relevance.",
  alternates: { canonical: "/technology" },
};

export default function TechnologyLibraryPage() {
  return (
    <>
      <section className="relative min-h-[540px] overflow-hidden bg-[#10232D] text-[#FBF7F3]">
        <Image
          fill
          priority
          src="https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=2200&q=85"
          alt="Technology infrastructure"
          sizes="100vw"
          className="object-cover opacity-28"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_84%_22%,rgba(236,136,102,0.2),transparent_48%),linear-gradient(90deg,rgba(16,35,45,0.95),rgba(16,35,45,0.52))]"
        />
        <div className="container-main relative flex min-h-[540px] items-end pb-16 pt-36">
          <div>
            <p className="eyebrow mb-6 text-[#F4A588]">Technology Library</p>
            <h1 className="display max-w-5xl text-5xl sm:text-7xl lg:text-8xl">
              One ecosystem. Connected technical disciplines.
            </h1>
          </div>
        </div>
      </section>
      <section className="bg-[#EAF4FB] py-24">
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
