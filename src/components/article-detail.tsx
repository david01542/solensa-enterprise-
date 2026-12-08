"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Share2 } from "lucide-react";
import { articles } from "@/lib/site";
import { useSiteTranslation } from "@/components/localized-content";

type Props = {
  slug: string;
  backHref: string;
  backLabel: string;
};

const articleImages: Record<string, { src: string; alt: string }> = {
  "applied-ai-in-business": {
    src: "photo-1677442136019-21780ecad995",
    alt: "Artificial intelligence research environment",
  },
  "software-for-real-operations": {
    src: "photo-1498050108023-c5249f4df085",
    alt: "Software development workspace",
  },
  "research-to-practical-technology": {
    src: "photo-1532094349884-543bc11b234d",
    alt: "Technology research environment",
  },
};

export function ArticleDetail({ slug, backHref, backLabel }: Props) {
  const { t, translateData } = useSiteTranslation();
  const article = articles.find((item) => item.slug === slug);
  if (!article) return null;
  const localizedArticle = translateData(article);

  const hero = articleImages[slug] ?? {
    src: "photo-1532094349884-543bc11b234d",
    alt: "Technology research environment",
  };

  return (
    <article>
      <header className="relative overflow-hidden bg-[#17171D] pb-20 pt-36 text-[#F5F2E9]">
        <Image
          fill
          priority
          src={`https://images.unsplash.com/${hero.src}?auto=format&fit=crop&w=2200&q=85`}
          alt={hero.alt}
          sizes="100vw"
          className="object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(16,16,20,.95),rgba(16,16,20,.5))]" />
        <div className="container-main relative">
          <Link href={backHref} className="inline-flex items-center gap-3 text-xs text-white/60">
            <ArrowLeft size={15} />
            {t(backLabel)}
          </Link>
          <p className="eyebrow mt-16 text-[#C59DFF]">{localizedArticle.category}</p>
          <h1 className="display mt-6 max-w-5xl text-6xl sm:text-8xl">{localizedArticle.title}</h1>
          <div className="mt-10 flex gap-6 border-t border-white/15 pt-5 text-xs text-white/55">
            <span>Solensa Enterprise</span>
            <span>{localizedArticle.date}</span>
            <span>{localizedArticle.read}</span>
          </div>
        </div>
      </header>
      <div className="bg-[#F5F2E9] py-24">
        <div className="container-main grid gap-12 lg:grid-cols-[.25fr_1fr]">
          <aside>
            <p className="text-xs font-bold uppercase tracking-[.12em] text-[#6D42B8]">{t("Share")}</p>
            <button aria-label={t("Share article")} className="mt-5 border border-[#17171D]/20 p-3">
              <Share2 size={16} />
            </button>
          </aside>
          <div className="max-w-3xl">
            <p className="font-serif text-3xl leading-relaxed text-[#17171D]">{localizedArticle.excerpt}</p>
            <div className="mt-12 space-y-8 leading-8 text-[#242722]/68">
              {localizedArticle.content.map((section) => (
                <section key={section.heading} className="space-y-5">
                  <h2 className="font-serif text-4xl text-[#17171D]">{section.heading}</h2>
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </section>
              ))}
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
