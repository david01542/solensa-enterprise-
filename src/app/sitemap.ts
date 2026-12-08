import type { MetadataRoute } from "next";
import { divisions, articles } from "@/lib/site";
import { services, technologies } from "@/lib/catalog";
import { getAvailableServiceIds, markets } from "@/lib/international";

export const revalidate = false;

export default function sitemap(): MetadataRoute.Sitemap {
  const base="https://solensaenterprise.com";
  const locale="en";
  const routes=["","/about","/businesses","/technology","/research","/leadership","/insights","/blog","/locations","/careers","/contact","/partnerships","/our-vision","/mission-values","/corporate-strategy","/our-approach","/faq","/legal/privacy-policy","/legal/terms-of-use","/legal/cookie-policy","/privacy","/terms"];
  const standardServiceIds=getAvailableServiceIds(null);
  return [
    ...routes.map((route)=>({url:`${base}/${locale}${route}`,lastModified:new Date(),changeFrequency:"monthly" as const,priority:route ? 0.7 : 1})),
    ...markets.map((market)=>({url:`${base}/${locale}/locations/${market.slug}`,lastModified:new Date(),changeFrequency:"monthly" as const,priority:.8})),
    ...divisions.filter((division)=>division.slug!=="ai-drone-robotics").map((d)=>({url:`${base}/${locale}/businesses/${d.slug}`,lastModified:new Date(),changeFrequency:"monthly" as const,priority:.8})),
    ...articles.map((a)=>({url:`${base}/${locale}/insights/${a.slug}`,lastModified:new Date(),changeFrequency:"monthly" as const,priority:.6})),
    ...articles.map((a)=>({url:`${base}/${locale}/blog/${a.slug}`,lastModified:new Date(),changeFrequency:"monthly" as const,priority:.7})),
    ...services.filter((service)=>standardServiceIds.includes(service.slug)).map((service)=>({url:`${base}/${locale}/services/${service.divisionSlug}/${service.slug}`,lastModified:new Date(),changeFrequency:"monthly" as const,priority:.7})),
    ...technologies.map((t)=>({url:`${base}/${locale}/technology/${t[0]}`,lastModified:new Date(),changeFrequency:"monthly" as const,priority:.7})),
  ];
}
