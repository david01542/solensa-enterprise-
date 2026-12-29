import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { canonicalServicePath, services } from "@/lib/catalog";
import { ServiceTemplate } from "@/components/service-template";
import { DigitalTransformationServicePage } from "@/components/services/digital-transformation-page";
import { digitalTransformationServiceBySlug } from "@/lib/digital-transformation-content";
import { managementSystemsServiceBySlug } from "@/lib/management-systems-content";
import { ManagementSystemsServicePage } from "@/components/services/management-systems-page";
import { softwareDevelopmentServiceBySlug } from "@/lib/software-development-content";
import { SoftwareDevelopmentServicePage } from "@/components/services/software-development-page";
import { websiteDevelopmentServiceBySlug } from "@/lib/website-development-content";
import { WebsiteDevelopmentServicePage } from "@/components/services/website-development-page";
import { mobileApplicationServiceBySlug } from "@/lib/mobile-application-development-content";
import { MobileApplicationServicePage } from "@/components/services/mobile-application-development-page";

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
  const categoryContent = division === "digital-transformation" ? digitalTransformationServiceBySlug[slug] : undefined;
  const managementContent = division === "management-systems" ? managementSystemsServiceBySlug[slug] : undefined;
  const softwareContent = division === "software-development" ? softwareDevelopmentServiceBySlug[slug] : undefined;
  const websiteContent = division === "website-development" ? websiteDevelopmentServiceBySlug[slug] : undefined;
  const mobileContent = division === "mobile-application-development" ? mobileApplicationServiceBySlug[slug] : undefined;
  if (item && categoryContent) return {
    title: categoryContent.seoTitle.replace(/ \| Solensa Enterprise$/, ""),
    description: categoryContent.metaDescription,
    keywords: [item.title, "Digital Transformation & Marketing", "Solensa Enterprise"],
    alternates: { canonical: canonicalServicePath(item) },
    robots: { index: true, follow: true },
    openGraph: { title: categoryContent.seoTitle, description: categoryContent.metaDescription, type: "website" },
  };
  if (item && managementContent) {
    const pageTitle = `${item.title} | Solensa Enterprise`;
    return {
      title: item.title,
      description: managementContent.positioning,
      keywords: [item.title, "Management Systems & Enterprise Solutions", "Solensa Enterprise"],
      alternates: { canonical: canonicalServicePath(item) },
      robots: { index: true, follow: true },
      openGraph: { title: pageTitle, description: managementContent.positioning, type: "website" },
    };
  }
  if (item && softwareContent) {
    const pageTitle = `${item.title} | Solensa Enterprise`;
    return {
      title: item.title,
      description: softwareContent.seoDescription,
      keywords: [item.title, "Software Development", "Solensa Enterprise"],
      alternates: { canonical: canonicalServicePath(item) },
      robots: { index: true, follow: true },
      openGraph: { title: pageTitle, description: softwareContent.seoDescription, type: "website" },
    };
  }
  if (item && websiteContent) {
    const pageTitle = item.title + " | Solensa Enterprise";
    return {
      title: item.title,
      description: websiteContent.seoDescription,
      keywords: [item.title, "Website Development", "Solensa Enterprise"],
      alternates: { canonical: canonicalServicePath(item) },
      robots: { index: true, follow: true },
      openGraph: { title: pageTitle, description: websiteContent.seoDescription, type: "website" },
    };
  }
  if (item && mobileContent) {
    const pageTitle = `${item.title} | Solensa Enterprise`;
    return {
      title: item.title,
      description: mobileContent.seoDescription,
      keywords: [item.title, "Mobile Application Development", "Solensa Enterprise"],
      alternates: { canonical: canonicalServicePath(item) },
      robots: { index: true, follow: true },
      openGraph: { title: pageTitle, description: mobileContent.seoDescription, type: "website" },
    };
  }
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
        alternates: { canonical: canonicalServicePath(item) },
        robots: { index: true, follow: true },
      }
    : { title: "Service" };
}

export default async function ServicePage({ params }: Props) {
  const { division, slug } = await params;
  const item = services.find((service) => service.divisionSlug === division && service.slug === slug);
  if (!item) notFound();
  if (division === "management-systems" && managementSystemsServiceBySlug[slug]) return <ManagementSystemsServicePage item={item} />;
  if (division === "software-development" && softwareDevelopmentServiceBySlug[slug]) return <SoftwareDevelopmentServicePage item={item} />;
  if (division === "website-development" && websiteDevelopmentServiceBySlug[slug]) return <WebsiteDevelopmentServicePage item={item} />;
  if (division === "mobile-application-development" && mobileApplicationServiceBySlug[slug]) return <MobileApplicationServicePage item={item} />;
  if (division === "digital-transformation" && digitalTransformationServiceBySlug[slug]) return <DigitalTransformationServicePage item={item} />;
  const related = services
    .filter(
      (service) =>
        service.divisionSlug === division &&
        service.slug !== slug,
    )
    .slice(0, 3);
  return <ServiceTemplate item={item} related={related} />;
}
