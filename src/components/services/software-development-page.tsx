import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { MarketAvailabilityNotice } from "@/components/market-availability-notice";
import { ServiceFluidFrame } from "@/components/services/service-fluid-frame";
import { SoftwareDevelopmentServiceList } from "@/components/services/software-development-service-list";
import type { CatalogItem } from "@/lib/catalog";
import { softwareDevelopmentGroups, softwareDevelopmentServiceBySlug } from "@/lib/software-development-content";

const categoryTitle = "Software Development";

const selectionGuide = [
  { need: "Shape an application around a product or business process", group: 1, note: "Start with users, workflows, the current software landscape and product requirements." },
  { need: "Resolve architecture, data or application-layer questions", group: 2, note: "Identify the technical decision or component that needs a defined boundary." },
  { need: "Connect systems or change software already in use", group: 3, note: "Map existing owners, interfaces, dependencies and transition constraints." },
  { need: "Verify software or define ongoing lifecycle work", group: 4, note: "Separate testing evidence from maintenance and support responsibilities." },
] as const;

function StructuredData({ data }: { data: Record<string, unknown> }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

export function SoftwareDevelopmentCategoryPage({ items }: { items: CatalogItem[] }) {
  const categorySchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Software Development Services | Solensa Enterprise",
    description: "Explore 21 Software Development catalogue services covering applications, architecture, integration, modernization, testing and software lifecycle needs.",
    url: "https://solensaenterprise.com/services/software-development",
    isPartOf: { "@type": "WebSite", name: "Solensa Enterprise", url: "https://solensaenterprise.com" },
  };

  return (
    <main className="swd-category-page bg-[var(--solensa-obsidian)] text-[var(--solensa-white)]">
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
              <p className="site-eyebrow mb-5 text-[#B8BEC1]">SERVICES / SOFTWARE DEVELOPMENT</p>
              <h1 className="display">Software shaped around real requirements.</h1>
              <p>Explore 21 software-development service areas, from application engineering and architecture to integration, modernization, testing and lifecycle work. Define the product or operational need first, then confirm technical scope and responsibilities.</p>
              <div className="service-detail-actions">
                <Link href="/contact" className="service-detail-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--solensa-platinum)]">Discuss a software need <ArrowUpRight size={16} aria-hidden="true" /></Link>
                <Link href="#software-development-catalogue" className="service-detail-secondary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--solensa-platinum)]">Explore the catalogue <ArrowRight size={15} aria-hidden="true" /></Link>
              </div>
              <MarketAvailabilityNotice categoryId="software-development" />
            </div>
            <ServiceFluidFrame scene={3} number="03" title={categoryTitle} />
          </div>
          <dl className="service-detail-facts">
            <div><dt>Catalogue services</dt><dd>21 existing entries</dd></div>
            <div><dt>Engineering scope</dt><dd>Defined from requirements</dd></div>
            <div><dt>Technology</dt><dd>Verified per project</dd></div>
            <div><dt>Availability</dt><dd>Varies by market</dd></div>
          </dl>
        </div>
      </section>

      <section className="service-page-light py-20 lg:py-28">
        <div className="container-main grid gap-10 lg:grid-cols-[.72fr_1.28fr]">
          <div><p className="site-eyebrow">THE ENGINEERING CONTEXT</p><h2>Start from the software requirement and its operating setting.</h2></div>
          <div className="max-w-3xl text-base leading-7 text-black/70">
            <p>Software projects can begin with a new product, a specific application layer, a system connection or a need to change software already in use. Each starting point carries different technical and organizational questions.</p>
            <p className="mt-5">The catalogue keeps these service areas distinct so a conversation can begin with the actual requirement. It does not establish a standard end-to-end package, supported technology stack or operating commitment.</p>
          </div>
        </div>
      </section>

      <section id="software-development-catalogue" className="service-page-dark py-20 lg:py-28">
        <div className="container-main">
          <header className="service-section-heading">
            <div><p className="site-eyebrow">21 CATALOGUE SERVICES / 4 GROUPS</p><h2>Find the software question closest to your need.</h2></div>
            <p>Groups are navigation aids based on the catalogue subjects. Confirm each service&apos;s requirements, technologies, responsibilities and availability for the project.</p>
          </header>
          <SoftwareDevelopmentServiceList items={items} />
        </div>
      </section>

      <section className="service-page-light py-20 lg:py-28">
        <div className="container-main">
          <header className="service-section-heading"><div><p className="site-eyebrow">WHERE TO BEGIN</p><h2>Choose by the work that needs a decision.</h2></div><p>This guide points to related catalogue groups. It does not define delivery scope or availability.</p></header>
          <ol className="swd-selection-guide">{selectionGuide.map((entry, index) => <li key={entry.need}><span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span><div><h3>{entry.need}</h3><p>{entry.note}</p></div><a href={`#swd-group-${entry.group}`} aria-label={`See ${softwareDevelopmentGroups[entry.group - 1].title}`}>{softwareDevelopmentGroups[entry.group - 1].title}<ArrowUpRight size={16} aria-hidden="true" /></a></li>)}</ol>
        </div>
      </section>

      <section className="service-page-dark py-20 lg:py-28">
        <div className="container-main grid gap-10 lg:grid-cols-[.7fr_1.3fr]">
          <div><p className="site-eyebrow">SCOPE AND RESPONSIBILITY</p><h2>Separate the engineering question from the delivery assumptions.</h2></div>
          <div className="grid gap-7 sm:grid-cols-2">
            <article className="swd-scope-card"><h3>Requirement and fit</h3><p>Describe users, workflows, constraints and the reason existing software does not meet the need.</p></article>
            <article className="swd-scope-card"><h3>Technical verification</h3><p>Confirm environments, interfaces, data, security, performance and testing expectations with accountable technical owners.</p></article>
            <article className="swd-scope-card"><h3>Agreed outputs</h3><p>The current fact packs do not establish standard deliverables. Define acceptance evidence and exclusions for each engagement.</p></article>
            <article className="swd-scope-card"><h3>Client and operating owners</h3><p>Agree who provides access and information, approves decisions, accepts releases and owns ongoing operation.</p></article>
          </div>
        </div>
      </section>

      <section className="service-page-cta py-16"><div className="container-main flex flex-wrap items-center justify-between gap-8"><div><p className="site-eyebrow">START WITH THE REQUIREMENT</p><h2>Tell us what the software needs to support.</h2></div><Link href="/contact" className="service-detail-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--solensa-platinum)]">Contact Solensa <ArrowUpRight size={16} aria-hidden="true" /></Link></div></section>
    </main>
  );
}

