import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { articles } from "@/lib/site";

export const metadata: Metadata = {
  title: "Blog",
  description: "Ideas, perspectives and updates on technology, software and applied research from Solensa Enterprise.",
};

export default function BlogPage() {
  return (
    <>
      <PageHero
        eyebrow="The Solensa Blog"
        title="Ideas for what comes next."
        description="Perspectives on technology, software, artificial intelligence and the research shaping practical innovation."
        image="https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=2200&q=85"
        imageAlt="Editorial writing and research publications workspace"
      />
      <section className="bg-[#17171D] py-24 text-[#F5F2E9]">
        <div className="container-main">
          <div className="mb-12 flex flex-col gap-5 border-b border-white/15 pb-8 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="eyebrow mb-4 text-[#C59DFF]">Latest articles</p>
              <h2 className="font-serif text-4xl sm:text-5xl">From the Solensa team</h2>
            </div>
            <p className="max-w-md text-sm leading-7 text-white/55">
              Explore our latest thinking across engineering, business and applied technology.
            </p>
          </div>
          <div className="grid gap-px bg-white/10 md:grid-cols-2 lg:grid-cols-3">
            {articles.map((article) => (
              <Link
                key={article.slug}
                href={`/blog/${article.slug}`}
                className="group flex min-h-[420px] flex-col bg-[#17171D] p-8 transition hover:bg-[#5424BB]"
              >
                <div className="flex items-center justify-between gap-4 text-xs">
                  <span className="text-[#C59DFF]">{article.category}</span>
                  <span className="text-white/45">{article.date}</span>
                </div>
                <h3 className="mt-20 font-serif text-4xl leading-tight">{article.title}</h3>
                <p className="mt-5 text-sm leading-7 text-white/60">{article.excerpt}</p>
                <div className="mt-auto flex justify-between border-t border-white/10 pt-5 text-xs text-white/45">
                  <span>{article.read}</span>
                  <span className="inline-flex items-center gap-2 text-[#C59DFF]">
                    Read article <ArrowUpRight size={16} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
