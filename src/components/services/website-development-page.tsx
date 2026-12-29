import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { MarketAvailabilityNotice } from "@/components/market-availability-notice";
import { ServiceFluidFrame } from "@/components/services/service-fluid-frame";
import { WebsiteDevelopmentServiceList } from "@/components/services/website-development-service-list";
import type { CatalogItem } from "@/lib/catalog";
import { websiteDevelopmentGroups, websiteDevelopmentServiceBySlug } from "@/lib/website-development-content";

const categoryTitle = "Website Development";

function StructuredData({ data }: { data: Record<string, unknown> }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

const selectionGuide = [
  { need: "Explain an organization or its services", group: 1, note: "Begin with audience, information, content owners and the site’s public role." },
  { need: "Support product, commerce or a focused visitor path", group: 2, note: "Map the customer journey, transaction dependencies and page purpose." },
  { need: "Manage content or support browser-based tasks", group: 3, note: "Clarify editor workflows, user roles, data and application behavior." },
  { need: "Change, transfer or maintain an existing website", group: 4, note: "Review the current site, dependencies and responsibility for ongoing work." },
] as const;

export function WebsiteDevelopmentCategoryPage({ items }: { items: CatalogItem[] }) {
  const categorySchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Website Development Services | Solensa Enterprise",
    description: "Explore 19 Website Development catalogue services across organization websites, commerce, applications, content platforms and website lifecycle needs.",
    url: "https://solensaenterprise.com/services/website-development",
    isPartOf: { "@type": "WebSite", name: "Solensa Enterprise", url: "https://solensaenterprise.com" },
  };

  return (
    <main className="wdev-category-page bg-[var(--solensa-obsidian)] text-[var(--solensa-white)]">
      <StructuredData data={categorySchema} />
      <section className="service-detail-hero service-category-hero relative overflow-hidden">
        <div className="container-main relative">
          <nav aria-label="Breadcrumb" className="service-detail-breadcrumb flex flex-wrap gap-3 text-xs text-[#B8BEC1]/75">
            <Link href="/" className="hover:text-white">Home</Link><span aria-hidden="true">/</span>
            <Link href="/services" className="hover:text-white">Services</Link><span aria-hidden="true">/</span>
            <span aria-current="page" className="text-white">{categoryTitle}</span>
          </nav>
          <div className="service-detail-hero-grid">
            <div className="service-detail-copy">
              <p className="site-eyebrow mb-5 text-[#B8BEC1]">SERVICES / WEBSITE DEVELOPMENT</p>
              <h1 className="display">Websites shaped around people and purpose.</h1>
              <p>Explore 19 website-development services, from company sites and online commerce to web applications, content platforms and site lifecycle work. Start with the visitor or editor need, then confirm the technical and delivery boundary.</p>
              <div className="service-detail-actions">
                <Link href="/contact" className="service-detail-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--solensa-platinum)]">Discuss a website need <ArrowUpRight size={16} aria-hidden="true" /></Link>
                <Link href="#website-development-catalogue" className="service-detail-secondary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--solensa-platinum)]">Explore services <ArrowRight size={15} aria-hidden="true" /></Link>
              </div>
              <MarketAvailabilityNotice categoryId="website-development" />
            </div>
            <ServiceFluidFrame scene={4} number="04" title={categoryTitle} />
          </div>
          <dl className="service-detail-facts">
            <div><dt>Catalogue services</dt><dd>19 existing entries</dd></div>
            <div><dt>Website scope</dt><dd>Defined from the visitor need</dd></div>
            <div><dt>Technology</dt><dd>Verified per project</dd></div>
            <div><dt>Availability</dt><dd>Varies by market</dd></div>
          </dl>
        </div>
      </section>

      <section className="service-page-light py-20 lg:py-28">
        <div className="container-main grid gap-10 lg:grid-cols-[.72fr_1.28fr]">
          <div><p className="site-eyebrow">THE WEBSITE CONTEXT</p><h2>Begin with the people, information and tasks around the site.</h2></div>
          <div className="max-w-3xl text-base leading-7 text-black/70">
            <p>A website project may concern public information, a purchase journey, managed content, an application or changes to a site already in use. These requirements have different users, systems and acceptance questions.</p>
            <p className="mt-5">The catalogue preserves separate service entries for those subjects. The service title alone does not set a platform, standard package, hosting arrangement or support commitment.</p>
          </div>
        </div>
      </section>

      <section id="website-development-catalogue" className="service-page-dark py-20 lg:py-28">
        <div className="container-main">
          <header className="service-section-heading">
            <div><p className="site-eyebrow">19 CATALOGUE SERVICES / 4 GROUPS</p><h2>Choose the website question closest to your need.</h2></div>
            <p>Groups organize related catalogue subjects. Confirm the actual scope, supported technology, responsibilities and market availability for each engagement.</p>
          </header>
          <WebsiteDevelopmentServiceList items={items} />
        </div>
      </section>

      <section className="service-page-light py-20 lg:py-28">
        <div className="container-main">
          <header className="service-section-heading">
            <div><p className="site-eyebrow">SERVICE SELECTION</p><h2>Start with what a visitor or team needs to do.</h2></div>
            <p>This guide helps identify a relevant catalogue area. It does not establish delivery scope or availability.</p>
          </header>
          <ol className="wdev-selection-guide">
            {selectionGuide.map((entry, index) => (
              <li key={entry.need}>
                <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                <div><h3>{entry.need}</h3><p>{entry.note}</p></div>
                <a href={"#wdev-group-" + entry.group} aria-label={"See " + websiteDevelopmentGroups[entry.group - 1].title}>
                  {websiteDevelopmentGroups[entry.group - 1].title}<ArrowUpRight size={16} aria-hidden="true" />
                </a>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="service-page-dark py-20 lg:py-28">
        <div className="container-main grid gap-10 lg:grid-cols-[.7fr_1.3fr]">
          <div><p className="site-eyebrow">SCOPE AND RESPONSIBILITY</p><h2>Keep website work tied to an agreed boundary.</h2></div>
          <div className="grid gap-7 sm:grid-cols-2">
            <article className="wdev-scope-card"><h3>Visitors and editors</h3><p>Define users, information needs, tasks, content roles and approval paths.</p></article>
            <article className="wdev-scope-card"><h3>Technical dependencies</h3><p>Identify the site, systems, providers, data and access requirements to verify.</p></article>
            <article className="wdev-scope-card"><h3>Potential outputs</h3><p>Agree project-specific deliverables and acceptance evidence. The fact packs do not establish standard outputs.</p></article>
            <article className="wdev-scope-card"><h3>Client inputs</h3><p>Set responsibility for content, brand assets, accounts, privacy requirements, approvals and ongoing ownership.</p></article>
          </div>
        </div>
      </section>

      <section className="service-page-cta py-16">
        <div className="container-main flex flex-wrap items-center justify-between gap-8">
          <div><p className="site-eyebrow">START WITH THE WEBSITE NEED</p><h2>Tell us what the site needs to help people do.</h2></div>
          <Link href="/contact" className="service-detail-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--solensa-platinum)]">Contact Solensa <ArrowUpRight size={16} aria-hidden="true" /></Link>
        </div>
      </section>
    </main>
  );
}

export function WebsiteDevelopmentServicePage({ item }: { item: CatalogItem }) {
  const content = websiteDevelopmentServiceBySlug[item.slug];
  if (!content) return null;
  const number = Number(content.id.slice(-3));
  const scene = (number - 1) % 8;
  const canonical = "https://solensaenterprise.com/services/website-development/" + item.slug;
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: item.title,
    description: item.description,
    category: categoryTitle,
    url: canonical,
    provider: { "@type": "Organization", name: "Solensa Enterprise", url: "https://solensaenterprise.com" },
  };
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://solensaenterprise.com/" },
      { "@type": "ListItem", position: 2, name: "Services", item: "https://solensaenterprise.com/services" },
      { "@type": "ListItem", position: 3, name: categoryTitle, item: "https://solensaenterprise.com/services/website-development" },
      { "@type": "ListItem", position: 4, name: item.title, item: canonical },
    ],
  };

  return (
    <main className="wdev-category-page bg-[var(--solensa-obsidian)] text-[var(--solensa-white)]">
      <StructuredData data={serviceSchema} />
      <StructuredData data={breadcrumbSchema} />
      <section className="service-detail-hero relative overflow-hidden">
        <div className="container-main relative">
          <nav aria-label="Breadcrumb" className="service-detail-breadcrumb flex flex-wrap gap-3 text-xs text-[#B8BEC1]/75">
            <Link href="/" className="hover:text-white">Home</Link><span aria-hidden="true">/</span>
            <Link href="/services" className="hover:text-white">Services</Link><span aria-hidden="true">/</span>
            <Link href="/services/website-development" className="hover:text-white">{categoryTitle}</Link><span aria-hidden="true">/</span>
            <span aria-current="page" className="text-white">{item.title}</span>
          </nav>
          <div className="service-detail-hero-grid">
            <div className="service-detail-copy">
              <p className="site-eyebrow mb-5 text-[#B8BEC1]">WEBSITE DEVELOPMENT / SERVICE {String(number).padStart(2, "0")}</p>
              <h1 className="display">{item.title}</h1>
              <p>{content.positioning}</p>
              <div className="service-detail-actions">
                <Link href="/contact" className="service-detail-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--solensa-platinum)]">Discuss this website need <ArrowUpRight size={16} aria-hidden="true" /></Link>
                <Link href="#website-service-scope" className="service-detail-secondary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--solensa-platinum)]">Explore scope <ArrowRight size={15} aria-hidden="true" /></Link>
              </div>
              <MarketAvailabilityNotice categoryId="website-development" serviceId={item.slug} />
            </div>
            <ServiceFluidFrame scene={scene} number={String(scene + 1).padStart(2, "0")} title={item.title} />
          </div>
          <dl className="service-detail-facts">
            <div><dt>Catalogue service</dt><dd>{item.title}</dd></div>
            <div><dt>Category</dt><dd>{categoryTitle}</dd></div>
            <div><dt>Technical scope</dt><dd>Verified per project</dd></div>
            <div><dt>Availability</dt><dd>Varies by market</dd></div>
          </dl>
        </div>
      </section>

      <section className="service-page-light py-20 lg:py-28">
        <div className="container-main grid gap-10 lg:grid-cols-[.75fr_1.25fr]">
          <div>
            <p className="site-eyebrow">THE CUSTOMER NEED</p>
            <h2>{content.problem}</h2>
            <p className="mt-5 text-sm leading-7 text-black/65">The business status follows the company-wide owner statement. Service-specific scope and delivery responsibilities still require confirmation.</p>
          </div>
          <div>
            <p className="site-eyebrow">WHY THE SUBJECT MATTERS</p>
            <p className="mt-4 text-xl leading-8 text-black/75">{content.why}</p>
            <div className="wdev-catalogue-description mt-8"><span>Existing catalogue description</span><p>{item.description}</p></div>
          </div>
        </div>
      </section>

      <section id="website-service-scope" className="service-page-dark py-20 lg:py-28">
        <div className="container-main">
          <header className="service-section-heading">
            <div><p className="site-eyebrow">POTENTIAL SCOPE AREAS</p><h2>{content.scopeHeading}</h2></div>
            <p>{content.scopeIntro}</p>
          </header>
          <div className="wdev-detail-grid">
            {content.scopeAreas.map((area, index) => (
              <article key={area.title}><span>{String(index + 1).padStart(2, "0")}</span><h3>{area.title}</h3><p>{area.detail}</p></article>
            ))}
          </div>
        </div>
      </section>

      <section className="service-page-light py-20 lg:py-28">
        <div className="container-main">
          <header className="service-section-heading">
            <div><p className="site-eyebrow">TECHNICAL CONSIDERATIONS</p><h2>Verify the site, systems and project conditions.</h2></div>
            <p>These are scoping questions. They do not confirm a platform, technical method or implementation responsibility.</p>
          </header>
          <div className="wdev-technical-grid">
            {content.technicalQuestions.map((entry) => <article key={entry.title}><h3>{entry.title}</h3><p>{entry.detail}</p></article>)}
          </div>
        </div>
      </section>

      <section className="service-page-dark py-20">
        <div className="container-main grid gap-12 lg:grid-cols-2">
          <article>
            <p className="site-eyebrow">POTENTIAL PROJECT OUTPUTS</p>
            <h2 className="mt-3 text-3xl">Agree what the work should produce.</h2>
            <p className="mt-5 max-w-xl text-sm leading-7 text-white/70">These are discussion examples, not a standard package. Select outputs and acceptance evidence that fit the approved project scope.</p>
            <ul className="wdev-bullet-list">{content.potentialOutputs.map((value) => <li key={value}>{value}</li>)}</ul>
          </article>
          <article>
            <p className="site-eyebrow">CLIENT INPUTS AND RESPONSIBILITIES</p>
            <h2 className="mt-3 text-3xl">Set the inputs and owners early.</h2>
            <p className="mt-5 max-w-xl text-sm leading-7 text-white/70">These items may need client or third-party owners. Confirm them for the actual site and engagement.</p>
            <ul className="wdev-bullet-list">{content.clientInputs.map((value) => <li key={value}>{value}</li>)}</ul>
          </article>
        </div>
      </section>

      <section className="service-page-light py-20">
        <div className="container-main">
          <header className="service-section-heading">
            <div><p className="site-eyebrow">ILLUSTRATIVE WEBSITE CONTEXTS</p><h2>When this question may arise.</h2></div>
            <p>These hypothetical examples explain the service topic. They do not describe client work or established results.</p>
          </header>
          <ul className="wdev-context-list">{content.contexts.map((context, index) => <li key={context}><span>{String(index + 1).padStart(2, "0")}</span><p>{context}</p></li>)}</ul>
        </div>
      </section>

      <section className="service-page-dark py-20">
        <div className="container-main">
          <header className="service-section-heading">
            <div><p className="site-eyebrow">RELATED SERVICES</p><h2>Keep neighboring website needs clear.</h2></div>
            <p>These links compare catalogue subjects. They do not define shared contractual scope.</p>
          </header>
          <div className="wdev-related-grid">
            {content.related.map((related) => (
              <Link key={related.href} href={related.href}>
                <span>{related.title}<ArrowUpRight size={17} aria-hidden="true" /></span>
                <p>{related.distinction}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="service-page-light py-20">
        <div className="container-main grid gap-10 lg:grid-cols-[.7fr_1.3fr]">
          <div><p className="site-eyebrow">SCOPE THE ENGAGEMENT</p><h2>Define the work before selecting an implementation path.</h2></div>
          <div className="wdev-engagement-copy">
            <p>Start with the audience or editor need, existing site, content and technical constraints. Identify external systems, access prerequisites, acceptance evidence and decision owners.</p>
            <p>Website design, development, CMS work, migration, hosting, SEO, performance review and ongoing maintenance are separate scope questions. Confirm each requested activity and responsibility before work begins.</p>
          </div>
        </div>
      </section>

      <section className="service-page-dark py-20">
        <div className="container-main grid gap-10 lg:grid-cols-[.7fr_1.3fr]">
          <div><p className="site-eyebrow">QUESTIONS</p><h2>Frequently asked questions.</h2></div>
          <div className="wdev-faq">
            {content.faqs.map((faq) => (
              <details key={faq.question}><summary>{faq.question}<span aria-hidden="true">+</span></summary><p>{faq.answer}</p></details>
            ))}
          </div>
        </div>
      </section>

      <section className="service-page-cta py-16">
        <div className="container-main flex flex-wrap items-center justify-between gap-8">
          <div><p className="site-eyebrow">START A CONVERSATION</p><h2>Discuss {item.title} with Solensa.</h2></div>
          <Link href="/contact" className="service-detail-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--solensa-platinum)]">Contact Solensa <ArrowUpRight size={16} aria-hidden="true" /></Link>
        </div>
      </section>
    </main>
  );
}
