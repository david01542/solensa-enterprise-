import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ArrowLeft } from "lucide-react";
import { EditorialCapabilityCard } from "@/components/editorial-capability-card";
import { services } from "@/lib/catalog";
import { divisions } from "@/lib/site";
import { getAvailableCategoryIds, getAvailableServiceIds } from "@/lib/international";

type Props = { params: Promise<{ division: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { division } = await params;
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
  return divisions.map(({ slug }) => ({ division: slug }));
}

export default async function DivisionServicesPage({ params }: Props) {
  const { division } = await params;
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#10232D]" />}>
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
      <section className="relative overflow-hidden bg-[#10232D] pb-20 pt-36 text-[#FBF7F3]">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_82%_24%,rgba(236,136,102,0.2),transparent_48%)]"
        />
        <div className="container-main relative flex min-h-[380px] items-end">
          <div className="max-w-4xl pb-4">
            <Link
              href={`/businesses/${division}`}
              className="mb-8 inline-flex items-center gap-2 text-xs font-semibold text-[#F4A588] transition hover:text-[#FBF7F3] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F4A588]"
            >
              <ArrowLeft size={14} aria-hidden="true" />
              {items[0].division}
            </Link>
            <p className="eyebrow mb-5 text-[#F4A588]">{items[0].division}</p>
            <h1 className="display text-5xl sm:text-7xl lg:text-8xl">Specialist Services</h1>
            <p className="mt-7 max-w-2xl leading-8 text-[#FBF7F3]/74">
              Explore capability areas within {items[0].division.toLowerCase()}.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#EAF4FB] py-20 lg:py-24">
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
