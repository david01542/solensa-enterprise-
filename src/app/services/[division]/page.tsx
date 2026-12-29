import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { EditorialCapabilityCard } from "@/components/editorial-capability-card";
import { services } from "@/lib/catalog";
import { divisions } from "@/lib/site";
import { getAvailableCategoryIds, getAvailableServiceIds } from "@/lib/international";
import { legacyCategoryDestinations, primaryServiceBySlug, primaryServices } from "@/lib/service-architecture";
import { ServiceCategoryPage } from "@/components/services/service-category-page";
import { Container, Eyebrow, PrimaryButton } from "@/components/site-ui";
import { DigitalTransformationCategoryPage } from "@/components/services/digital-transformation-page";
import { ManagementSystemsCategoryPage } from "@/components/services/management-systems-page";
import { SoftwareDevelopmentCategoryPage } from "@/components/services/software-development-page";
import { WebsiteDevelopmentCategoryPage } from "@/components/services/website-development-page";
import { MobileApplicationCategoryPage } from "@/components/services/mobile-application-development-page";

type Props = { params: Promise<{ division: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { division } = await params;
  if (division === "digital-transformation") return {
    title: "Digital Transformation & Marketing Services",
    description: "Explore seven Digital Transformation & Marketing services from Solensa Enterprise, with service scope and delivery responsibilities defined for each engagement.",
    alternates: { canonical: "/services/digital-transformation" },
    keywords: ["digital transformation services", "digital marketing", "SEO services", "Solensa Enterprise"],
    openGraph: { title: "Digital Transformation & Marketing | Solensa Enterprise", description: "Explore Solensa Enterprise's Digital Transformation & Marketing service catalogue." },
  };
  if (division === "management-systems") return {
    title: "Management Systems & Enterprise Solutions",
    description: "Explore 22 management-system service areas across enterprise administration, operations, information and sector contexts. Confirm technical scope and availability per project.",
    alternates: { canonical: "/services/management-systems" },
    keywords: ["management systems", "enterprise systems", "operational platforms", "Solensa Enterprise"],
    openGraph: {
      title: "Management Systems & Enterprise Solutions | Solensa Enterprise",
      description: "Explore Solensa's existing enterprise and management-system service catalogue.",
      type: "website",
    },
  };
  if (division === "software-development") return {
    title: "Software Development Services",
    description: "Explore 21 Software Development services across product engineering, architecture, integration, modernization, testing and lifecycle work. Confirm the technical scope and responsibilities per engagement.",
    alternates: { canonical: "/services/software-development" },
    keywords: ["software development services", "software engineering", "application development", "Solensa Enterprise"],
    openGraph: {
      title: "Software Development Services | Solensa Enterprise",
      description: "Explore Solensa Enterprise's software-development service catalogue and define the engineering question for your project.",
      type: "website",
    },
  };
  if (division === "website-development") return {
    title: "Website Development Services",
    description: "Explore 19 Website Development services across organization websites, commerce, applications, content platforms and website lifecycle needs. Confirm technical scope and responsibilities per project.",
    alternates: { canonical: "/services/website-development" },
    keywords: ["website development", "corporate website", "web application", "website engineering", "Solensa Enterprise"],
    openGraph: {
      title: "Website Development Services | Solensa Enterprise",
      description: "Explore Solensa Enterprise's existing website-development catalogue and define the visitor, content or application need.",
      type: "website",
    },
  };
  if (division === "mobile-application-development") return {
    title: "Mobile Application Development Services",
    description: "Explore 15 mobile application service areas for platform, product, integration and lifecycle needs. Confirm technical scope and responsibilities per project.",
    alternates: { canonical: "/services/mobile-application-development" },
    keywords: ["mobile application development", "Android app development", "iOS app development", "enterprise mobile applications", "Solensa Enterprise"],
    openGraph: {
      title: "Mobile Application Development | Solensa Enterprise",
      description: "Explore Solensa Enterprise's mobile application catalogue and define the product, platform or engineering question.",
      type: "website",
    },
  };
  const primary = primaryServiceBySlug[division];
  if (primary) return { title: `${primary.title} | Solensa Enterprise`, description: primary.intro, alternates: { canonical: `/services/${primary.slug}` }, keywords: [primary.title, "software engineering", "enterprise technology", "Solensa Enterprise"] };
  const mappedPrimary = primaryServiceBySlug[legacyCategoryDestinations[division]];
  if (mappedPrimary) return { title: `${mappedPrimary.title} | Solensa Enterprise`, description: mappedPrimary.intro, alternates: { canonical: `/services/${mappedPrimary.slug}` } };
  if (division === "research-development") return { title: "Research & Development | Solensa Enterprise", description: "Solensa's research and development capability.", alternates: { canonical: "/research" } };
  const first = services.find(
    (item) => (item as typeof item & { divisionSlug: string }).divisionSlug === division,
  );
  return first
    ? {
        title: `${first.division} Services & Solutions`,
        description: `Explore ${first.division} services from Solensa Enterprise, including custom implementation, systems integration, engineering support and business process optimization.`,
        keywords: [
          first.division,
          "enterprise services",
          "technology solutions",
          "custom implementation",
          "systems integration",
        ],
        alternates: { canonical: `/services/${division}` },
      }
    : { title: "Technology Services" };
}

export function generateStaticParams() {
  return [...divisions.map(({ slug }) => ({ division: slug })), ...primaryServices.map(({ slug }) => ({ division: slug }))];
}

export default async function DivisionServicesPage({ params }: Props) {
  const { division } = await params;
  if (division === "digital-transformation") {
    const items = services.filter((item) => item.divisionSlug === division);
    if (!items.length) notFound();
    return <DigitalTransformationCategoryPage items={items} />;
  }
  if (division === "management-systems") {
    const items = services.filter((item) => item.divisionSlug === division);
    if (!items.length) notFound();
    return <ManagementSystemsCategoryPage items={items} />;
  }
  if (division === "software-development") {
    const items = services.filter((item) => item.divisionSlug === division);
    if (!items.length) notFound();
    return <SoftwareDevelopmentCategoryPage items={items} />;
  }
  if (division === "website-development") {
    const items = services.filter((item) => item.divisionSlug === division);
    if (!items.length) notFound();
    return <WebsiteDevelopmentCategoryPage items={items} />;
  }
  if (division === "mobile-application-development") {
    const items = services.filter((item) => item.divisionSlug === division);
    if (!items.length) notFound();
    return <MobileApplicationCategoryPage items={items} />;
  }
  const primary = primaryServiceBySlug[division];
  if (primary) return <ServiceCategoryPage category={primary} />;
  const mappedPrimary = primaryServiceBySlug[legacyCategoryDestinations[division]];
  if (mappedPrimary) return <ServiceCategoryPage category={mappedPrimary} />;
  if (division === "research-development") return <section className="service-page-hero"><Container className="service-page-hero-inner"><Eyebrow>Research &amp; Development / legacy service route</Eyebrow><h1>Research has its own place in the group.</h1><p>R&amp;D remains a separate corporate capability rather than a commercial service category.</p><PrimaryButton href="/research">Explore Research &amp; Development <ArrowRight size={16}/></PrimaryButton></Container></section>;
  return (
    <Suspense fallback={<div className="min-h-screen bg-[var(--solensa-obsidian)]" />}>
      <AvailableDivisionServices division={division} />
    </Suspense>
  );
}

async function AvailableDivisionServices({ division }: { division: string }) {
  const selectedMarket = null;
  const availableCategories = getAvailableCategoryIds(selectedMarket);
  const availableServices = getAvailableServiceIds(selectedMarket);
  const group = divisions.find((item) => item.slug === division);
  const items = services.filter(
    (item) => item.divisionSlug === division && availableServices.includes(item.slug),
  );
  if (!group || !availableCategories.includes(division) || !items.length) return notFound();

  return (
    <>
      <section className="relative overflow-hidden bg-[var(--solensa-obsidian)] pb-20 pt-36 text-[var(--solensa-white)]">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_82%_24%,rgba(190,197,202,0.2),transparent_48%)]"
        />
        <div className="container-main relative flex min-h-[380px] items-end">
          <div className="max-w-4xl pb-4">
            <Link
              href={`/businesses/${division}`}
              className="mb-8 inline-flex items-center gap-2 text-xs font-semibold text-[var(--solensa-platinum)] transition hover:text-[var(--solensa-white)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--solensa-platinum)]"
            >
              <ArrowLeft size={14} aria-hidden="true" />
              {items[0].division}
            </Link>
            <p className="eyebrow mb-5 text-[var(--solensa-platinum)]">{items[0].division}</p>
            <h1 className="display text-5xl sm:text-7xl lg:text-8xl">Specialist Services</h1>
            <p className="mt-7 max-w-2xl leading-8 text-[var(--solensa-white)]/74">
              Explore capability areas within {items[0].division.toLowerCase()}.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[var(--solensa-ice-silver)] py-20 lg:py-24">
        <div className="container-main grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {items.map((item, index) => (
            <EditorialCapabilityCard
              key={item.slug}
              variant="editorial"
              index={index}
              categoryLabel="Capability"
              title={item.title}
              description={item.description}
              href={`/services/${division}/${item.slug}`}
              ctaLabel="Explore this capability"
            />
          ))}
        </div>
      </section>
    </>
  );
}
