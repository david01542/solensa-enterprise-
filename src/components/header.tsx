"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Logo } from "./logo";
import { LanguageSelector } from "@/components/language-selector";
import { useSiteTranslation } from "@/components/localized-content";
import { primaryServices } from "@/lib/service-architecture";
import { industryContexts } from "@/lib/industry-content";
import { technologies } from "@/lib/catalog";
import { articles } from "@/lib/site";

type MenuName = "services" | "industries" | "technology" | "insights" | "company";

type ServiceMenuItem = { slug?: string; href?: string; label?: string };
const serviceMenuGroups: { title: string; items: ServiceMenuItem[] }[] = [
  { title: "Business systems", items: [{ slug: "enterprise-systems" }] },
  { title: "Software and applications", items: [
    { slug: "custom-software-development", label: "Custom software" },
    { slug: "web-development", label: "Web development" },
    { slug: "mobile-app-development", label: "Mobile applications" },
  ] },
  { title: "Intelligence and infrastructure", items: [
    { slug: "ai-intelligent-automation" },
    { slug: "cloud-infrastructure" },
    { href: "/research", label: "Research & development" },
  ] },
];

const industryMenuGroups = [
  { title: "Business and commerce", slugs: ["professional-services", "retail-digital-commerce"] },
  { title: "People and information systems", slugs: ["education", "healthcare"] },
  { title: "Distributed operations", slugs: ["field-operations"] },
];

const technologyMenuGroups = [
  { title: "Software & digital systems", slugs: ["enterprise-software", "digital-transformation", "ai-applications"], includeResearch: false },
  { title: "Infrastructure & data", slugs: ["cloud-platforms", "data-systems", "intelligent-automation"], includeResearch: false },
  { title: "Applied technology & research", slugs: ["applied-research", "computer-vision"], includeResearch: true },
];

