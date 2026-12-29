"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useMarket } from "@/components/market-provider";
import { getAvailableCategoryIds, getAvailableServiceIds } from "@/lib/international";
import type { CatalogItem } from "@/lib/catalog";
import { websiteDevelopmentGroups, websiteDevelopmentServiceBySlug } from "@/lib/website-development-content";

export function WebsiteDevelopmentServiceList({ items }: { items: CatalogItem[] }) {
  const { market } = useMarket();
  const categoryAvailable = getAvailableCategoryIds(market).includes("website-development");
  const availableIds = new Set(getAvailableServiceIds(market));
  const bySlug = new Map(
    (categoryAvailable ? items.filter((item) => availableIds.has(item.slug)) : []).map((item) => [item.slug, item]),
  );

  return (
    <div className="wdev-service-groups">
      {websiteDevelopmentGroups.map((group, index) => {
        const groupItems = group.slugs
          .map((slug) => bySlug.get(slug))
          .filter((item): item is CatalogItem => Boolean(item));
        return (
          <section
            id={"wdev-group-" + (index + 1)}
            key={group.title}
            className="wdev-service-group scroll-mt-28"
            aria-labelledby={"wdev-heading-" + (index + 1)}
          >
            <header className="wdev-group-heading">
              <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
              <h3 id={"wdev-heading-" + (index + 1)}>{group.title}</h3>
              <span className="wdev-group-count">{String(groupItems.length).padStart(2, "0")} services</span>
            </header>
            <p className="wdev-group-description">{group.description}</p>
            {groupItems.length ? (
              <ul className="wdev-service-links">
                {groupItems.map((item) => {
                  const content = websiteDevelopmentServiceBySlug[item.slug];
                  return (
                    <li key={item.slug}>
                      <Link href={"/services/website-development/" + item.slug}>
                        <span className="wdev-service-link-copy">
                          <strong>{item.title}</strong>
                          {content ? <small>{content.shortDescription}</small> : null}
                        </span>
                        <ArrowUpRight size={17} aria-hidden="true" />
                      </Link>
                    </li>
                  );
                })}
              </ul>
            ) : (
              <p className="wdev-market-empty">No services from this group are listed for the selected market.</p>
            )}
          </section>
        );
      })}
    </div>
  );
}
