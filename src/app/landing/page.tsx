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
        description="We bring digital strategy, software, management systems and applied engineering together to help organizations move forward with clarity."        visualSrc="/images/solensa/hero-intelligence-network.webp"
        visualAlt="Silver intelligence network forming a connected technical system"
      />
      <section className="bg-[var(--solensa-ice-silver)] py-20 lg:py-28">
        <div className="container-main grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
          <div className="max-w-4xl">
            <p className="eyebrow mb-5 text-[var(--solensa-gunmetal)]">A connected approach</p>
            <h2 className="display text-5xl text-[var(--solensa-obsidian)] sm:text-7xl">
              From business needs to useful technology.
            </h2>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-[var(--solensa-obsidian)]/72">
              Solensa Enterprise connects strategy, design and engineering. Service availability
              depends on the market you select.
            </p>
          </div>
          <Link
            href="/locations"
            className="inline-flex items-center gap-8 rounded-xl border border-[var(--solensa-obsidian)]/30 px-6 py-4 text-sm font-semibold text-[var(--solensa-obsidian)] transition hover:bg-[var(--solensa-obsidian)] hover:text-[var(--solensa-white)]"
          >
            Choose a location <ArrowRight size={17} />
          </Link>
        </div>
      </section>
      <section className="bg-[var(--solensa-ice-silver)] py-24 text-[var(--solensa-obsidian)]">
        <div className="container-main">
          <div className="mb-12 max-w-3xl">
            <p className="eyebrow mb-5 text-[var(--solensa-gunmetal)]">Core capabilities</p>
            <h2 className="display text-5xl sm:text-6xl">Technology made practical.</h2>
            <p className="mt-6 leading-8 text-[var(--solensa-obsidian)]/72">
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
      <section className="bg-[var(--solensa-white)] py-24">
        <div className="container-main">
          <div className="mb-10 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="eyebrow mb-5 text-[var(--solensa-gunmetal)]">International markets</p>
              <h2 className="display text-5xl text-[var(--solensa-obsidian)]">Where we work.</h2>
            </div>
            <Link
              href="/locations"
              className="inline-flex items-center gap-3 text-sm font-semibold text-[var(--solensa-obsidian)] hover:text-[var(--solensa-gunmetal)]"
            >
              View all locations <ArrowUpRight size={16} />
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-5">
            {markets.map((market) => (
              <Link
                key={market.slug}
                href={`/locations/${market.slug}`}
                className="rounded-xl border border-[var(--solensa-obsidian)]/15 bg-[var(--solensa-ice-silver)] p-5 text-sm text-[var(--solensa-obsidian)] transition hover:border-[var(--solensa-gunmetal)] hover:text-[var(--solensa-gunmetal)]"
              >
                {market.name}
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-[var(--solensa-obsidian)] py-24 text-[var(--solensa-white)]">
        <div className="container-main flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <h2 className="display max-w-3xl text-5xl sm:text-6xl">Let&apos;s build what comes next.</h2>
          <Link
            href="/contact"
            className="inline-flex items-center gap-8 rounded-xl bg-[var(--solensa-platinum)] px-7 py-5 text-sm font-semibold text-[var(--solensa-obsidian)] transition hover:bg-[var(--solensa-white)]"
          >
            Let&apos;s talk <ArrowUpRight size={17} />
          </Link>
        </div>
      </section>
    </>
  );
}
