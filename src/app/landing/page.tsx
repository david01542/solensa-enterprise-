import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { EditorialCapabilityCard } from "@/components/editorial-capability-card";
import { markets, serviceCategories, standardCategoryIds } from "@/lib/international";

export const metadata: Metadata = {
  title: "Technology for What Comes Next",
  description: "Explore Solensa Enterprise technology services and international markets.",
  alternates: { canonical: "/landing" },
};

const standardCategories = serviceCategories.filter((category) =>
  standardCategoryIds.includes(category.id as (typeof standardCategoryIds)[number]),
);

export default function LandingPage() {
  return (
    <>
      <PageHero
        eyebrow="Solensa Enterprise · International Technology Group"
        title="Engineering intelligence. Building what comes next."
        description="We bring digital strategy, software, management systems and applied engineering together to help organizations move forward with clarity."
        image="https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=2200&q=85"
        imageAlt="Technology infrastructure and connected systems"
      />
      <section className="bg-[#FDECE2] py-20 lg:py-28">
        <div className="container-main grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
          <div className="max-w-4xl">
            <p className="eyebrow mb-5 text-[#B94B2B]">A connected approach</p>
            <h2 className="display text-5xl text-[#162E3A] sm:text-7xl">
              From business needs to useful technology.
            </h2>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-[#162E3A]/72">
              Solensa Enterprise connects strategy, design and engineering. Service availability
              depends on the market you select.
            </p>
          </div>
          <Link
            href="/locations"
            className="inline-flex items-center gap-8 rounded-xl border border-[#162E3A]/30 px-6 py-4 text-sm font-semibold text-[#162E3A] transition hover:bg-[#162E3A] hover:text-[#FBF7F3]"
          >
            Choose a location <ArrowRight size={17} />
          </Link>
        </div>
      </section>
      <section className="bg-[#EAF4FB] py-24 text-[#162E3A]">
        <div className="container-main">
          <div className="mb-12 max-w-3xl">
            <p className="eyebrow mb-5 text-[#B94B2B]">Core capabilities</p>
            <h2 className="display text-5xl sm:text-6xl">Technology made practical.</h2>
            <p className="mt-6 leading-8 text-[#162E3A]/72">
              These five service categories are the standard international offering. Select a
              location to see the services configured for that market.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {standardCategories.map((category, index) => (
              <EditorialCapabilityCard
                key={category.id}
                variant="editorial"
                index={index}
                categoryLabel="Capability"
                title={category.title}
                description={category.description}
                href={`/businesses/${category.slug}`}
                ctaLabel="Explore this capability"
              />
            ))}
          </div>
        </div>
      </section>
      <section className="bg-[#FBF7F3] py-24">
        <div className="container-main">
          <div className="mb-10 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="eyebrow mb-5 text-[#B94B2B]">International markets</p>
              <h2 className="display text-5xl text-[#162E3A]">Where we work.</h2>
            </div>
            <Link
              href="/locations"
              className="inline-flex items-center gap-3 text-sm font-semibold text-[#162E3A] hover:text-[#B94B2B]"
            >
              View all locations <ArrowUpRight size={16} />
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-5">
            {markets.map((market) => (
              <Link
                key={market.slug}
                href={`/locations/${market.slug}`}
                className="rounded-xl border border-[#162E3A]/15 bg-[#FFF9F4] p-5 text-sm text-[#162E3A] transition hover:border-[#B94B2B] hover:text-[#B94B2B]"
              >
                {market.name}
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-[#10232D] py-24 text-[#FBF7F3]">
        <div className="container-main flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <h2 className="display max-w-3xl text-5xl sm:text-6xl">Let&apos;s build what comes next.</h2>
          <Link
            href="/contact"
            className="inline-flex items-center gap-8 rounded-xl bg-[#EC8866] px-7 py-5 text-sm font-semibold text-[#10232D] transition hover:bg-[#FBF7F3]"
          >
            Start a conversation <ArrowUpRight size={17} />
          </Link>
        </div>
      </section>
    </>
  );
}
