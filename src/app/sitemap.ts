import type { MetadataRoute } from "next";
import { divisions, articles } from "@/lib/site";
import { canonicalServicePath, services, technologies } from "@/lib/catalog";
import { markets } from "@/lib/international";
import { primaryServices } from "@/lib/service-architecture";
import { industryContexts } from "@/lib/industry-content";
import { projectScenarios } from "@/lib/project-scenarios";

export const revalidate = false;

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://solensaenterprise.com";
  const routes = [
    "",
    "/about",
    "/businesses",
    "/services",
    "/services/digital-transformation",
    "/services/management-systems",
    "/services/software-development",
    "/services/website-development",
    "/services/mobile-application-development",
    "/technology",
    "/research",
    "/leadership",
    "/insights",
    "/blog",
    "/locations",
    "/careers",
    "/contact",
    "/industries",
    "/projects",
    "/case-studies",
    "/partnerships",
    "/our-vision",
    "/mission-values",
    "/corporate-strategy",
    "/our-approach",
    "/faq",
    "/legal/privacy-policy",
    "/legal/terms-of-use",
    "/legal/cookie-policy",
    "/privacy",
    "/terms",
  ];
  return [
    ...routes.map((route) => ({
      url: `${base}${route}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: route ? 0.7 : 1,
    })),
    ...markets.map((market) => ({
      url: `${base}/locations/${market.slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...primaryServices.map((service) => ({
      url: `${base}/services/${service.slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.85,
    })),
    ...divisions.map((d) => ({
        url: `${base}/businesses/${d.slug}`,
        lastModified: new Date(),
        changeFrequency: "monthly" as const,
        priority: 0.8,
      })),
    ...industryContexts.map((industry) => ({
      url: `${base}/industries/${industry.slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...projectScenarios.map((scenario) => ({
      url: `${base}/projects/${scenario.slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    ...articles.map((a) => ({
      url: `${base}/insights/${a.slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    ...articles.map((a) => ({
      url: `${base}/blog/${a.slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...services
      .filter((service) => canonicalServicePath(service) === `/services/${service.divisionSlug}/${service.slug}`)
      .map((service) => ({
        url: `${base}${canonicalServicePath(service)}`,
        lastModified: new Date(),
        changeFrequency: "monthly" as const,
        priority: 0.7,
      })),
    ...technologies.map((t) => ({
      url: `${base}/technology/${t[0]}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
