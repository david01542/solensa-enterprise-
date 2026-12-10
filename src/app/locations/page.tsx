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
        description="Solensa Enterprise focuses on opportunities across these countries and regions, building relationships around technology, research and digital transformation."
        image="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=2200&q=85"
        imageAlt="Modern city architecture representing international markets"
      />
      <section className="bg-[#EAF4FB] py-24 text-[#162E3A]">
        <div className="container-main">
          <div className="mb-12 max-w-3xl">
            <p className="eyebrow mb-4 text-[#B94B2B]">Countries &amp; regions</p>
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
                  className="editorial-card-shadow group flex min-h-44 flex-col justify-between rounded-xl border border-[#162E3A]/8 p-8 hover:-translate-y-1.5"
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
      <section className="bg-[#FDECE2] py-20">
        <div className="container-main flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="eyebrow mb-4 text-[#B94B2B]">Work with us</p>
            <h2 className="display max-w-3xl text-5xl text-[#162E3A]">
              Have an opportunity in one of these markets?
            </h2>
          </div>
          <Link
            href="/contact"
            className="inline-flex shrink-0 items-center gap-8 rounded-xl bg-[#162E3A] px-7 py-5 text-sm font-semibold text-[#FBF7F3] transition hover:bg-[#B94B2B]"
          >
            Contact Solensa <ArrowUpRight size={17} />
          </Link>
        </div>
      </section>
    </>
  );
}
