import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { services } from "@/lib/catalog";
import { ServiceTemplate } from "@/components/service-template";
import { getAvailableServiceIds } from "@/lib/international";

type Props = { params: Promise<{ division: string; slug: string }> };

export function generateStaticParams() {
  return services.map((item) => ({
    division: (item as typeof item & { divisionSlug: string }).divisionSlug,
    slug: item.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { division, slug } = await params;
  const item = services.find((service) => service.divisionSlug === division && service.slug === slug);
  return item
    ? {
        title: `${item.title} | Solensa Enterprise`,
        description: item.description,
        keywords: [
          item.title,
          item.division,
          "enterprise technology",
          "custom implementation",
          "business process optimization",
        ],
        alternates: { canonical: `/services/${division}/${slug}` },
        robots: { index: true, follow: true },
      }
    : { title: "Service" };
}

export default async function ServicePage({ params }: Props) {
  const { division, slug } = await params;
  const item = services.find((service) => service.divisionSlug === division && service.slug === slug);
  if (!item) notFound();
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#10232D]" />}>
      <AvailableServicePage item={item} division={division} slug={slug} />
    </Suspense>
  );
}

async function AvailableServicePage({
  item,
  division,
  slug,
}: {
  item: (typeof services)[number];
  division: string;
  slug: string;
}) {
  const selectedMarket = null;
  const availableServiceIds = getAvailableServiceIds(selectedMarket);
  if (!availableServiceIds.includes(slug)) notFound();
  const related = services
    .filter(
      (service) =>
        service.divisionSlug === division &&
        service.slug !== slug &&
        availableServiceIds.includes(service.slug),
    )
    .slice(0, 3);
  return <ServiceTemplate item={item} related={related} />;
}
