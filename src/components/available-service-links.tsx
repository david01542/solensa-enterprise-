"use client";

import Link from "next/link";
import { divisions } from "@/lib/site";
import { getVisibleCategoryIds, useMarket } from "@/components/market-provider";
import { useSiteTranslation } from "@/components/localized-content";

export function AvailableServiceLinks() {
  const { market } = useMarket();
  const { t } = useSiteTranslation();
  const availableCategories = getVisibleCategoryIds(market);

  return divisions
    .filter((division) => availableCategories.includes(division.slug))
    .map((division) => (
      <Link
        className="footer-link"
        key={division.slug}
        href={`/businesses/${division.slug}${market ? `?market=${market.slug}` : ""}`}
      >
        {t(division.title)}
      </Link>
    ));
}
