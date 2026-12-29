"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSiteTranslation } from "@/components/localized-content";

const sectionLabels: Record<string, string> = {
  about: "About Solensa",
  admin: "Administration",
  blog: "Blog",
  businesses: "Business Divisions",
  careers: "Careers",
  "case-studies": "Case Studies",
  contact: "Contact",
  industries: "Industries",
  insights: "Insights",
  landing: "Landing",
  leadership: "Leadership",
  legal: "Legal",
  locations: "Locations",
  privacy: "Privacy",
  projects: "Projects",
  research: "Research & Development",
  services: "Services",
  technology: "Technology Library",
  terms: "Terms",
  unsubscribe: "Email preferences",
};

function labelFor(segment: string, isFirst: boolean) {
  if (isFirst && sectionLabels[segment]) return sectionLabels[segment];
  const special: Record<string, string> = {
    ai: "AI",
    b2b: "B2B",
    crm: "CRM",
    erp: "ERP",
    seo: "SEO",
    uav: "UAV",
  };
  return segment
    .split("-")
    .map((word) => special[word] ?? `${word.charAt(0).toUpperCase()}${word.slice(1)}`)
    .join(" ");
}

export function SiteBreadcrumb() {
  const pathname = usePathname();
  const { t } = useSiteTranslation();
  const cleanPath = pathname.replace(/\/+$/, "");

  if (!cleanPath || cleanPath === "/" || cleanPath.startsWith("/admin")) return null;
  // These templates already render their own breadcrumb inside the hero.
  if (cleanPath.startsWith("/services/") || (cleanPath.startsWith("/technology/") && cleanPath !== "/technology")) return null;

  const segments = cleanPath.split("/").filter(Boolean);
  const items = [{ label: t("Home"), href: "/" }, ...segments.map((segment, index) => ({
    label: t(labelFor(segment, index === 0)),
    href: `/${segments.slice(0, index + 1).join("/")}`,
  }))];

  return (
    <nav className="site-route-breadcrumb" data-route={cleanPath} aria-label={t("Breadcrumb")}>
      <div className="container-main site-route-breadcrumb-inner">
        {items.map((item, index) => (
          <span className="site-route-breadcrumb-item" key={item.href}>
            {index > 0 && <span className="site-route-breadcrumb-separator" aria-hidden="true">/</span>}
            {index === items.length - 1
              ? <span aria-current="page" className="site-route-breadcrumb-current">{item.label}</span>
              : <Link href={item.href}>{item.label}</Link>}
          </span>
        ))}
      </div>
    </nav>
  );
}
