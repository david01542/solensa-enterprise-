import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { CAPABILITY_CARD_THEMES } from "@/lib/editorial-cards";
import { articles } from "@/lib/site";

export const metadata: Metadata = {
  title: "Blog",
  description: "Ideas, perspectives and updates on technology, software and applied research from Solensa Enterprise.",
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  return (
    <>
      <PageHero
        eyebrow="The Solensa Blog"
        title="Ideas for what comes next."
        description="Perspectives on technology, software, artificial intelligence and the research shaping practical innovation."        visualSrc="/images/solensa/showcase/silver-flow.webp"
        visualAlt="A flowing silver form against a dark background"
      />
      <section className="bg-[var(--solensa-ice-silver)] py-24 text-[var(--solensa-obsidian)]">
        <div className="container-main">
          <div className="mb-12 flex flex-col gap-5 border-b border-[var(--solensa-obsidian)]/15 pb-8 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="eyebrow mb-4 text-[var(--solensa-gunmetal)]">Latest articles</p>
              <h2 className="font-serif text-4xl sm:text-5xl">From the Solensa team</h2>
            </div>
            <p className="max-w-md text-sm leading-7 text-[var(--solensa-obsidian)]/72">
              Explore our latest thinking across engineering, business and applied technology.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {articles.map((article, index) => {
              const theme = CAPABILITY_CARD_THEMES[index % CAPABILITY_CARD_THEMES.length];
              return (
                <Link
                  key={article.slug}
                  href={`/blog/${article.slug}`}
                  style={{ backgroundColor: theme.frontBg, color: theme.frontInk }}
                  className="editorial-card-shadow group flex min-h-[400px] flex-col justify-between rounded-xl border border-[var(--solensa-obsidian)]/8 p-8 hover:-translate-y-1.5"
                >
                  <div>
                    <div className="flex items-center justify-between gap-4 text-xs">
                      <span className="font-semibold" style={{ color: theme.frontAccent }}>
                        {article.category}
                      </span>
                      <span style={{ color: theme.frontMuted }}>{article.date}</span>
                    </div>
                    <h3 className="mt-14 font-serif text-3xl leading-tight sm:text-4xl">
                      {article.title}
                    </h3>
                    <p className="mt-5 text-sm leading-7" style={{ color: theme.frontMuted }}>
                      {article.excerpt}
                    </p>
                  </div>
                  <div className="mt-8">
                    <div className="h-px w-full" style={{ backgroundColor: theme.frontDivider }} />
                    <div
                      className="mt-5 flex justify-between text-xs"
                      style={{ color: theme.frontMuted }}
                    >
                      <span>{article.read}</span>
                      <span
                        className="inline-flex items-center gap-2 font-semibold"
                        style={{ color: theme.frontAccent }}
                      >
                        Read article{" "}
                        <ArrowUpRight
                          size={16}
                          className="transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        />
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
