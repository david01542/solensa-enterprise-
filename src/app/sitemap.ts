import type { MetadataRoute } from "next";
import { divisions, articles } from "@/lib/site";
import { services, technologies } from "@/lib/catalog";
import { getAvailableServiceIds, markets } from "@/lib/international";

export const revalidate = false;

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://solensaenterprise.com";
  const routes = [
    "",
    "/about",
    "/businesses",
    "/technology",
    "/research",
    "/leadership",
    "/insights",
    "/blog",
    "/locations",
    "/careers",
    "/contact",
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
  const standardServiceIds = getAvailableServiceIds(null);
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
    ...divisions
      .filter((division) => division.slug !== "ai-drone-robotics")
      .map((d) => ({
        url: `${base}/businesses/${d.slug}`,
        lastModified: new Date(),
        changeFrequency: "monthly" as const,
        priority: 0.8,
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
      .filter((service) => standardServiceIds.includes(service.slug))
      .map((service) => ({
        url: `${base}/services/${service.divisionSlug}/${service.slug}`,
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
