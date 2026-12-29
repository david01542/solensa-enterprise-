import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { MarketAvailabilityNotice } from "@/components/market-availability-notice";
import { ServiceFluidFrame } from "@/components/services/service-fluid-frame";
import { MobileApplicationServiceList } from "@/components/services/mobile-application-service-list";
import type { CatalogItem } from "@/lib/catalog";
import { canonicalServicePath, services } from "@/lib/catalog";
import { mobileApplicationGroups, mobileApplicationServiceBySlug } from "@/lib/mobile-application-development-content";

const categoryTitle = "Mobile Application Development";

const selectionGuide = [
  { need: "Choose a platform or implementation approach", group: 1, note: "Compare platform targets, device features, shared behavior and framework support before making a technology decision." },
  { need: "Define a business or product application", group: 2, note: "Start with users, workflows, transactions and the business systems that shape the product boundary." },
  { need: "Design, connect, verify or evolve an application", group: 3, note: "Separate interface work, API boundaries, testing evidence, ongoing maintenance and modernization." },
] as const;

function StructuredData({ data }: { data: Record<string, unknown> }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

export function MobileApplicationCategoryPage({ items }: { items: CatalogItem[] }) {
  const categorySchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Mobile Application Development Services | Solensa Enterprise",
    description: "Explore 15 existing mobile application service areas, from platform and product requirements to integrations, quality and lifecycle planning.",
    url: "https://solensaenterprise.com/services/mobile-application-development",
    isPartOf: { "@type": "WebSite", name: "Solensa Enterprise", url: "https://solensaenterprise.com" },
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: items.length,
      itemListElement: items.map((item, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: item.title,
        url: `https://solensaenterprise.com/services/mobile-application-development/${item.slug}`,
      })),
    },
  };

  return (
    <main className="mob-category-page bg-[var(--solensa-obsidian)] text-[var(--solensa-white)]">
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
              <p className="site-eyebrow mb-5 text-[#B8BEC1]">SERVICES / MOBILE APPLICATION DEVELOPMENT</p>
              <h1 className="display">Mobile products built around real work.</h1>
              <p>Explore 15 existing mobile service areas across Android, iOS, application approaches, business products and the work around a mobile product lifecycle. Start with the users and tasks, then verify technical scope and responsibilities.</p>
              <div className="service-detail-actions">
                <Link href="/contact" className="service-detail-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--solensa-platinum)]">Discuss a mobile need <ArrowUpRight size={16} aria-hidden="true" /></Link>
                <Link href="#mobile-development-catalogue" className="service-detail-secondary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--solensa-platinum)]">Explore the catalogue <ArrowRight size={15} aria-hidden="true" /></Link>
              </div>
              <MarketAvailabilityNotice categoryId="mobile-application-development" />
            </div>
            <ServiceFluidFrame scene={4} number="05" title={categoryTitle} />
          </div>
          <dl className="service-detail-facts">
            <div><dt>Catalogue services</dt><dd>15 existing entries</dd></div>
            <div><dt>Platforms</dt><dd>Verified per project</dd></div>
            <div><dt>Engineering scope</dt><dd>Defined from requirements</dd></div>
            <div><dt>Availability</dt><dd>Varies by market</dd></div>
          </dl>
        </div>
      </section>

      <section className="service-page-light py-20 lg:py-28">
        <div className="container-main grid gap-10 lg:grid-cols-[.72fr_1.28fr]">
          <div><p className="site-eyebrow">THE MOBILE CONTEXT</p><h2>Connect the product, its users and the systems around it.</h2></div>
          <div className="max-w-3xl text-base leading-7 text-black/70">
            <p>Mobile work can begin with a platform requirement, a business workflow, an application experience or a product that needs to change. Device behavior, connectivity, identity, data and release ownership can all shape the engineering boundary.</p>
            <p className="mt-5">The catalogue keeps these service entries distinct to help clarify the starting question. It does not establish a default framework, standard delivery package, supported integration or operational commitment.</p>
          </div>
        </div>
      </section>

      <section id="mobile-development-catalogue" className="service-page-dark py-20 lg:py-28">
        <div className="container-main">
          <header className="service-section-heading">
            <div><p className="site-eyebrow">15 CATALOGUE SERVICES / 3 GROUPS</p><h2>Find the mobile question closest to your need.</h2></div>
            <p>Groups organize the existing catalogue. Confirm each service&apos;s exact scope, technologies, responsibilities and availability for the project.</p>
          </header>
          <MobileApplicationServiceList items={items} />
        </div>
      </section>

      <section className="service-page-light py-20 lg:py-28">
        <div className="container-main">
          <header className="service-section-heading"><div><p className="site-eyebrow">WHERE TO BEGIN</p><h2>Choose by the decision in front of you.</h2></div><p>This guide points to catalogue groups; it does not commit to a platform or define a delivery package.</p></header>
          <ol className="mob-selection-guide">
            {selectionGuide.map((entry, index) => (
              <li key={entry.need}>
                <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                <div><h3>{entry.need}</h3><p>{entry.note}</p></div>
                <a href={`#mob-group-${entry.group}`} aria-label={`See ${mobileApplicationGroups[entry.group - 1].title}`}>{mobileApplicationGroups[entry.group - 1].title}<ArrowUpRight size={16} aria-hidden="true" /></a>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="service-page-dark py-20 lg:py-28">
        <div className="container-main grid gap-10 lg:grid-cols-[.7fr_1.3fr]">
          <div><p className="site-eyebrow">ENGINEERING AND RESPONSIBILITY</p><h2>Make product, security and operating boundaries visible.</h2></div>
          <div className="grid gap-7 sm:grid-cols-2">
            <article className="mob-scope-card"><h3>Platform and device fit</h3><p>Set target platforms, device and OS coverage, required features, accessibility and connectivity expectations.</p></article>
            <article className="mob-scope-card"><h3>Data and integration</h3><p>Identify APIs, identity, data ownership, synchronization and third-party dependencies for technical review.</p></article>
            <article className="mob-scope-card"><h3>Security and quality</h3><p>Agree data handling, permissions, test evidence, acceptance criteria and release decision owners.</p></article>
            <article className="mob-scope-card"><h3>Client and lifecycle inputs</h3><p>Confirm requirements, system access, product reviewers, release accounts and ongoing application ownership.</p></article>
          </div>
        </div>
      </section>

      <section className="service-page-light py-20 lg:py-28">
        <div className="container-main">
          <header className="service-section-heading"><div><p className="site-eyebrow">NATIVE OR CROSS-PLATFORM</p><h2>Choose an approach after the requirements are known.</h2></div><p>Neither approach is a universal default. Platform needs and verified delivery capability should guide the decision.</p></header>
          <div className="mob-decision-grid">
            <article><span>01 / PLATFORM-SPECIFIC</span><h3>Native approach</h3><p>Consider platform-specific work when device features, platform behavior or distinct user needs materially shape the application. Confirm separate platform scope and lifecycle ownership.</p></article>
            <article><span>02 / SHARED APPROACH</span><h3>Cross-platform approach</h3><p>Consider shared implementation when common workflows and product requirements can be served appropriately. Identify exceptions, native dependencies and platform-parity testing.</p></article>
            <article><span>03 / FRAMEWORK REVIEW</span><h3>Named framework</h3><p>Flutter and React Native have separate catalogue entries. Their current support, versions, package constraints and suitability still require technical verification.</p></article>
          </div>
        </div>
      </section>

      <section className="service-page-dark py-20 lg:py-28">
        <div className="container-main">
          <header className="service-section-heading"><div><p className="site-eyebrow">RELATED CATEGORIES</p><h2>Connect mobile work to the wider system.</h2></div><p>Related categories may address neighboring engineering boundaries; confirm the exact service needed for a project.</p></header>
          <div className="mob-related-grid">
            <Link href="/services/software-development/"><span>Software Development <ArrowUpRight size={16} aria-hidden="true" /></span><p>Application architecture, backend work, APIs and software quality topics.</p></Link>
            <Link href="/services/website-development/"><span>Website Development <ArrowUpRight size={16} aria-hidden="true" /></span><p>Browser-based websites, portals and responsive experiences.</p></Link>
            <Link href="/services/cloud-infrastructure/"><span>Cloud &amp; Digital Infrastructure <ArrowUpRight size={16} aria-hidden="true" /></span><p>Infrastructure, deployment and system integration questions.</p></Link>
          </div>
        </div>
      </section>

      <section className="service-page-cta py-16"><div className="container-main flex flex-wrap items-center justify-between gap-8"><div><p className="site-eyebrow">START WITH THE PRODUCT NEED</p><h2>Tell us what the mobile experience needs to support.</h2></div><Link href="/contact" className="service-detail-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--solensa-platinum)]">Contact Solensa <ArrowUpRight size={16} aria-hidden="true" /></Link></div></section>
    </main>
  );
}

export function MobileApplicationServicePage({ item }: { item: CatalogItem }) {
  const content = mobileApplicationServiceBySlug[item.slug];
  if (!content) return null;
  const serviceNumber = Number(content.id.slice(-3));
  const scene = (serviceNumber - 1) % 8;
  const related = content.related.map((entry) => {
    const target = services.find((candidate) => candidate.slug === entry.slug && candidate.title === entry.title);
    return target ? { ...entry, href: canonicalServicePath(target) } : null;
  }).filter((entry): entry is NonNullable<typeof entry> => Boolean(entry));
  const canonical = `https://solensaenterprise.com/services/mobile-application-development/${item.slug}`;
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: item.title,
    description: content.seoDescription,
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
      { "@type": "ListItem", position: 3, name: categoryTitle, item: "https://solensaenterprise.com/services/mobile-application-development" },
      { "@type": "ListItem", position: 4, name: item.title, item: canonical },
    ],
  };

  return (
    <main className="mob-category-page bg-[var(--solensa-obsidian)] text-[var(--solensa-white)]">
      <StructuredData data={serviceSchema} />
      <StructuredData data={breadcrumbSchema} />
      <section className="service-detail-hero relative overflow-hidden">
        <div className="container-main relative">
          <nav aria-label="Breadcrumb" className="service-detail-breadcrumb flex flex-wrap gap-3 text-xs text-[#B8BEC1]/75">
            <Link href="/" className="hover:text-white">Home</Link><span aria-hidden="true">/</span>
            <Link href="/services" className="hover:text-white">Services</Link><span aria-hidden="true">/</span>
            <Link href="/services/mobile-application-development" className="hover:text-white">{categoryTitle}</Link><span aria-hidden="true">/</span>
            <span aria-current="page" className="text-white">{item.title}</span>
          </nav>
          <div className="service-detail-hero-grid">
            <div className="service-detail-copy">
              <p className="site-eyebrow mb-5 text-[#B8BEC1]">MOBILE APPLICATION DEVELOPMENT / SERVICE {String(serviceNumber).padStart(2, "0")}</p>
              <h1 className="display">{item.title}</h1>
              <p>{content.positioning}</p>
              <div className="service-detail-actions">
                <Link href="/contact" className="service-detail-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--solensa-platinum)]">Discuss this mobile need <ArrowUpRight size={16} aria-hidden="true" /></Link>
                <Link href="#mobile-service-scope" className="service-detail-secondary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--solensa-platinum)]">Explore scope <ArrowRight size={15} aria-hidden="true" /></Link>
              </div>
              <MarketAvailabilityNotice categoryId="mobile-application-development" serviceId={item.slug} />
            </div>
            <ServiceFluidFrame scene={scene} number={String(scene + 1).padStart(2, "0")} title={item.title} />
          </div>
          <dl className="service-detail-facts"><div><dt>Catalogue service</dt><dd>{item.title}</dd></div><div><dt>Category</dt><dd>{categoryTitle}</dd></div><div><dt>Technical scope</dt><dd>Verified per project</dd></div><div><dt>Availability</dt><dd>Varies by market</dd></div></dl>
        </div>
      </section>

      <section className="service-page-light py-20 lg:py-28">
        <div className="container-main grid gap-10 lg:grid-cols-[.75fr_1.25fr]">
          <div><p className="site-eyebrow">THE REQUIREMENT</p><h2>{content.problem}</h2><p className="mt-5 text-sm leading-7 text-black/65">The business status reflects a company-wide owner statement. It does not confirm this service&apos;s detailed scope, technical delivery or publication approval.</p></div>
          <div><p className="site-eyebrow">WHY THE DECISION MATTERS</p><p className="mt-4 text-xl leading-8 text-black/75">{content.significance}</p><p className="mt-6 max-w-3xl leading-7 text-black/70">{content.explanation}</p><div className="mob-catalogue-description mt-8"><span>Existing catalogue description</span><p>{item.description}</p></div></div>
        </div>
      </section>

      <section id="mobile-service-scope" className="service-page-dark py-20 lg:py-28">
        <div className="container-main">
          <header className="service-section-heading"><div><p className="site-eyebrow">POTENTIAL SCOPE AREAS</p><h2>{content.scopeHeading}</h2></div><p>{content.scopeIntro}</p></header>
          <div className="mob-detail-grid">{content.scopeAreas.map((area, index) => <article key={area.title}><span>{String(index + 1).padStart(2, "0")}</span><h3>{area.title}</h3><p>{area.detail}</p></article>)}</div>
        </div>
      </section>

      <section className="service-page-light py-20 lg:py-28">
        <div className="container-main">
          <header className="service-section-heading"><div><p className="site-eyebrow">TECHNICAL CONSIDERATIONS</p><h2>{content.engineeringHeading}</h2></div><p>These are questions to resolve with product and technical owners, not claims of a standard Solensa stack.</p></header>
          <div className="mob-technical-grid">{content.engineeringConsiderations.map((entry) => <article key={entry.title}><h3>{entry.title}</h3><p>{entry.detail}</p></article>)}</div>
        </div>
      </section>

      <section className="service-page-dark py-20">
        <div className="container-main grid gap-12 lg:grid-cols-2">
          <div><p className="site-eyebrow">POTENTIAL DELIVERABLES</p><h2 className="mt-3 text-3xl">Potential outputs for {item.title}.</h2><p className="mt-4 max-w-xl text-sm leading-7 text-white/65">These are possible outputs for discussion, not guaranteed or standard deliverables.</p><ul className="mob-bullet-list">{content.potentialDeliverables.map((entry) => <li key={entry}>{entry}</li>)}</ul></div>
          <div><p className="site-eyebrow">CLIENT INPUTS</p><h2 className="mt-3 text-3xl">Client inputs for {item.title}.</h2><ul className="mob-bullet-list">{content.clientInputs.map((entry) => <li key={entry}>{entry}</li>)}</ul></div>
        </div>
      </section>

      <section className="service-page-light py-20">
        <div className="container-main"><header className="service-section-heading"><div><p className="site-eyebrow">ILLUSTRATIVE BUSINESS CONTEXTS</p><h2>When {item.title} may be relevant.</h2></div><p>These are examples of contexts, not Solensa client engagements or case studies.</p></header><ol className="mob-context-list">{content.contexts.map((entry, index) => <li key={entry}><span>{String(index + 1).padStart(2, "0")}</span><p>{entry}</p></li>)}</ol></div>
      </section>

      <section className="service-page-dark py-20">
        <div className="container-main"><header className="service-section-heading"><div><p className="site-eyebrow">RELATED SERVICES</p><h2>Related services to consider.</h2></div><p>Related entries may share dependencies but represent separate catalogue questions.</p></header><div className="mob-related-grid">{related.map((entry) => <Link key={entry.href} href={entry.href}><span>{entry.title}<ArrowUpRight size={16} aria-hidden="true" /></span><p>{entry.distinction}</p></Link>)}</div></div>
      </section>

      <section className="service-page-light py-20">
        <div className="container-main grid gap-8 lg:grid-cols-[.7fr_1.3fr]"><div><p className="site-eyebrow">ENGAGEMENT AND SCOPE</p><h2>Plan the {item.title} engagement.</h2></div><div className="mob-engagement-copy"><p>{content.engagement}</p><p>Commercial availability and project fit depend on client, market and project requirements. Confirm delivery roles, exclusions, timing and ongoing support separately.</p></div></div>
      </section>

      <section className="service-page-dark py-20"><div className="container-main"><header className="service-section-heading"><div><p className="site-eyebrow">QUESTIONS</p><h2>Questions about {item.title}.</h2></div><p>Answers reflect the current catalogue and open verification gates.</p></header><div className="mob-faq">{content.faqs.map((faq) => <details key={faq.question}><summary>{faq.question}<span aria-hidden="true">+</span></summary><p>{faq.answer}</p></details>)}</div></div></section>

      <section className="service-page-cta py-16"><div className="container-main flex flex-wrap items-center justify-between gap-8"><div><p className="site-eyebrow">START WITH THE REQUIREMENT</p><h2>Discuss {item.title} with Solensa.</h2></div><Link href="/contact" className="service-detail-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--solensa-platinum)]">Contact Solensa <ArrowUpRight size={16} aria-hidden="true" /></Link></div></section>
    </main>
  );
}
