"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Check, Share2 } from "lucide-react";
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
  const [shareNote, setShareNote] = useState("");
  const article = articles.find((item) => item.slug === slug);
  if (!article) return null;
  const localizedArticle = translateData(article);

  const hero = articleImages[slug] ?? {
    src: "photo-1532094349884-543bc11b234d",
    alt: "Technology research environment",
  };

  async function handleShare() {
    const shareUrl = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title: localizedArticle.title, url: shareUrl });
        setShareNote(t("Shared"));
        return;
      } catch {
        // Fallback to clipboard when native share is dismissed or unavailable
      }
    }
    try {
      await navigator.clipboard.writeText(shareUrl);
      setShareNote(t("Link copied"));
    } catch {
      setShareNote(shareUrl);
    }
    window.setTimeout(() => setShareNote(""), 4000);
  }

  return (
    <article>
      <header className="relative overflow-hidden bg-[#10232D] pb-20 pt-36 text-[#FBF7F3]">
        <Image
          fill
          priority
          src={`https://images.unsplash.com/${hero.src}?auto=format&fit=crop&w=2200&q=85`}
          alt={hero.alt}
          sizes="100vw"
          className="object-cover opacity-26"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_84%_22%,rgba(236,136,102,0.2),transparent_48%),linear-gradient(90deg,rgba(16,35,45,0.96),rgba(16,35,45,0.5))]"
        />
        <div className="container-main relative">
          <Link href={backHref} className="inline-flex items-center gap-3 text-xs text-[#FBF7F3]/70 hover:text-[#F4A588]">
            <ArrowLeft size={15} />
            {t(backLabel)}
          </Link>
          <p className="eyebrow mt-14 text-[#F4A588]">{localizedArticle.category}</p>
          <h1 className="display mt-6 max-w-5xl text-5xl sm:text-7xl lg:text-8xl">
            {localizedArticle.title}
          </h1>
          <div className="mt-10 flex flex-wrap gap-6 border-t border-[#FBF7F3]/15 pt-5 text-xs text-[#FBF7F3]/62">
            <span>Solensa Enterprise</span>
            <span>{localizedArticle.date}</span>
            <span>{localizedArticle.read}</span>
          </div>
        </div>
      </header>
      <div className="bg-[#FBF7F3] py-24">
        <div className="container-main grid gap-12 lg:grid-cols-[.25fr_1fr]">
          <aside>
            <p className="text-xs font-bold uppercase tracking-[.12em] text-[#B94B2B]">
              {t("Share")}
            </p>
            <button
              type="button"
              onClick={handleShare}
              aria-label={t("Share article")}
              className="mt-5 inline-flex items-center gap-2 rounded-lg border border-[#162E3A]/20 bg-[#FFF9F4] p-3 text-[#162E3A] transition hover:border-[#B94B2B] hover:text-[#B94B2B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#162E3A]"
            >
              {shareNote ? <Check size={16} /> : <Share2 size={16} />}
            </button>
            {shareNote && (
              <p role="status" className="mt-3 text-xs font-medium text-[#B94B2B]">
                {shareNote}
              </p>
            )}
          </aside>
          <div className="max-w-3xl">
            <p className="font-serif text-3xl leading-relaxed text-[#162E3A]">
              {localizedArticle.excerpt}
            </p>
            <div className="mt-12 space-y-8 leading-8 text-[#162E3A]/75">
              {localizedArticle.content.map((section) => (
                <section key={section.heading} className="space-y-5">
                  <h2 className="font-serif text-4xl text-[#162E3A]">{section.heading}</h2>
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
