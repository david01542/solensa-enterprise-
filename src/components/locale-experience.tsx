"use client";

import { useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { supportedLocales } from "@/lib/international";
import { useSiteTranslation } from "@/components/localized-content";

function localeFromPath(pathname: string) {
  const firstSegment = pathname.split("/")[1];
  return supportedLocales.find((locale) => locale.code === firstSegment);
}

export function LocaleAttributes() {
  const pathname = usePathname() ?? "/";
  const { t } = useSiteTranslation();

  useEffect(() => {
    const locale = localeFromPath(pathname);
    if (!locale) return;
    document.documentElement.lang = locale.code;
    document.documentElement.dir = locale.dir;

    if (locale.code === "en") return;
    const updateMetadata = () => {
      const suffix = " | Solensa Enterprise";
      const title = document.title;
      const hasSuffix = title.endsWith(suffix);
      const titleText = hasSuffix ? title.slice(0, -suffix.length) : title;
      const exactTitleTranslation = t(titleText);
      const localizedTitleText =
        exactTitleTranslation === titleText
          ? titleText.split(" | ").map(t).join(" | ")
          : exactTitleTranslation;
      const localizedTitle = `${localizedTitleText}${hasSuffix ? suffix : ""}`;
      if (localizedTitle !== title) document.title = localizedTitle;

      for (const selector of ['meta[name="description"]', 'meta[property="og:description"]']) {
        const element = document.querySelector<HTMLMetaElement>(selector);
        if (element?.content) {
          const localizedDescription = t(element.content);
          if (localizedDescription !== element.content) element.content = localizedDescription;
        }
      }
    };

    updateMetadata();
    const observer = new MutationObserver(updateMetadata);
    observer.observe(document.head, {
      attributes: true,
      attributeFilter: ["content"],
      characterData: true,
      childList: true,
      subtree: true,
    });
    return () => observer.disconnect();
  }, [pathname, t]);

  return null;
}

export function TranslationNotice() {
  const pathname = usePathname() ?? "/";
  const locale = localeFromPath(pathname);
  if (!locale || locale.code === "en") return null;

  const segments = pathname.split("/").filter(Boolean);
  segments.shift();
  const englishPath = `/${segments.length ? segments.join("/") : ""}`;

  return (
    <div
      className="border-b border-[var(--solensa-platinum)]/30 bg-[var(--solensa-obsidian)] px-6 py-3 text-center text-xs text-[var(--solensa-white)]"
      role="status"
    >
      This page has not been translated into {locale.name} yet. English content is shown.{" "}
      <Link href={englishPath} className="font-semibold text-[var(--solensa-platinum)] underline underline-offset-4">
        View in English
      </Link>
    </div>
  );
}
