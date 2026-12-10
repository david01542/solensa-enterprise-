"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Logo } from "./logo";
import { AvailableServiceLinks } from "@/components/available-service-links";
import { LanguageSelector } from "@/components/language-selector";
import { useSiteTranslation } from "@/components/localized-content";

export function Footer() {
  const { t } = useSiteTranslation();
  return (
    <footer className="bg-[#10232D] text-[#FBF7F3]">
      <div className="mx-auto max-w-[1440px] px-6 py-16 lg:px-12 lg:py-20">
        <div className="grid gap-12 border-b border-[#FBF7F3]/12 pb-16 md:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr_1fr]">
          <div>
            <Logo light />
            <p className="mt-8 max-w-sm text-sm leading-7 text-[#FBF7F3]/68">
              {t(
                "A technology and innovation group advancing digital transformation, intelligent systems and engineering solutions.",
              )}
            </p>
            <Link
              href="/contact"
              className="mt-8 inline-flex items-center gap-3 text-sm font-semibold text-[#F4A588] transition duration-400 hover:text-[#FBF7F3] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#EC8866]"
            >
              {t("Start a conversation")} <ArrowUpRight size={16} />
            </Link>
          </div>
          <div>
            <h2 className="footer-title">{t("Corporate")}</h2>
            <Link className="footer-link" href="/about">
              {t("About Solensa")}
            </Link>
            <Link className="footer-link" href="/our-vision">
              {t("Our Vision")}
            </Link>
            <Link className="footer-link" href="/corporate-strategy">
              {t("Strategy")}
            </Link>
            <Link className="footer-link" href="/leadership">
              {t("Leadership")}
            </Link>
            <Link className="footer-link" href="/our-approach">
              {t("Our Approach")}
            </Link>
            <Link className="footer-link" href="/locations">
              {t("Markets")}
            </Link>
          </div>
          <div>
            <h2 className="footer-title">{t("Services")}</h2>
            <AvailableServiceLinks />
          </div>
          <div>
            <h2 className="footer-title">{t("Technology")}</h2>
            <Link className="footer-link" href="/technology">
              {t("Technology Library")}
            </Link>
            <Link className="footer-link" href="/research">
              {t("Research & Development")}
            </Link>
            <Link className="footer-link" href="/insights">
              {t("Insights")}
            </Link>
            <Link className="footer-link" href="/blog">
              {t("Blog")}
            </Link>
          </div>
          <div>
            <h2 className="footer-title">{t("Connect")}</h2>
            <Link className="footer-link" href="/careers">
              {t("Careers")}
            </Link>
            <Link className="footer-link" href="/partnerships">
              {t("Partnerships")}
            </Link>
            <Link className="footer-link" href="/contact">
              {t("Contact")}
            </Link>
            <Link className="footer-link mt-5" href="/legal/privacy-policy">
              {t("Privacy Policy")}
            </Link>
            <Link className="footer-link" href="/legal/terms-of-use">
              {t("Terms of Use")}
            </Link>
            <Link className="footer-link" href="/legal/cookie-policy">
              {t("Cookie Policy")}
            </Link>
            <p className="mt-5 text-xs font-semibold text-[#FBF7F3]/75">{t("Follow us")}</p>
            <div aria-label={t("Social media")} className="mt-3 flex items-center gap-3">
              <span
                role="img"
                aria-label={t("X")}
                title={t("X")}
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#FBF7F3]/20 text-sm font-semibold text-[#FBF7F3]/75"
              >
                X
              </span>
              <span
                role="img"
                aria-label={t("LinkedIn")}
                title={t("LinkedIn")}
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#FBF7F3]/20 text-xs font-bold text-[#FBF7F3]/75"
              >
                in
              </span>
              <span
                role="img"
                aria-label={t("Facebook")}
                title={t("Facebook")}
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#FBF7F3]/20 text-base font-bold text-[#FBF7F3]/75"
              >
                f
              </span>
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-6 pt-8 text-xs text-[#FBF7F3]/55 md:flex-row md:items-center md:justify-between">
          <p>{t("© 2026 Solensa Enterprise. All rights reserved.")}</p>
          <Link
            href="/sitemap.xml"
            className="inline-flex w-fit items-center gap-2 rounded-lg border border-[#FBF7F3]/25 px-4 py-2 font-semibold text-[#FBF7F3]/80 transition duration-400 hover:border-[#EC8866] hover:text-[#F4A588] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#EC8866]"
          >
            {t("Sitemap")}
            <ArrowUpRight aria-hidden="true" size={14} />
          </Link>
          <div className="flex flex-col gap-2">
            <p className="font-semibold text-[#FBF7F3]/75">{t("Website language")}</p>
            <LanguageSelector />
            <p>{t("Choose your preferred website language.")}</p>
          </div>
          <p>{t("Engineering Intelligence. Building What Comes Next.")}</p>
        </div>
      </div>
    </footer>
  );
}
