import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { CountryInquiryForm } from "@/components/country-inquiry-form";
import { getMarket, getMarketServices, markets, slugifyService } from "@/lib/international";

type Props = { params: Promise<{ country: string }> };

export function generateStaticParams() {
  return markets.map((market) => ({ country: market.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { country } = await params;
  const market = getMarket(country);
  return market
    ? {
        title: `Services in ${market.name}`,
        description: `${market.introduction} View available commercial service categories and request a consultation.`,
        alternates: { canonical: `/en/locations/${market.slug}` },
      }
    : { title: "Location" };
}

export default async function CountryPage({ params }: Props) {
  const { country } = await params;
  const market = getMarket(country);
  if (!market) notFound();

  const categories = getMarketServices(market);
  const structuredData = [
    ...categories.map((category) => ({
      "@context": "https://schema.org",
      "@type": "Service",
      name: category.title,
      description: category.description,
      provider: { "@type": "Organization", name: "Solensa Enterprise" },
      areaServed: { "@type": market.kind === "region" ? "AdministrativeArea" : "Country", name: market.name },
    })),
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://solensaenterprise.com/en" },
        { "@type": "ListItem", position: 2, name: "Locations", item: "https://solensaenterprise.com/en/locations" },
        { "@type": "ListItem", position: 3, name: market.name, item: `https://solensaenterprise.com/en/locations/${market.slug}` },
      ],
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
      />
      <section className="relative min-h-[620px] bg-[#17171D] text-[#F5F2E9]">
        <Image
          fill
          priority
          src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=2200&q=85"
          alt="Modern architecture representing international business"
          sizes="100vw"
          className="object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(16,16,20,.94),rgba(16,16,20,.34))]" />
        <div className="container-main relative flex min-h-[620px] items-end pb-16 pt-36">
          <div className="max-w-5xl">
            <Link href="/en/locations" className="text-xs text-white/60 hover:text-white">All locations</Link>
            <p className="eyebrow mb-6 mt-12 text-[#C59DFF]">
              {market.kind === "region" ? "Regional market" : `Market · ${market.isoCode}`}
            </p>
            <h1 className="display text-6xl sm:text-8xl">{market.name}</h1>
            <p className="mt-8 max-w-3xl text-lg leading-8 text-white/72">{market.introduction}</p>
            <p className="mt-6 text-xs uppercase tracking-[.13em] text-[#DCC7FF]">
              {market.availabilityCategory === "full-commercial"
                ? "Full commercial service market"
                : "Standard international service market"}
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#F7F5EF] py-24">
        <div className="container-main">
          <div className="mb-12 max-w-3xl">
            <p className="eyebrow mb-5 text-[#6D42B8]">Available services</p>
            <h2 className="display text-5xl text-[#17171D] sm:text-6xl">
              Capabilities listed for {market.name}.
            </h2>
          </div>
          <div className="space-y-5">
            {categories.map((category, index) => (
              <article key={category.id} className="grid gap-8 border-t border-[#17171D]/20 py-8 lg:grid-cols-[.8fr_1.2fr]">
                <div>
                  <p className="text-xs tracking-[.15em] text-[#6D42B8]">{String(index + 1).padStart(2, "0")}</p>
                  <h3 className="mt-5 font-serif text-3xl text-[#17171D]">{category.title}</h3>
                  <p className="mt-4 max-w-md text-sm leading-7 text-[#252722]/65">{category.description}</p>
                  <p className="mt-6 text-xs font-semibold uppercase tracking-[.12em] text-[#6D42B8]">
                    Applications
                  </p>
                  <p className="mt-2 text-sm leading-6 text-[#252722]/65">{category.applications.join(" · ")}</p>
                </div>
                <ul className="grid content-start gap-x-8 sm:grid-cols-2">
                  {category.services.map((service) => (
                    <li key={service.id} className="border-b border-[#17171D]/10">
                      <Link
                        href={`/services/${category.slug}/${slugifyService(service.title)}?market=${market.slug}`}
                        className="group flex min-h-14 items-center justify-between gap-4 py-3 text-sm text-[#17171D] hover:text-[#6D42B8]"
                      >
                        {service.title}
                        <ArrowUpRight size={15} className="shrink-0 text-[#6D42B8] opacity-0 transition group-hover:opacity-100" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#17171D] py-24 text-[#F7F5EF]">
        <div className="container-main grid gap-16 lg:grid-cols-[.8fr_1.2fr]">
          <div>
            <p className="eyebrow mb-6 text-[#C59DFF]">Start a conversation</p>
            <h2 className="display text-5xl sm:text-6xl">Discuss a project in {market.name}.</h2>
            <p className="mt-7 max-w-xl leading-8 text-white/60">
              Choose a service listed for this market and share the context of your project. No local office or contact address is implied.
            </p>
          </div>
          <CountryInquiryForm market={market} categories={categories} />
        </div>
      </section>

      <section className="bg-[#EDE4FF] py-24">
        <div className="container-main grid gap-8 md:grid-cols-3">
          {[
            ["Are all services available in every market?", "No. This page lists only the services explicitly configured for this market."],
            ["Can I ask about a service not shown here?", "You can contact Solensa Enterprise with a general inquiry. Availability will be confirmed before any engagement."],
            ["Does this page indicate a local office?", "No. This page describes service availability and does not claim a local office or team."],
          ].map(([question, answer]) => (
            <details key={question} className="border-t border-[#17171D]/20 py-6">
              <summary className="cursor-pointer font-serif text-2xl text-[#17171D]">{question}</summary>
              <p className="mt-4 text-sm leading-7 text-[#252722]/70">{answer}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}
