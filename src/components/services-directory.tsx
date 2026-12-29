"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Search } from "lucide-react";
import { divisions } from "@/lib/site";
import { getVisibleCategoryIds, useMarket } from "@/components/market-provider";
import { useSiteTranslation } from "@/components/localized-content";

export function ServicesDirectory() {
  const { t, translateData } = useSiteTranslation();
  const [query, setQuery] = useState("");
  const [active, setActive] = useState("all");
  const { market } = useMarket();
  const visibleCategoryIds = getVisibleCategoryIds(market);
  const availableDivisions = useMemo(
    () => translateData(divisions).filter((division) => visibleCategoryIds.includes(division.slug)),
    [visibleCategoryIds, translateData],
  );
  const effectiveActive =
    active === "all" || availableDivisions.some((division) => division.slug === active) ? active : "all";
  const filtered = useMemo(
    () =>
      availableDivisions.filter((division) => {
        const category = effectiveActive === "all" || division.slug === effectiveActive;
        const needle = query.trim().toLowerCase();
        const matches =
          !needle ||
          division.title.toLowerCase().includes(needle) ||
          division.description.toLowerCase().includes(needle) ||
          division.services.some((service) => service.toLowerCase().includes(needle));
        return category && matches;
      }),
    [query, effectiveActive, availableDivisions],
  );

  return (
    <>
      <section className="bg-[var(--solensa-white)] pb-8 pt-16">
        <div className="container-main">
          <div className="grid gap-8 border-y border-[var(--solensa-obsidian)]/15 py-6 md:grid-cols-[1fr_360px] md:items-center">
            <div role="group" className="flex gap-2 overflow-x-auto pb-1" aria-label={t("Filter services")}>
              <button
                type="button"
                aria-pressed={effectiveActive === "all"}
                onClick={() => setActive("all")}
                className={`shrink-0 rounded-lg px-4 py-2 text-xs font-bold transition duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--solensa-obsidian)] ${
                  effectiveActive === "all"
                    ? "bg-[var(--solensa-obsidian)] text-[var(--solensa-white)]"
                    : "border border-[var(--solensa-obsidian)]/20 bg-[var(--solensa-ice-silver)] text-[var(--solensa-obsidian)] hover:border-[var(--solensa-gunmetal)]"
                }`}
              >
                {t("All Capabilities")}
              </button>
              {availableDivisions.map((division) => (
                <button
                  key={division.slug}
                  type="button"
                  aria-pressed={effectiveActive === division.slug}
                  onClick={() => setActive(division.slug)}
                  className={`shrink-0 rounded-lg px-4 py-2 text-xs font-bold transition duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--solensa-obsidian)] ${
                    effectiveActive === division.slug
                      ? "bg-[var(--solensa-obsidian)] text-[var(--solensa-white)]"
                      : "border border-[var(--solensa-obsidian)]/20 bg-[var(--solensa-ice-silver)] text-[var(--solensa-obsidian)] hover:border-[var(--solensa-gunmetal)]"
                  }`}
                >
                  {division.title}
                </button>
              ))}
            </div>
            <label className="flex items-center border-b border-[var(--solensa-obsidian)]/30 px-1">
              <Search size={16} className="text-[var(--solensa-gunmetal)]" aria-hidden="true" />
              <span className="sr-only">{t("Search services")}</span>
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder={t("Search capabilities")}
                className="w-full bg-transparent px-3 py-3 text-sm text-[var(--solensa-obsidian)] outline-none placeholder:text-[var(--solensa-obsidian)]/50"
              />
            </label>
          </div>
        </div>
      </section>

      <section className="bg-[var(--solensa-white)] py-12 pb-24">
        <div className="container-main">
          {filtered.map((division) => {
            return (
              <article
                key={division.slug}
                className="grid gap-8 border-t border-[var(--solensa-obsidian)]/18 py-10 lg:grid-cols-[.78fr_1.22fr] lg:gap-16 lg:py-14"
              >
                <div>
                    <span className="eyebrow text-[var(--solensa-gunmetal)]">{division.number} / {division.short}</span>
                    <h2 className="mt-6 max-w-[13ch] font-serif text-4xl leading-[1.04] tracking-[-.04em] text-[var(--solensa-obsidian)] sm:text-5xl">
                      {division.title}
                    </h2>
                    <p className="mt-5 max-w-xl text-sm leading-7 text-[var(--solensa-obsidian)]/72">
                      {division.description}
                    </p>
                    <div className="mt-7 flex flex-wrap items-center gap-6">
                      <Link
                        href={`/businesses/${division.slug}${market ? `?market=${market.slug}` : ""}`}
                        className="inline-flex w-fit items-center gap-4 border-b border-[var(--solensa-obsidian)]/30 pb-2 text-sm font-semibold text-[var(--solensa-obsidian)] transition duration-400 hover:border-[var(--solensa-gunmetal)] hover:text-[var(--solensa-gunmetal)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--solensa-obsidian)]"
                      >
                        {t("Discover division")} <ArrowUpRight size={17} />
                      </Link>
                      <Link
                        href={`/services/${division.slug}`}
                        className="inline-flex w-fit items-center gap-2 text-xs font-bold uppercase tracking-[0.12em] text-[var(--solensa-gunmetal)] transition hover:text-[var(--solensa-obsidian)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--solensa-obsidian)]"
                      >
                        {t("View services")} <ArrowRight size={14} />
                      </Link>
                    </div>
                </div>
                <div className="grid content-start border-t border-[var(--solensa-obsidian)]/18 sm:grid-cols-2 sm:gap-x-8 lg:border-t-0 lg:border-l lg:border-[var(--solensa-obsidian)]/15 lg:pl-10">
                    {division.services.map((service) => (
                      <Link
                        key={service}
                        href={`/services/${division.slug}/${service
                          .toLowerCase()
                          .replace(/&/g, "and")
                          .replace(/\//g, "-")
                          .replace(/[^a-z0-9]+/g, "-")
                          .replace(/(^-|-$)/g, "")}${market ? `?market=${market.slug}` : ""}`}
                      className="group flex min-h-14 items-center justify-between border-b border-[var(--solensa-obsidian)]/12 py-3.5 pr-2 text-sm text-[var(--solensa-obsidian)]/85 transition duration-300 hover:text-[var(--solensa-gunmetal)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--solensa-obsidian)]"
                      >
                        <span>{service}</span>
                        <ArrowRight
                          size={14}
                          className="ml-3 shrink-0 text-[var(--solensa-gunmetal)] opacity-0 transition duration-300 group-hover:translate-x-0.5 group-hover:opacity-100"
                        />
                      </Link>
                    ))}
                  </div>
              </article>
            );
          })}
          {filtered.length === 0 && (
            <div className="rounded-xl border border-[var(--solensa-obsidian)]/15 bg-[var(--solensa-ice-silver)] py-16 text-center">
              <p className="font-serif text-3xl text-[var(--solensa-obsidian)]">{t("No matching capabilities found.")}</p>
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setActive("all");
                }}
                className="mt-6 text-sm font-bold text-[var(--solensa-gunmetal)] underline"
              >
                {t("Clear search")}
              </button>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
