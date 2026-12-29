"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useMarket } from "@/components/market-provider";
import { getAvailableCategoryIds, getAvailableServiceIds } from "@/lib/international";
import type { CatalogItem } from "@/lib/catalog";
import { mobileApplicationGroups, mobileApplicationServiceBySlug } from "@/lib/mobile-application-development-content";

export function MobileApplicationServiceList({ items }: { items: CatalogItem[] }) {
  const { market } = useMarket();
  const categoryAvailable = getAvailableCategoryIds(market).includes("mobile-application-development");
  const availableIds = new Set(getAvailableServiceIds(market));
  const bySlug = new Map(
    (categoryAvailable ? items.filter((item) => availableIds.has(item.slug)) : []).map((item) => [item.slug, item]),
  );

  return (
    <div className="mob-service-groups">
      {mobileApplicationGroups.map((group, index) => {
        const groupItems = group.slugs.map((slug) => bySlug.get(slug)).filter((item): item is CatalogItem => Boolean(item));
        return (
          <section
            id={`mob-group-${index + 1}`}
            key={group.title}
            className="mob-service-group scroll-mt-28"
            aria-labelledby={`mob-group-title-${index + 1}`}
          >
            <header className="mob-service-group-head">
              <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
              <h3 id={`mob-group-title-${index + 1}`}>{group.title}</h3>
              <span className="mob-service-group-count">{String(groupItems.length).padStart(2, "0")} services</span>
            </header>
            <p className="mob-service-group-description">{group.description}</p>
            {groupItems.length ? (
              <ul className="mob-service-links">
                {groupItems.map((item) => {
                  const content = mobileApplicationServiceBySlug[item.slug];
                  return (
                    <li key={item.slug}>
                      <Link href={`/services/mobile-application-development/${item.slug}`}>
                        <span className="mob-service-link-copy">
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
              <p className="mob-market-empty">No services from this group are listed for the selected market.</p>
            )}
          </section>
        );
      })}
    </div>
  );
}
