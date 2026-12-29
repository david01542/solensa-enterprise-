"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Logo } from "./logo";
import { AvailableServiceLinks } from "@/components/available-service-links";
import { LanguageSelector } from "@/components/language-selector";
import { useSiteTranslation } from "@/components/localized-content";
import { Container } from "@/components/site-ui";

export function SiteFooter() {
  const { t } = useSiteTranslation();
  return (
    <footer className="site-footer">
      <Container>
        <div className="site-footer-main">
          <div className="site-footer-brand">
            <Logo light />
            <p className="mt-7 max-w-sm text-sm leading-7 text-white/60">
              {t("A technology and innovation group advancing digital transformation, intelligent systems and engineering solutions.")}
            </p>
            <Link href="/contact" className="mt-7 inline-flex items-center gap-3 text-xs font-semibold text-[var(--color-silver)] transition-colors hover:text-white">
              {t("Let's talk")} <ArrowUpRight aria-hidden="true" size={15} />
            </Link>
          </div>
          <div>
            <h2 className="footer-title">{t("Company")}</h2>
            <Link className="footer-link" href="/about">{t("About Solensa")}</Link>
            <Link className="footer-link" href="/leadership">{t("Leadership")}</Link>
            <Link className="footer-link" href="/careers">{t("Careers")}</Link>
            <Link className="footer-link" href="/locations">{t("Markets")}</Link>
          </div>
          <div>
            <h2 className="footer-title">{t("Capabilities")}</h2>
            <Link className="footer-link" href="/businesses">{t("Our businesses")}</Link>
            <AvailableServiceLinks />
            <Link className="footer-link" href="/industries">{t("Industries")}</Link>
            <Link className="footer-link" href="/projects">{t("Project scenarios")}</Link>
            <Link className="footer-link" href="/case-studies">{t("Case studies")}</Link>
          </div>
          <div>
            <h2 className="footer-title">{t("Technology")}</h2>
            <Link className="footer-link" href="/technology">{t("Technology library")}</Link>
            <Link className="footer-link" href="/research">{t("Research & Development")}</Link>
            <Link className="footer-link" href="/insights">{t("Insights")}</Link>
            <Link className="footer-link" href="/blog">{t("Blog")}</Link>
          </div>
          <div>
            <h2 className="footer-title">{t("Information")}</h2>
            <Link className="footer-link" href="/contact">{t("Contact")}</Link>
            <Link className="footer-link" href="/legal/privacy-policy">{t("Privacy Policy")}</Link>
            <Link className="footer-link" href="/legal/terms-of-use">{t("Terms of Use")}</Link>
            <Link className="footer-link" href="/legal/cookie-policy">{t("Cookie Policy")}</Link>
          </div>
        </div>
        <div className="site-footer-bottom">
          <p>{t("© 2026 Solensa Enterprise. All rights reserved.")}</p>
          <Link href="/sitemap.xml" className="inline-flex items-center gap-2 transition-colors hover:text-white">
            {t("Sitemap")} <ArrowUpRight aria-hidden="true" size={13} />
          </Link>
          <div className="flex flex-col gap-2">
            <span className="font-semibold text-white/75">{t("Website language")}</span>
            <LanguageSelector />
          </div>
          <p>{t("Engineering Intelligence. Building What Comes Next.")}</p>
        </div>
      </Container>
    </footer>
  );
}

export const Footer = SiteFooter;
