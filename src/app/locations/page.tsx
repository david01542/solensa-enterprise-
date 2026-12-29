import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { MarketLink } from "@/components/market-provider";
import { CAPABILITY_CARD_THEMES } from "@/lib/editorial-cards";
import { markets } from "@/lib/international";

export const metadata: Metadata = {
  title: "Markets",
  description: "Explore the countries and regions where Solensa Enterprise focuses its international work.",
  alternates: { canonical: "/locations" },
};

export default function LocationsPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Markets"
        title="Connected across borders."
        description="Solensa Enterprise focuses on opportunities across these countries and regions, building relationships around technology, research and digital transformation."        visualSrc="/images/solensa/showcase/silver-ribbon.webp"
        visualAlt="A continuous silver form representing connected markets"
      />
      <section className="bg-[var(--solensa-ice-silver)] py-24 text-[var(--solensa-obsidian)]">
        <div className="container-main">
          <div className="mb-12 max-w-3xl">
            <p className="eyebrow mb-4 text-[var(--solensa-gunmetal)]">Countries &amp; regions</p>
            <h2 className="font-serif text-4xl sm:text-5xl">Where we focus</h2>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {markets.map((market, index) => {
              const theme = CAPABILITY_CARD_THEMES[index % CAPABILITY_CARD_THEMES.length];
              return (
                <MarketLink
                  key={market.slug}
                  market={market}
                  style={{ backgroundColor: theme.frontBg, color: theme.frontInk }}
                  className="editorial-card-shadow group flex min-h-44 flex-col justify-between rounded-xl border border-[var(--solensa-obsidian)]/8 p-8 hover:-translate-y-1.5"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold tracking-[.16em]" style={{ color: theme.frontAccent }}>
                      {String(index + 1).padStart(2, "0")} · {market.isoCode}
                    </span>
                    <ArrowUpRight
                      size={16}
                      style={{ color: theme.frontAccent }}
                      className="transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </div>
                  <div className="mt-6">
                    <h3 className="font-serif text-3xl">{market.name}</h3>
                    <span className="mt-3 block text-xs" style={{ color: theme.frontMuted }}>
                      {market.availabilityCategory === "full-commercial"
                        ? "Full commercial services"
                        : "Standard international services"}
                    </span>
                  </div>
                </MarketLink>
              );
            })}
          </div>
        </div>
      </section>
      <section className="bg-[var(--solensa-ice-silver)] py-20">
        <div className="container-main flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="eyebrow mb-4 text-[var(--solensa-gunmetal)]">Work with us</p>
            <h2 className="display max-w-3xl text-5xl text-[var(--solensa-obsidian)]">
              Have an opportunity in one of these markets?
            </h2>
          </div>
          <Link
            href="/contact"
            className="inline-flex shrink-0 items-center gap-8 rounded-xl bg-[var(--solensa-obsidian)] px-7 py-5 text-sm font-semibold text-[var(--solensa-white)] transition hover:bg-[var(--solensa-gunmetal)]"
          >
            Contact Solensa <ArrowUpRight size={17} />
          </Link>
        </div>
      </section>
    </>
  );
}
