"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useMarket } from "@/components/market-provider";
import { getAvailableCategoryIds, getAvailableServiceIds } from "@/lib/international";
import type { CatalogItem } from "@/lib/catalog";
import { managementSystemsGroups } from "@/lib/management-systems-content";

export function ManagementSystemsServiceList({ items }: { items: CatalogItem[] }) {
  const { market } = useMarket();
  const categoryAvailable = getAvailableCategoryIds(market).includes("management-systems");
  const availableIds = new Set(getAvailableServiceIds(market));
  const bySlug = new Map(
    (categoryAvailable ? items.filter((item) => availableIds.has(item.slug)) : []).map((item) => [item.slug, item]),
  );

  return (
    <div className="mse-service-groups">
      {managementSystemsGroups.map((group, index) => {
        const groupItems = group.slugs.map((slug) => bySlug.get(slug)).filter((item): item is CatalogItem => Boolean(item));
        return (
          <section id={`mse-group-${index + 1}`} key={group.title} className="mse-service-group scroll-mt-28" aria-labelledby={`mse-heading-${index + 1}`}>
            <header className="mse-group-heading">
              <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
              <h3 id={`mse-heading-${index + 1}`}>{group.title}</h3>
              <span className="mse-group-count">{String(groupItems.length).padStart(2, "0")} services</span>
            </header>
            <p className="mse-group-description">{group.description}</p>
            {groupItems.length ? (
              <ul className="mse-service-links">
                {groupItems.map((item) => (
                  <li key={item.slug}>
                    <Link href={`/services/management-systems/${item.slug}`}>
                      <span>{item.title}</span><ArrowUpRight size={17} aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            ) : <p className="mse-market-empty">No services from this group are listed for the selected market.</p>}
          </section>
        );
      })}
    </div>
  );
}
