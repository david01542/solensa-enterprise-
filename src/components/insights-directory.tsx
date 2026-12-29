"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CAPABILITY_CARD_THEMES } from "@/lib/editorial-cards";
import { articles } from "@/lib/site";
import { useSiteTranslation } from "@/components/localized-content";

const CATEGORIES = ["All Insights", "Artificial Intelligence", "Software", "Research"] as const;

export function InsightsDirectory() {
  const { t, translateData } = useSiteTranslation();
  const [selected, setSelected] = useState<string>("All Insights");
  const localizedArticles = useMemo(() => translateData(articles), [translateData]);

  const filtered = useMemo(() => {
    if (selected === "All Insights") return localizedArticles;
    const rawMatches = articles
      .map((raw, idx) => ({ raw, localized: localizedArticles[idx] }))
      .filter(({ raw }) => raw.category === selected)
      .map(({ localized }) => localized);
    return rawMatches;
  }, [localizedArticles, selected]);

  return (
    <section className="bg-[var(--solensa-ice-silver)] py-24 text-[var(--solensa-obsidian)]">
      <div className="container-main">
        <div role="group" aria-label={t("Filter insights")} className="mb-10 flex gap-3 overflow-x-auto pb-2">
          {CATEGORIES.map((category) => {
            const active = selected === category;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={active}
                onClick={() => setSelected(category)}
                className={`shrink-0 rounded-lg px-4 py-2 text-xs font-bold transition duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--solensa-obsidian)] ${
                  active
                    ? "bg-[var(--solensa-obsidian)] text-[var(--solensa-white)]"
                    : "border border-[var(--solensa-obsidian)]/18 bg-[var(--solensa-ice-silver)] text-[var(--solensa-obsidian)] hover:border-[var(--solensa-gunmetal)]"
                }`}
              >
                {t(category)}
              </button>
            );
          })}
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((article, index) => {
            const theme = CAPABILITY_CARD_THEMES[index % CAPABILITY_CARD_THEMES.length];
            return (
              <Link
                key={article.slug}
                href={`/insights/${article.slug}`}
                style={{ backgroundColor: theme.frontBg, color: theme.frontInk }}
                className="editorial-card-shadow group flex min-h-[380px] flex-col justify-between rounded-xl border border-[var(--solensa-obsidian)]/8 p-8 hover:-translate-y-1.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--solensa-obsidian)]"
              >
                <div>
                  <p className="eyebrow" style={{ color: theme.frontAccent }}>
                    {article.category}
                  </p>
                  <h2 className="mt-10 font-serif text-3xl leading-tight sm:text-4xl">
                    {article.title}
                  </h2>
                  <p className="mt-5 text-sm leading-7" style={{ color: theme.frontMuted }}>
                    {article.excerpt}
                  </p>
                </div>
                <div className="mt-8">
                  <div className="h-px w-full" style={{ backgroundColor: theme.frontDivider }} />
                  <div
                    className="mt-5 flex items-center justify-between text-xs font-medium"
                    style={{ color: theme.frontMuted }}
                  >
                    <span>{article.read}</span>
                    <ArrowUpRight
                      size={16}
                      style={{ color: theme.frontAccent }}
                      className="transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
