"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Search } from "lucide-react";
import {
  CAPABILITY_CARD_THEMES,
  DIVISION_EDITORIAL_COPY,
} from "@/lib/editorial-cards";
import { DIVISION_ICONS } from "@/components/editorial-capability-card";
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
      <section className="bg-[#FBF7F3] pb-8 pt-16">
        <div className="container-main">
          <div className="grid gap-8 border-y border-[#162E3A]/15 py-6 md:grid-cols-[1fr_360px] md:items-center">
            <div role="group" className="flex gap-2 overflow-x-auto pb-1" aria-label={t("Filter services")}>
              <button
                type="button"
                aria-pressed={effectiveActive === "all"}
                onClick={() => setActive("all")}
                className={`shrink-0 rounded-lg px-4 py-2 text-xs font-bold transition duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#162E3A] ${
                  effectiveActive === "all"
                    ? "bg-[#162E3A] text-[#FBF7F3]"
                    : "border border-[#162E3A]/20 bg-[#FFF9F4] text-[#162E3A] hover:border-[#B94B2B]"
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
                  className={`shrink-0 rounded-lg px-4 py-2 text-xs font-bold transition duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#162E3A] ${
                    effectiveActive === division.slug
                      ? "bg-[#162E3A] text-[#FBF7F3]"
                      : "border border-[#162E3A]/20 bg-[#FFF9F4] text-[#162E3A] hover:border-[#B94B2B]"
                  }`}
                >
                  {division.title}
                </button>
              ))}
            </div>
            <label className="flex items-center border-b border-[#162E3A]/30 px-1">
              <Search size={16} className="text-[#B94B2B]" aria-hidden="true" />
              <span className="sr-only">{t("Search services")}</span>
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder={t("Search capabilities")}
                className="w-full bg-transparent px-3 py-3 text-sm text-[#162E3A] outline-none placeholder:text-[#162E3A]/50"
              />
            </label>
          </div>
        </div>
      </section>

      <section className="bg-[#EAF4FB] py-14 pb-24">
        <div className="container-main space-y-8">
          {filtered.map((division, index) => {
            const theme = CAPABILITY_CARD_THEMES[index % CAPABILITY_CARD_THEMES.length];
            const meta = DIVISION_EDITORIAL_COPY[division.slug];
            const Icon = DIVISION_ICONS[division.slug];

            return (
              <article
                key={division.slug}
                style={{ backgroundColor: theme.frontBg, color: theme.frontInk }}
                className="editorial-card-shadow rounded-xl border border-[#162E3A]/8 p-8 lg:p-12"
              >
                <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
                  <div className="flex flex-col justify-between">
                    <div className="flex items-center justify-between gap-4">
                      <span
                        className="eyebrow"
                        style={{ color: theme.frontAccent }}
                      >
                        {division.number} / {division.short}
                      </span>
                      {Icon && (
                        <span
                          aria-hidden="true"
                          className="inline-flex h-10 w-10 items-center justify-center rounded-lg"
                          style={{
                            color: theme.frontAccent,
                            backgroundColor: "rgba(22, 46, 58, 0.05)",
                          }}
                        >
                          <Icon size={20} strokeWidth={1.7} />
                        </span>
                      )}
                    </div>

                    <h2 className="mt-7 font-serif text-4xl leading-[1.08] tracking-[-0.02em] text-[#162E3A] sm:text-5xl">
                      {division.title}
                    </h2>
                    <p className="mt-5 max-w-xl leading-8 text-[#162E3A]/75">
                      {division.description}
                    </p>

                    {meta?.technologies && (
                      <ul className="mt-6 flex flex-wrap gap-2">
                        {meta.technologies.map((tech) => (
                          <li
                            key={tech}
                            className="rounded-md bg-[#162E3A]/8 px-2.5 py-1 text-[11px] font-medium text-[#162E3A]"
                          >
                            {t(tech)}
                          </li>
                        ))}
                      </ul>
                    )}

                    <div className="mt-8 flex flex-wrap items-center gap-6">
                      <Link
                        href={`/businesses/${division.slug}${market ? `?market=${market.slug}` : ""}`}
                        className="inline-flex w-fit items-center gap-4 border-b border-[#162E3A]/30 pb-2 text-sm font-semibold text-[#162E3A] transition duration-400 hover:border-[#B94B2B] hover:text-[#B94B2B] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#162E3A]"
                      >
                        {t("Discover division")} <ArrowUpRight size={17} />
                      </Link>
                      <Link
                        href={`/services/${division.slug}`}
                        className="inline-flex w-fit items-center gap-2 text-xs font-bold uppercase tracking-[0.12em] text-[#B94B2B] transition hover:text-[#162E3A] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#162E3A]"
                      >
                        {t("View services")} <ArrowRight size={14} />
                      </Link>
                    </div>
                  </div>

                  <div className="grid border-t border-[#162E3A]/15 sm:grid-cols-2 lg:border-t-0 lg:border-l lg:border-[#162E3A]/15 lg:pl-10">
                    {division.services.map((service) => (
                      <Link
                        key={service}
                        href={`/services/${division.slug}/${service
                          .toLowerCase()
                          .replace(/&/g, "and")
                          .replace(/\//g, "-")
                          .replace(/[^a-z0-9]+/g, "-")
                          .replace(/(^-|-$)/g, "")}${market ? `?market=${market.slug}` : ""}`}
                        className="group flex items-center justify-between border-b border-[#162E3A]/12 py-3.5 pr-4 text-sm text-[#162E3A]/85 transition duration-300 hover:text-[#B94B2B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#162E3A]"
                      >
                        <span>{service}</span>
                        <ArrowRight
                          size={14}
                          className="ml-3 shrink-0 text-[#B94B2B] opacity-0 transition duration-300 group-hover:translate-x-0.5 group-hover:opacity-100"
                        />
                      </Link>
                    ))}
                  </div>
                </div>
              </article>
            );
          })}
          {filtered.length === 0 && (
            <div className="rounded-xl border border-[#162E3A]/15 bg-[#FFF9F4] py-16 text-center">
              <p className="font-serif text-3xl text-[#162E3A]">{t("No matching capabilities found.")}</p>
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setActive("all");
                }}
                className="mt-6 text-sm font-bold text-[#B94B2B] underline"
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
