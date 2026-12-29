"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useMarket } from "@/components/market-provider";
import { getAvailableCategoryIds, getAvailableServiceIds } from "@/lib/international";
import type { CatalogItem } from "@/lib/catalog";
import { softwareDevelopmentGroups } from "@/lib/software-development-content";

export function SoftwareDevelopmentServiceList({ items }: { items: CatalogItem[] }) {
  const { market } = useMarket();
  const categoryAvailable = getAvailableCategoryIds(market).includes("software-development");
  const availableIds = new Set(getAvailableServiceIds(market));
  const bySlug = new Map(
    (categoryAvailable ? items.filter((item) => availableIds.has(item.slug)) : []).map((item) => [item.slug, item]),
  );

  return (
    <div className="swd-service-groups">
      {softwareDevelopmentGroups.map((group, index) => {
        const groupItems = group.slugs.map((slug) => bySlug.get(slug)).filter((item): item is CatalogItem => Boolean(item));
        return (
          <section id={`swd-group-${index + 1}`} key={group.title} className="swd-service-group scroll-mt-28" aria-labelledby={`swd-heading-${index + 1}`}>
            <header className="swd-group-heading">
              <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
              <h3 id={`swd-heading-${index + 1}`}>{group.title}</h3>
              <span className="swd-group-count">{String(groupItems.length).padStart(2, "0")} services</span>
            </header>
            <p className="swd-group-description">{group.description}</p>
            {groupItems.length ? (
              <ul className="swd-service-links">
                {groupItems.map((item) => (
                  <li key={item.slug}>
                    <Link href={`/services/software-development/${item.slug}`}>
                      <span>{item.title}</span><ArrowUpRight size={17} aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            ) : <p className="swd-market-empty">No services from this group are listed for the selected market.</p>}
          </section>
        );
      })}
    </div>
  );
}
