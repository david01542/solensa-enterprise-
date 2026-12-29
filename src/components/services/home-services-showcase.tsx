"use client";

import { useCallback, useEffect, useRef } from "react";
import Script from "next/script";

type ShowcaseService = {
  slug: string;
  title: string;
  short: string;
  description: string;
  tags: string[];
  href: string;
  scene: number;
};

const services: ShowcaseService[] = [
  {
    slug: "digital-marketing",
    title: "Digital Marketing",
    short: "Strategy, optimization and connected growth",
    description: "B2B growth programs that connect positioning, content, paid media and analytics into one measurable system.",
    tags: ["Growth Strategy", "Content & Paid Media", "Analytics & Reporting"],
    href: "/services/digital-transformation/digital-marketing",
    scene: 0,
  },
  {
    slug: "management-systems",
    title: "Management Systems & Enterprise Solutions",
    short: "Connected platforms for enterprise operations",
    description: "Enterprise platforms that connect processes, teams, information and customers across the organization.",
    tags: ["Enterprise Resource Planning (ERP)", "Customer Relationship Management (CRM)", "Human Resource Management (HRM)"],
    href: "/services/management-systems/enterprise-resource-planning-erp-systems",
    scene: 1,
  },
  {
    slug: "search-engine-optimization-seo",
    title: "Search Engine Optimization (SEO)",
    short: "Visibility that compounds over time",
    description: "Technical, on-page and authority work that moves rankings, qualified traffic and pipeline.",
    tags: ["AEO", "AI SEO", "GEO"],
    href: "/services/digital-transformation/search-engine-optimization-seo",
    scene: 2,
  },
  {
    slug: "software-development",
    title: "Software Development",
    short: "Enterprise systems engineered for scale",
    description: "Custom software and platforms developed around real operating requirements.",
    tags: ["Custom Software Engineering", "Enterprise Software Development", "Business Software Development"],
    href: "/services/software-development/custom-software-engineering",
    scene: 3,
  },
  {
    slug: "website-development",
    title: "Website Development",
    short: "Digital experiences built for organizations",
    description: "Corporate, enterprise and commerce websites designed for performance, accessibility and maintainability.",
    tags: ["Corporate Website Development", "Enterprise Website Development", "Business Website Development"],
    href: "/services/website-development/corporate-website-development",
    scene: 4,
  },
  {
    slug: "artificial-intelligence",
    title: "Artificial Intelligence & Intelligent Systems",
    short: "Applied AI and intelligent automation",
    description: "AI systems that analyze data, automate workflows and support more informed decisions.",
    tags: ["Custom AI Software Development", "AI Application Development", "AI-Powered Business Solutions"],
    href: "/services/artificial-intelligence/ai-application-development",
    scene: 5,
  },
  {
    slug: "research-development",
    title: "Research & Development (R&D)",
    short: "From emerging ideas to practical technology",
    description: "Software, AI and applied engineering research that moves concepts toward validated products and systems.",
    tags: ["Artificial Intelligence Research", "Machine Learning Research", "Deep Learning Research"],
    href: "/research",
    scene: 6,
  },
  {
    slug: "cloud-infrastructure",
    title: "Cloud, Infrastructure & Technology Integration",
    short: "Reliable foundations for modern systems",
    description: "Cloud and integration capabilities for organizations, data platforms and connected systems.",
    tags: ["Cloud Consulting", "Cloud Application Development", "Cloud Migration"],
    href: "/services/cloud-infrastructure/cloud-infrastructure-consulting",
    scene: 7,
  },
];

type SolensaServicesApi = { init: (root: HTMLElement) => { destroy: () => void } };
type ShowcaseRoot = HTMLElement & { __sv?: { destroy: () => void } };

export function HomeServicesShowcase() {
  const rootRef = useRef<HTMLElement>(null);
  const instanceRef = useRef<{ destroy: () => void } | null>(null);

  const initialize = useCallback(() => {
    const root = rootRef.current as ShowcaseRoot | null;
    const api = (window as Window & { SolensaServices?: SolensaServicesApi }).SolensaServices;
    if (root && api && !root.__sv) root.__sv = api.init(root);
    if (root?.__sv) instanceRef.current = root.__sv;
  }, []);

  useEffect(() => {
    initialize();

    return () => {
      instanceRef.current?.destroy();
      instanceRef.current = null;
    };
  }, [initialize]);

  return (
    <>
      <section ref={rootRef} className="sv" id="home-services-showcase" data-sv data-interval="7000" aria-labelledby="sv-title">
        <div className="sv__wrap">
          <header className="sv__head">
            <h2 className="sv__title" id="sv-title">Different disciplines.<span>One connected view.</span></h2>
            <p className="sv__intro">Explore Solensa&apos;s published business capabilities. Choose a discipline to see its focus and related service areas.</p>
          </header>

          <div className="sv__grid">
            <ol className="sv__list">
              {services.map((service, index) => (
                <li key={service.slug} className="sv__item" data-scene={service.scene}>
                  <div className="sv__btn">
                    <span className="sv__no">{String(index + 1).padStart(2, "0")}</span>
                    <span><a className="sv__nm" href={service.href}>{service.title}</a><span className="sv__sub">{service.short}</span></span>
                    <button type="button" className="sv__toggle" aria-label={`Show ${service.title} details`} aria-expanded={index === 0} aria-controls={`sv-more-${service.slug}`}>
                      <span className="sv__arrow" aria-hidden="true">&#8599;</span>
                    </button>
                  </div>
                  <div className="sv__more" id={`sv-more-${service.slug}`}>
                    <div>
                      <p className="sv__desc">{service.description}</p>
                      <ul className="sv__tags">{service.tags.map((tag) => <li key={tag}>{tag}</li>)}</ul>
                    </div>
                  </div>
                </li>
              ))}
            </ol>

            <div className="sv__stage" aria-label="Interactive visual for the selected Solensa service" />
          </div>
        </div>
      </section>
      <Script src="/solensa-services-package/js/solensa-services.js" strategy="lazyOnload" onReady={initialize} />
    </>
  );
}