export function SoftwareDevelopmentServicePage({ item }: { item: CatalogItem }) {
  const content = softwareDevelopmentServiceBySlug[item.slug];
  if (!content) return null;
  const number = Number(content.id.slice(-3));
  const scene = (number - 1) % 8;
  const related = content.related.map((entry) => ({ ...entry, item: softwareDevelopmentServiceBySlug[entry.slug] })).filter((entry) => entry.item);
  const canonical = `https://solensaenterprise.com/services/software-development/${item.slug}`;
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
      { "@type": "ListItem", position: 3, name: categoryTitle, item: "https://solensaenterprise.com/services/software-development" },
      { "@type": "ListItem", position: 4, name: item.title, item: canonical },
    ],
  };

  return (
    <main className="swd-category-page bg-[var(--solensa-obsidian)] text-[var(--solensa-white)]">
      <StructuredData data={serviceSchema} />
      <StructuredData data={breadcrumbSchema} />
      <section className="service-detail-hero relative overflow-hidden">
        <div className="container-main relative">
          <nav aria-label="Breadcrumb" className="service-detail-breadcrumb flex flex-wrap gap-3 text-xs text-[#B8BEC1]/75">
            <Link href="/" className="hover:text-white">Home</Link><span aria-hidden="true">/</span>
            <Link href="/services" className="hover:text-white">Services</Link><span aria-hidden="true">/</span>
            <Link href="/services/software-development" className="hover:text-white">{categoryTitle}</Link><span aria-hidden="true">/</span>
            <span aria-current="page" className="text-white">{item.title}</span>
          </nav>
          <div className="service-detail-hero-grid">
            <div className="service-detail-copy">
              <p className="site-eyebrow mb-5 text-[#B8BEC1]">SOFTWARE DEVELOPMENT / SERVICE {String(number).padStart(2, "0")}</p>
              <h1 className="display">{item.title}</h1>
              <p>{content.positioning}</p>
              <div className="service-detail-actions">
                <Link href="/contact" className="service-detail-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--solensa-platinum)]">Discuss this software need <ArrowUpRight size={16} aria-hidden="true" /></Link>
                <Link href="#swd-service-scope" className="service-detail-secondary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--solensa-platinum)]">Explore scope <ArrowRight size={15} aria-hidden="true" /></Link>
              </div>
              <MarketAvailabilityNotice categoryId="software-development" serviceId={item.slug} />
            </div>
            <ServiceFluidFrame scene={scene} number={String(scene + 1).padStart(2, "0")} title={item.title} />
          </div>
          <dl className="service-detail-facts"><div><dt>Catalogue service</dt><dd>{item.title}</dd></div><div><dt>Category</dt><dd>{categoryTitle}</dd></div><div><dt>Technical scope</dt><dd>Verified per project</dd></div><div><dt>Availability</dt><dd>Varies by market</dd></div></dl>
        </div>
      </section>

      <section className="service-page-light py-20 lg:py-28"><div className="container-main grid gap-10 lg:grid-cols-[.75fr_1.25fr]"><div><p className="site-eyebrow">THE REQUIREMENT</p><h2>{content.problem}</h2><p className="mt-5 text-sm leading-7 text-black/65">The service business status comes from the company-wide owner statement. Detailed scope and delivery responsibilities remain to be confirmed.</p></div><div><p className="site-eyebrow">POSITIONING</p><p className="mt-4 text-xl leading-8 text-black/75">{content.why}</p><div className="swd-catalogue-description mt-8"><span>Existing catalogue description</span><p>{item.description}</p></div></div></div></section>

      <section id="swd-service-scope" className="service-page-dark py-20 lg:py-28"><div className="container-main"><header className="service-section-heading"><div><p className="site-eyebrow">POTENTIAL SCOPE AREAS</p><h2>{content.scopeHeading}</h2></div><p>{content.scopeIntro}</p></header><div className="swd-detail-grid">{content.scopeAreas.map((area, index) => <article key={area.title}><span>{String(index + 1).padStart(2, "0")}</span><h3>{area.title}</h3><p>{area.detail}</p></article>)}</div></div></section>

      <section className="service-page-light py-20 lg:py-28"><div className="container-main"><header className="service-section-heading"><div><p className="site-eyebrow">ENGINEERING CONSIDERATIONS</p><h2>Set technical questions against the actual system.</h2></div><p>These items guide project scoping. They do not confirm a supported technology, implementation method or delivery commitment.</p></header><div className="swd-engineering-grid">{content.engineeringQuestions.map((entry) => <article key={entry.title}><h3>{entry.title}</h3><p>{entry.detail}</p></article>)}</div></div></section>

      <section className="service-page-dark py-20"><div className="container-main grid gap-12 lg:grid-cols-2"><article><p className="site-eyebrow">POTENTIAL OUTPUTS</p><h2 className="mt-3 text-3xl">Agree what the engagement should produce.</h2><p className="mt-5 max-w-xl text-sm leading-7 text-white/70">The available service record does not establish standard deliverables. Confirm requested outputs, acceptance evidence and exclusions in the project scope.</p></article><article><p className="site-eyebrow">CLIENT INPUTS AND OWNERSHIP</p><h2 className="mt-3 text-3xl">Name the people behind the decisions.</h2><p className="mt-5 max-w-xl text-sm leading-7 text-white/70">Identify who supplies requirements and access, validates technical and business decisions, approves releases and owns ongoing operation. No standard responsibility model is established.</p></article></div></section>

      <section className="service-page-light py-20"><div className="container-main"><header className="service-section-heading"><div><p className="site-eyebrow">ILLUSTRATIVE PROJECT CONTEXTS</p><h2>When this software question may come up.</h2></div><p>These are hypothetical examples for orientation. They do not describe client projects or established sector experience.</p></header><ul className="swd-context-list">{content.contexts.map((context, index) => <li key={context}><span>{String(index + 1).padStart(2, "0")}</span><p>{context}</p></li>)}</ul></div></section>

      <section className="service-page-dark py-20"><div className="container-main"><header className="service-section-heading"><div><p className="site-eyebrow">RELATED SERVICES</p><h2>Keep neighboring engineering questions distinct.</h2></div><p>These links compare catalogue topics. They do not establish shared delivery scope or contractual boundaries.</p></header><div className="swd-related-grid">{related.map(({ slug, title, distinction }) => <Link key={slug} href={`/services/software-development/${slug}`}><span>{title}<ArrowUpRight size={17} aria-hidden="true" /></span><p>{distinction}</p></Link>)}</div></div></section>

      <section className="service-page-light py-20"><div className="container-main grid gap-10 lg:grid-cols-[.7fr_1.3fr]"><div><p className="site-eyebrow">SCOPE THE ENGAGEMENT</p><h2>Make the technical and delivery boundaries clear.</h2></div><div className="swd-engagement-copy"><p>Start with the business need, current systems, users and constraints. Identify the technical questions, access prerequisites, acceptance evidence and decisions that need owners.</p><p>Development, configuration, integration, migration, testing, deployment, maintenance and support are separate scope questions. Agree each requested activity and its responsibilities before work begins.</p></div></div></section>

      <section className="service-page-dark py-20"><div className="container-main grid gap-10 lg:grid-cols-[.7fr_1.3fr]"><div><p className="site-eyebrow">QUESTIONS</p><h2>Frequently asked questions.</h2></div><div className="swd-faq">{content.faqs.map((faq) => <details key={faq.question}><summary>{faq.question}<span aria-hidden="true">+</span></summary><p>{faq.answer}</p></details>)}</div></div></section>

      <section className="service-page-cta py-16"><div className="container-main flex flex-wrap items-center justify-between gap-8"><div><p className="site-eyebrow">START A CONVERSATION</p><h2>Discuss {item.title} with Solensa.</h2></div><Link href="/contact" className="service-detail-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--solensa-platinum)]">Contact Solensa <ArrowUpRight size={16} aria-hidden="true" /></Link></div></section>
    </main>
  );
}
