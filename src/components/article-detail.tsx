"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Check, Share2 } from "lucide-react";
import { articles } from "@/lib/site";
import { useSiteTranslation } from "@/components/localized-content";
import { SilverImageFrame } from "@/components/silver-image-frame";

type Props = {
  slug: string;
  backHref: string;
  backLabel: string;
};

export function ArticleDetail({ slug, backHref, backLabel }: Props) {
  const { t, translateData } = useSiteTranslation();
  const [shareNote, setShareNote] = useState("");
  const article = articles.find((item) => item.slug === slug);
  if (!article) return null;
  const localizedArticle = translateData(article);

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
      <header className="editorial-page-hero relative overflow-hidden bg-[var(--solensa-obsidian)] text-[var(--solensa-white)]">
        <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(90deg,transparent_49.95%,rgba(229,233,236,.055)_50%,transparent_50.05%)]" />
        <div className="container-main editorial-page-hero-inner relative">
          <div className="editorial-page-hero-copy">
            <Link href={backHref} className="inline-flex items-center gap-3 text-xs text-[var(--solensa-white)]/70 hover:text-[var(--solensa-platinum)]">
              <ArrowLeft size={15} />
              {t(backLabel)}
            </Link>
            <p className="eyebrow mt-8 text-[var(--solensa-platinum)]">{localizedArticle.category}</p>
            <h1 className="type-page-title mt-4">{localizedArticle.title}</h1>
            <div className="mt-7 flex flex-wrap gap-6 border-t border-[var(--solensa-white)]/15 pt-5 text-xs text-[var(--solensa-white)]/62">
              <span>Solensa Enterprise</span>
              <span>{localizedArticle.date}</span>
              <span>{localizedArticle.read}</span>
            </div>
          </div>
          <SilverImageFrame src="/images/solensa/showcase/silver-flow.webp" alt={`Silver systems visual accompanying ${localizedArticle.title}`} caption={localizedArticle.category} />
        </div>
      </header>
      <div className="bg-[var(--solensa-white)] py-24">
        <div className="container-main grid gap-12 lg:grid-cols-[.25fr_1fr]">
          <aside>
            <p className="text-xs font-bold uppercase tracking-[.12em] text-[var(--solensa-gunmetal)]">
              {t("Share")}
            </p>
            <button
              type="button"
              onClick={handleShare}
              aria-label={t("Share article")}
              className="mt-5 inline-flex items-center gap-2 rounded-lg border border-[var(--solensa-obsidian)]/20 bg-[var(--solensa-ice-silver)] p-3 text-[var(--solensa-obsidian)] transition hover:border-[var(--solensa-gunmetal)] hover:text-[var(--solensa-gunmetal)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--solensa-obsidian)]"
            >
              {shareNote ? <Check size={16} /> : <Share2 size={16} />}
            </button>
            {shareNote && (
              <p role="status" className="mt-3 text-xs font-medium text-[var(--solensa-gunmetal)]">
                {shareNote}
              </p>
            )}
          </aside>
          <div className="max-w-3xl">
            <p className="font-serif text-3xl leading-relaxed text-[var(--solensa-obsidian)]">
              {localizedArticle.excerpt}
            </p>
            <div className="mt-12 space-y-8 leading-8 text-[var(--solensa-obsidian)]/75">
              {localizedArticle.content.map((section) => (
                <section key={section.heading} className="space-y-5">
                  <h2 className="font-serif text-4xl text-[var(--solensa-obsidian)]">{section.heading}</h2>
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
