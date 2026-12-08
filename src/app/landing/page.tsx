import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { markets, serviceCategories, standardCategoryIds } from "@/lib/international";

export const metadata: Metadata = {
  title: "Technology for What Comes Next",
  description: "Explore Solensa Enterprise technology services and international markets.",
  alternates: { canonical: "/en/landing" },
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
      <section className="bg-[#EDE4FF] py-20 lg:py-28">
        <div className="container-main grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
          <div className="max-w-4xl">
            <p className="eyebrow mb-5 text-[#6D42B8]">A connected approach</p>
            <h2 className="display text-5xl text-[#17171D] sm:text-7xl">
              From business needs to useful technology.
            </h2>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-[#252722]/70">
              Solensa Enterprise connects strategy, design and engineering. Service availability
              depends on the market you select.
            </p>
          </div>
          <Link
            href="/en/locations"
            className="inline-flex items-center gap-8 border border-[#17171D]/30 px-6 py-4 text-sm font-semibold text-[#17171D] transition hover:bg-[#17171D] hover:text-[#F7F5EF]"
          >
            Choose a location <ArrowRight size={17} />
          </Link>
        </div>
      </section>
      <section className="bg-[#17171D] py-24 text-[#F7F5EF]">
        <div className="container-main">
          <div className="mb-12 max-w-3xl">
            <p className="eyebrow mb-5 text-[#C59DFF]">Core capabilities</p>
            <h2 className="display text-5xl sm:text-6xl">Technology made practical.</h2>
            <p className="mt-6 leading-8 text-white/60">
              These five service categories are the standard international offering. Select a
              location to see the services configured for that market.
            </p>
          </div>
          <div className="grid gap-px bg-white/10 md:grid-cols-2 lg:grid-cols-3">
            {standardCategories.map((category, index) => (
              <article key={category.id} className="bg-[#17171D] p-8">
                <span className="text-xs tracking-[.15em] text-[#C59DFF]">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-12 font-serif text-3xl">{category.title}</h3>
                <p className="mt-5 text-sm leading-7 text-white/60">{category.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-[#F7F5EF] py-24">
        <div className="container-main">
          <div className="mb-10 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="eyebrow mb-5 text-[#6D42B8]">International markets</p>
              <h2 className="display text-5xl text-[#17171D]">Where we work.</h2>
            </div>
            <Link href="/en/locations" className="inline-flex items-center gap-3 text-sm font-semibold text-[#17171D]">
              View all locations <ArrowUpRight size={16} />
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-5">
            {markets.map((market) => (
              <Link
                key={market.slug}
                href={`/en/locations/${market.slug}`}
                className="border border-[#17171D]/15 p-5 text-sm text-[#17171D] transition hover:border-[#6D42B8] hover:text-[#6D42B8]"
              >
                {market.name}
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-[#101014] py-24 text-[#F7F5EF]">
        <div className="container-main flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <h2 className="display max-w-3xl text-5xl sm:text-6xl">Let&apos;s build what comes next.</h2>
          <Link
            href="/en/contact"
            className="inline-flex items-center gap-8 bg-[#C59DFF] px-7 py-5 text-sm font-semibold text-[#17171D]"
          >
            Start a conversation <ArrowUpRight size={17} />
          </Link>
        </div>
      </section>
    </>
  );
}
