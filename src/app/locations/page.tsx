import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { MarketLink } from "@/components/market-provider";
import { markets } from "@/lib/international";

export const metadata: Metadata = {
  title: "Markets",
  description: "Explore the countries and regions where Solensa Enterprise focuses its international work.",
};

export default function LocationsPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Markets"
        title="Connected across borders."
        description="Solensa Enterprise focuses on opportunities across these countries and regions, building relationships around technology, research and digital transformation."
        image="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=2200&q=85"
        imageAlt="Modern city architecture representing international markets"
      />
      <section className="bg-[#17171D] py-24 text-[#F5F2E9]">
        <div className="container-main">
          <div className="mb-12 max-w-3xl">
            <p className="eyebrow mb-4 text-[#C59DFF]">Countries &amp; regions</p>
            <h2 className="font-serif text-4xl sm:text-5xl">Where we focus</h2>
          </div>
          <div className="grid gap-px bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
            {markets.map((market, index) => (
              <MarketLink
                key={market.slug}
                market={market}
                className="block min-h-36 bg-[#17171D] p-8 transition hover:bg-[#5424BB]"
              >
                <span className="text-xs tracking-[.16em] text-[#C59DFF]">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-8 font-serif text-3xl">{market.name}</h3>
                <span className="mt-4 block text-xs text-white/55">
                  {market.availabilityCategory === "full-commercial"
                    ? "Full commercial services"
                    : "Standard international services"}
                </span>
              </MarketLink>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-[#EDE4FF] py-20">
        <div className="container-main flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="eyebrow mb-4 text-[#6D42B8]">Work with us</p>
            <h2 className="display max-w-3xl text-5xl text-[#17171D]">
              Have an opportunity in one of these markets?
            </h2>
          </div>
          <Link
            href="/contact"
            className="inline-flex shrink-0 items-center gap-8 border border-[#17171D]/35 px-7 py-5 text-sm text-[#17171D] transition hover:bg-[#17171D] hover:text-[#F7F5EF]"
          >
            Contact Solensa <ArrowUpRight size={17} />
          </Link>
        </div>
      </section>
    </>
  );
}
