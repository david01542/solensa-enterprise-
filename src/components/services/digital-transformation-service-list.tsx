"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useMarket } from "@/components/market-provider";
import type { CatalogItem } from "@/lib/catalog";
import { getAvailableCategoryIds, getAvailableServiceIds } from "@/lib/international";
import type { digitalTransformationGroups } from "@/lib/digital-transformation-content";

export function DigitalTransformationServiceList({ items, groups }: { items: CatalogItem[]; groups: typeof digitalTransformationGroups }) {
  const { market } = useMarket();
  const categoryAvailable = getAvailableCategoryIds(market).includes("digital-transformation");
  const available = new Set(getAvailableServiceIds(market));
  const bySlug = new Map((categoryAvailable ? items.filter((item) => available.has(item.slug)) : []).map((item) => [item.slug, item]));

  return <div className="service-groups">{groups.map((group, index) => {
    const groupItems = group.slugs.map((slug) => bySlug.get(slug)).filter((item): item is CatalogItem => Boolean(item));
    return <article key={group.title}><header><span>0{index + 1}</span><h3>{group.title}</h3></header><p className="mb-5 text-sm leading-6 text-white/75">{group.description}</p>{groupItems.length ? <ul>{groupItems.map((item) => <li key={item.slug}><Link className="focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--solensa-platinum)]" href={`/services/digital-transformation/${item.slug}`}>{item.title}</Link><Link className="focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--solensa-platinum)]" href={`/services/digital-transformation/${item.slug}`} aria-label={`Explore ${item.title}`}><ArrowUpRight size={15} /></Link></li>)}</ul> : <p className="text-sm text-white/75">No services are listed for the selected market.</p>}</article>;
  })}</div>;
}
