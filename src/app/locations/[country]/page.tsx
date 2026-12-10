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
        alternates: { canonical: `/locations/${market.slug}` },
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
      areaServed: {
        "@type": market.kind === "region" ? "AdministrativeArea" : "Country",
        name: market.name,
      },
    })),
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://solensaenterprise.com" },
        { "@type": "ListItem", position: 2, name: "Locations", item: "https://solensaenterprise.com/locations" },
        {
          "@type": "ListItem",
          position: 3,
          name: market.name,
          item: `https://solensaenterprise.com/locations/${market.slug}`,
        },
      ],
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
      />
      <section className="relative min-h-[560px] overflow-hidden bg-[#10232D] text-[#FBF7F3]">
        <Image
          fill
          priority
          src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=2200&q=85"
          alt="Modern architecture representing international business"
          sizes="100vw"
          className="object-cover opacity-28"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_84%_22%,rgba(236,136,102,0.2),transparent_48%),linear-gradient(90deg,rgba(16,35,45,0.95),rgba(16,35,45,0.45))]"
        />
        <div className="container-main relative flex min-h-[560px] items-end pb-16 pt-36">
          <div className="max-w-5xl">
            <Link href="/locations" className="text-xs text-[#FBF7F3]/70 hover:text-[#F4A588]">
              All locations
            </Link>
            <p className="eyebrow mb-6 mt-10 text-[#F4A588]">
              {market.kind === "region" ? "Regional market" : `Market · ${market.isoCode}`}
            </p>
            <h1 className="display text-5xl sm:text-7xl lg:text-8xl">{market.name}</h1>
            <p className="mt-8 max-w-3xl text-lg leading-8 text-[#FBF7F3]/76">{market.introduction}</p>
            <p className="mt-6 text-xs uppercase tracking-[.13em] text-[#F9C6AB]">
              {market.availabilityCategory === "full-commercial"
                ? "Full commercial service market"
                : "Standard international service market"}
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#FBF7F3] py-24">
        <div className="container-main">
          <div className="mb-12 max-w-3xl">
            <p className="eyebrow mb-5 text-[#B94B2B]">Available services</p>
            <h2 className="display text-5xl text-[#162E3A] sm:text-6xl">
              Capabilities listed for {market.name}.
            </h2>
          </div>
          <div className="space-y-6">
            {categories.map((category, index) => (
              <article
                key={category.id}
                className="editorial-card-shadow grid gap-8 rounded-xl border border-[#162E3A]/8 bg-[#FFF9F4] p-8 lg:grid-cols-[.8fr_1.2fr]"
              >
                <div>
                  <p className="text-xs font-semibold tracking-[.15em] text-[#B94B2B]">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <h3 className="mt-5 font-serif text-3xl text-[#162E3A]">{category.title}</h3>
                  <p className="mt-4 max-w-md text-sm leading-7 text-[#162E3A]/72">
                    {category.description}
                  </p>
                  <p className="mt-6 text-xs font-semibold uppercase tracking-[.12em] text-[#B94B2B]">
                    Applications
                  </p>
                  <p className="mt-2 text-sm leading-6 text-[#162E3A]/72">
                    {category.applications.join(" · ")}
                  </p>
                </div>
                <ul className="grid content-start gap-x-8 sm:grid-cols-2">
                  {category.services.map((service) => (
                    <li key={service.id} className="border-b border-[#162E3A]/12">
                      <Link
                        href={`/services/${category.slug}/${slugifyService(service.title)}?market=${market.slug}`}
                        className="group flex min-h-14 items-center justify-between gap-4 py-3 text-sm text-[#162E3A] transition hover:text-[#B94B2B]"
                      >
                        {service.title}
                        <ArrowUpRight
                          size={15}
                          className="shrink-0 text-[#B94B2B] opacity-0 transition group-hover:opacity-100"
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#162E3A] py-24 text-[#FBF7F3]">
        <div className="container-main grid gap-16 lg:grid-cols-[.8fr_1.2fr]">
          <div>
            <p className="eyebrow mb-6 text-[#F4A588]">Start a conversation</p>
            <h2 className="display text-5xl sm:text-6xl">Discuss a project in {market.name}.</h2>
            <p className="mt-7 max-w-xl leading-8 text-[#FBF7F3]/72">
              Choose a service listed for this market and share the context of your project. No
              local office or contact address is implied.
            </p>
          </div>
          <CountryInquiryForm market={market} categories={categories} />
        </div>
      </section>

      <section className="bg-[#FDECE2] py-24">
        <div className="container-main grid gap-8 md:grid-cols-3">
          {[
            [
              "Are all services available in every market?",
              "No. This page lists only the services explicitly configured for this market.",
            ],
            [
              "Can I ask about a service not shown here?",
              "You can contact Solensa Enterprise with a general inquiry. Availability will be confirmed before any engagement.",
            ],
            [
              "Does this page indicate a local office?",
              "No. This page describes service availability and does not claim a local office or team.",
            ],
          ].map(([question, answer]) => (
            <details key={question} className="border-t border-[#162E3A]/20 py-6">
              <summary className="cursor-pointer font-serif text-2xl text-[#162E3A]">
                {question}
              </summary>
              <p className="mt-4 text-sm leading-7 text-[#162E3A]/72">{answer}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}