export function SiteHeader() {
  const { t } = useSiteTranslation();
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<MenuName | null>(null);
  const [compact, setCompact] = useState(false);
  const shellRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const lastMenuTriggerRef = useRef<HTMLButtonElement | null>(null);
  const hoverOpenTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const isCurrent = (href: string) =>
    pathname === href || (href !== "/" && pathname.startsWith(`${href}/`));
  const closeAll = useCallback(() => {
    setOpenMenu(null);
    setMobileOpen(false);
  }, []);

  useEffect(() => {
    const handlePointerDown = (event: PointerEvent) => {
      if (event.target instanceof Node && !shellRef.current?.contains(event.target)) closeAll();
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        const wasOpen = mobileOpen || openMenu !== null;
        closeAll();
        if (wasOpen) (lastMenuTriggerRef.current ?? toggleRef.current)?.focus();
      }
    };
    document.addEventListener("pointerdown", handlePointerDown);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [closeAll, mobileOpen, openMenu]);

  useEffect(() => () => {
    if (hoverOpenTimerRef.current) clearTimeout(hoverOpenTimerRef.current);
  }, []);

  useEffect(() => {
    let frame = 0;
    let boundary = 64;
    let currentCompact = shellRef.current?.dataset.compact === "true";
    const updateHeaderSize = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const nextCompact = window.scrollY >= boundary;
        if (nextCompact !== currentCompact) {
          currentCompact = nextCompact;
          setCompact(nextCompact);
        }
      });
    };
    const updateBoundary = () => {
      const hero = document.querySelector<HTMLElement>(".home-hero");
      boundary = hero ? Math.max(0, hero.offsetHeight - 72) : 64;
      updateHeaderSize();
    };
    updateBoundary();
    window.addEventListener("scroll", updateHeaderSize, { passive: true });
    window.addEventListener("resize", updateBoundary);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", updateHeaderSize);
      window.removeEventListener("resize", updateBoundary);
    };
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = previous; };
  }, [mobileOpen]);

  const companyLinks = [
    ["/about", "About Solensa", "Company overview"],
    ["/leadership", "Leadership", "People and governance"],
    ["/careers", "Careers", "Work with us"],
    ["/businesses", "Business divisions", "Capabilities and disciplines"],
    ["/contact", "Contact", "Start a conversation"],
  ];

  const menuIsCurrent = (name: MenuName) => {
    switch (name) {
      case "services": return isCurrent("/services");
      case "industries": return isCurrent("/industries");
      case "technology": return isCurrent("/technology") || isCurrent("/research");
      case "insights": return isCurrent("/insights");
      case "company": return isCurrent("/about") || isCurrent("/leadership") || isCurrent("/careers") || isCurrent("/businesses") || isCurrent("/contact");
    }
  };

  function renderDesktopDropdown(name: MenuName, label: string, children: ReactNode) {
    const expanded = openMenu === name;
    return (
      <div
        className="site-dropdown"
        onMouseEnter={(event) => {
          lastMenuTriggerRef.current = event.currentTarget.querySelector("button");
          if (hoverOpenTimerRef.current) clearTimeout(hoverOpenTimerRef.current);
          hoverOpenTimerRef.current = setTimeout(() => setOpenMenu(name), 100);
        }}
        onMouseLeave={() => {
          if (hoverOpenTimerRef.current) clearTimeout(hoverOpenTimerRef.current);
          hoverOpenTimerRef.current = setTimeout(() => {
            setOpenMenu((current) => current === name ? null : current);
            hoverOpenTimerRef.current = null;
          }, 220);
        }}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setOpenMenu(null);
        }}
      >
        <button
          type="button"
          className="site-nav-trigger"
          aria-expanded={expanded}
          aria-haspopup="true"
          aria-controls={`desktop-menu-${name}`}
          aria-current={menuIsCurrent(name) ? "page" : undefined}
          onClick={(event) => {
            lastMenuTriggerRef.current = event.currentTarget;
            if (hoverOpenTimerRef.current) clearTimeout(hoverOpenTimerRef.current);
            hoverOpenTimerRef.current = null;
            setOpenMenu((current) => current === name ? null : name);
          }}
        >
          {t(label)}
        </button>
        {expanded && (
          <div id={`desktop-menu-${name}`} className="site-dropdown-panel" data-size={name === "services" || name === "industries" || name === "technology" || name === "insights" ? "mega" : name === "company" ? "wide" : undefined}>
            <div className="site-dropdown-heading"><span>{t(label)}</span><small>Explore Solensa</small></div>
            <div className="site-dropdown-grid">{children}</div>
          </div>
        )}
      </div>
    );
  }

  const renderDropdownItem = (href: string, kicker: string, label: string, description?: string) => (
    <Link key={href} href={href} className="site-dropdown-item" onClick={() => setOpenMenu(null)} aria-current={isCurrent(href) ? "page" : undefined}>
      <small>{t(kicker)}</small><span>{t(label)}</span>{description && <p>{t(description)}</p>}
    </Link>
  );

  const renderMegaMenuItem = (href: string, label: string) => (
    <Link key={href} href={href} className="site-dropdown-item site-mega-menu-item" onClick={() => setOpenMenu(null)} aria-current={isCurrent(href) ? "page" : undefined}>
      <span>{t(label)}</span>
    </Link>
  );

  return (
    <header ref={shellRef} className="site-header" data-compact={compact ? "true" : "false"}>
      <div className="site-header-inner">
        <Logo light framed showEnterprise={false} priority />
        <nav aria-label={t("Main navigation")} className="site-nav">
          {renderDesktopDropdown("services", "Services", <>
            {serviceMenuGroups.map((group) => <section key={group.title} className="site-mega-menu-column"><h3>{t(group.title)}</h3>{group.items.map((item) => {
              const service = item.slug ? primaryServices.find((entry) => entry.slug === item.slug) : undefined;
              const href = item.href ?? (service ? `/services/${service.slug}` : undefined);
              const label = item.label ?? service?.title;
              return href && label ? renderMegaMenuItem(href, label) : null;
            })}</section>)}
            <Link href="/services" className="site-mega-all-link" onClick={() => setOpenMenu(null)}>{t("All services")} <ArrowUpRight aria-hidden="true" size={15} /></Link>
          </>)}
          {renderDesktopDropdown("industries", "Industries", <>
            {industryMenuGroups.map((group) => <section key={group.title} className="site-mega-menu-column"><h3>{t(group.title)}</h3>{group.slugs.map((slug) => {
              const industry = industryContexts.find((item) => item.slug === slug);
              return industry ? renderMegaMenuItem(`/industries/${slug}`, industry.title) : null;
            })}</section>)}
            <Link href="/industries" className="site-mega-all-link" onClick={() => setOpenMenu(null)}>{t("All industries")} <ArrowUpRight aria-hidden="true" size={15} /></Link>
          </>)}
          {renderDesktopDropdown("technology", "Technology", <>
            {technologyMenuGroups.map((group) => <section key={group.title} className="site-mega-menu-column"><h3>{t(group.title)}</h3>{group.slugs.map((slug) => {
              const technology = technologies.find(([technologySlug]) => technologySlug === slug);
              return technology ? renderMegaMenuItem(`/technology/${technology[0]}`, technology[1]) : null;
            })}{group.includeResearch && renderMegaMenuItem("/research", "Research & development")}</section>)}
            <Link href="/technology" className="site-mega-all-link" onClick={() => setOpenMenu(null)}>{t("All technologies")} <ArrowUpRight aria-hidden="true" size={15} /></Link>
          </>)}
          {renderDesktopDropdown("insights", "Insights", <>
            {[...new Set(articles.map((article) => article.category))].map((category) => <section key={category} className="site-mega-menu-column"><h3>{t(category)}</h3>{articles.filter((article) => article.category === category).map((article) => renderMegaMenuItem(`/insights/${article.slug}`, article.title))}</section>)}
            <Link href="/insights" className="site-mega-all-link" onClick={() => setOpenMenu(null)}>{t("All insights")} <ArrowUpRight aria-hidden="true" size={15} /></Link>
          </>)}
          {renderDesktopDropdown("company", "Company", <>
            <div className="site-dropdown-section-title">About Solensa</div>
            {companyLinks.map(([href, label, kicker]) => renderDropdownItem(href, kicker, label))}
          </>)}
          <div className="site-language-utility"><LanguageSelector variant="icon" /></div>
        </nav>
        <Link href="/contact" className="site-header-cta">
          {t("Let's talk")} <ArrowUpRight aria-hidden="true" size={15} />
        </Link>
        <button
          ref={toggleRef}
          type="button"
          aria-label={mobileOpen ? t("Close menu") : t("Open menu")}
          aria-expanded={mobileOpen}
          aria-controls="mobile-site-navigation"
          onClick={() => { setMobileOpen((open) => !open); setOpenMenu(null); }}
          className="site-mobile-toggle"
        >
          {mobileOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </div>
      {mobileOpen && (
        <nav id="mobile-site-navigation" aria-label={t("Mobile navigation")} className="site-mobile-nav">
          <Link href="/" className="site-mobile-link" aria-current={pathname === "/" ? "page" : undefined} onClick={closeAll}>{t("Home")}</Link>
          <details className="site-mobile-group">
            <summary>{t("Services")}</summary>
            <Link href="/services" className="site-mobile-sub-link" onClick={closeAll}>{t("All services")}</Link>
            {serviceMenuGroups.map((group) => <div key={group.title}><span className="site-mobile-subheading">{t(group.title)}</span>{group.items.map((item) => {
              const service = item.slug ? primaryServices.find((entry) => entry.slug === item.slug) : undefined;
              const href = item.href ?? (service ? `/services/${service.slug}` : undefined);
              const label = item.label ?? service?.title;
              return href && label ? <Link key={href} href={href} className="site-mobile-sub-link" aria-current={isCurrent(href) ? "page" : undefined} onClick={closeAll}>{t(label)}</Link> : null;
            })}</div>)}
          </details>
          <details className="site-mobile-group">
            <summary>{t("Industries")}</summary>
            <Link href="/industries" className="site-mobile-sub-link" aria-current={isCurrent("/industries") ? "page" : undefined} onClick={closeAll}>{t("All industries")}</Link>
            {industryMenuGroups.map((group) => <div key={group.title}><span className="site-mobile-subheading">{t(group.title)}</span>{group.slugs.map((slug) => {
              const industry = industryContexts.find((item) => item.slug === slug);
              return industry ? <Link key={slug} href={`/industries/${slug}`} className="site-mobile-sub-link" aria-current={isCurrent(`/industries/${slug}`) ? "page" : undefined} onClick={closeAll}>{t(industry.title)}</Link> : null;
            })}</div>)}
          </details>
          <details className="site-mobile-group">
            <summary>{t("Technology")}</summary>
            <Link href="/technology" className="site-mobile-sub-link" aria-current={isCurrent("/technology") ? "page" : undefined} onClick={closeAll}>{t("Technology library")}</Link>
            <Link href="/research" className="site-mobile-sub-link" aria-current={isCurrent("/research") ? "page" : undefined} onClick={closeAll}>{t("Research & development")}</Link>
            {technologies.map(([slug, title]) => <Link key={slug} href={`/technology/${slug}`} className="site-mobile-sub-link" aria-current={pathname === `/technology/${slug}` ? "page" : undefined} onClick={closeAll}>{t(title)}</Link>)}
          </details>
          <details className="site-mobile-group">
            <summary>{t("Insights")}</summary>
            <Link href="/insights" className="site-mobile-sub-link" aria-current={isCurrent("/insights") ? "page" : undefined} onClick={closeAll}>{t("All insights")}</Link>
            {articles.map((article) => <Link key={article.slug} href={`/insights/${article.slug}`} className="site-mobile-sub-link" aria-current={pathname === `/insights/${article.slug}` ? "page" : undefined} onClick={closeAll}>{t(article.title)}</Link>)}
          </details>
          <details className="site-mobile-group">
            <summary>{t("Company")}</summary>
            {companyLinks.map(([href, label]) => <Link key={href} href={href} className="site-mobile-sub-link" aria-current={isCurrent(href) ? "page" : undefined} onClick={closeAll}>{t(label)}</Link>)}
          </details>
          <Link href="/contact" className="site-button-primary site-mobile-nav-cta" onClick={closeAll}>{t("Let's talk")} <ArrowUpRight aria-hidden="true" size={15} /></Link>
          <div className="pt-3"><LanguageSelector /></div>
        </nav>
      )}
    </header>
  );
}

export const Header = SiteHeader;
