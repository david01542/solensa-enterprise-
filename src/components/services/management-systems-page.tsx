import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { MarketAvailabilityNotice } from "@/components/market-availability-notice";
import { ServiceFluidFrame } from "@/components/services/service-fluid-frame";
import { ManagementSystemsServiceList } from "@/components/services/management-systems-service-list";
import type { CatalogItem } from "@/lib/catalog";
import { managementSystemsGroups, managementSystemsServiceBySlug } from "@/lib/management-systems-content";

const categoryTitle = "Management Systems & Enterprise Solutions";

const selectionGuide = [
  { need: "Connect several core business domains", group: 1, note: "Compare enterprise, customer, workforce and finance system needs." },
  { need: "Coordinate projects, workflows or physical operations", group: 2, note: "Start with the work, stock, locations or assets involved." },
  { need: "Organize information, content, service or learning", group: 3, note: "Clarify the information and user context first." },
  { need: "Address an education, healthcare or tailored process context", group: 4, note: "Identify the responsible business and technical reviewers." },
] as const;

export function ManagementSystemsCategoryPage({ items }: { items: CatalogItem[] }) {
  return (
    <main className="mse-category-page bg-[var(--solensa-obsidian)] text-[var(--solensa-white)]">
      <section className="service-detail-hero service-category-hero relative overflow-hidden">
        <div className="container-main relative">
          <nav aria-label="Breadcrumb" className="service-detail-breadcrumb flex flex-wrap gap-3 text-xs text-[#B8BEC1]/75">
            <Link href="/" className="hover:text-white">Home</Link><span aria-hidden="true">/</span>
            <Link href="/services" className="hover:text-white">Services</Link><span aria-hidden="true">/</span>
            <span aria-current="page" className="text-white">{categoryTitle}</span>
          </nav>
          <div className="service-detail-hero-grid">
            <div className="service-detail-copy">
              <p className="site-eyebrow mb-5 text-[#B8BEC1]">SERVICES / MANAGEMENT SYSTEMS</p>
              <h1 className="display">Systems for the way your organization works.</h1>
              <p>Explore 22 management-system service areas across enterprise administration, operations, information and sector contexts. Start with the business need; confirm the technical and commercial scope for your project.</p>
              <div className="service-detail-actions">
                <Link href="/contact" className="service-detail-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--solensa-platinum)]">Discuss a system need <ArrowUpRight size={16} aria-hidden="true" /></Link>
                <Link href="#management-systems-catalogue" className="service-detail-secondary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--solensa-platinum)]">Explore the catalogue <ArrowRight size={15} aria-hidden="true" /></Link>
              </div>
              <MarketAvailabilityNotice categoryId="management-systems" />
            </div>
            <ServiceFluidFrame scene={1} number="02" title={categoryTitle} />
          </div>
          <dl className="service-detail-facts">
            <div><dt>Catalogue services</dt><dd>22 existing entries</dd></div>
            <div><dt>Scope</dt><dd>Defined from requirements</dd></div>
            <div><dt>Technology</dt><dd>Verified per project</dd></div>
            <div><dt>Availability</dt><dd>Varies by market</dd></div>
          </dl>
        </div>
      </section>

      <section className="service-page-light py-20 lg:py-28">
        <div className="container-main grid gap-10 lg:grid-cols-[.72fr_1.28fr]">
          <div><p className="site-eyebrow">THE SYSTEMS QUESTION</p><h2>Bring processes, information and ownership into view.</h2></div>
          <div className="max-w-3xl text-base leading-7 text-black/70">
            <p>Organizations often manage work across separate tools, records and teams. A useful system discussion starts by understanding the operating context and the decisions the system should support.</p>
            <p className="mt-5">The catalogue spans distinct service areas. A finance-system question, a warehouse workflow and a document-governance need are not the same project; related work should be connected only where requirements and owners call for it.</p>
          </div>
        </div>
      </section>

      <section id="management-systems-catalogue" className="service-page-dark py-20 lg:py-28">
        <div className="container-main">
          <header className="service-section-heading">
            <div><p className="site-eyebrow">22 CATALOGUE SERVICES / 4 GROUPS</p><h2>Find the system question closest to yours.</h2></div>
            <p>Groups are navigation aids based on the catalogue subjects, not technical packages. Confirm each service’s requirements, responsibilities and availability individually.</p>
          </header>
          <ManagementSystemsServiceList items={items} />
        </div>
      </section>

      <section className="service-page-light py-20 lg:py-28">
        <div className="container-main">
          <header className="service-section-heading"><div><p className="site-eyebrow">WHERE TO BEGIN</p><h2>Start with the work you need to understand.</h2></div><p>This guide points to existing service groups. It does not decide whether a service is available in your market or establish a delivery commitment.</p></header>
          <ol className="mse-selection-guide">{selectionGuide.map((entry, index) => <li key={entry.need}><span>{String(index + 1).padStart(2, "0")}</span><div><h3>{entry.need}</h3><p>{entry.note}</p></div><a href={`#mse-group-${entry.group}`} aria-label={`See ${managementSystemsGroups[entry.group - 1].title}`}>{managementSystemsGroups[entry.group - 1].title}<ArrowUpRight size={16} aria-hidden="true" /></a></li>)}</ol>
        </div>
      </section>

      <section className="service-page-dark py-20 lg:py-28">
        <div className="container-main grid gap-10 lg:grid-cols-[.7fr_1.3fr]">
          <div><p className="site-eyebrow">SCOPE AND RESPONSIBILITY</p><h2>Define what the system must do and who owns each decision.</h2></div>
          <div className="grid gap-7 sm:grid-cols-2">
            <article className="mse-scope-card"><h3>Operating requirements</h3><p>Describe users, workflows, information, exceptions and decision needs before discussing a solution.</p></article>
            <article className="mse-scope-card"><h3>Technical verification</h3><p>Confirm products, interfaces, hosting, data, security and deployment responsibilities with the relevant owners.</p></article>
            <article className="mse-scope-card"><h3>Agreed outputs</h3><p>The current fact packs do not establish standard deliverables. Record accepted outputs and criteria in each engagement.</p></article>
            <article className="mse-scope-card"><h3>Operating ownership</h3><p>Agree who supplies access and information, approves decisions, operates the system and handles future changes.</p></article>
          </div>
        </div>
      </section>

      <section className="service-page-cta py-16"><div className="container-main flex flex-wrap items-center justify-between gap-8"><div><p className="site-eyebrow">START WITH THE CONTEXT</p><h2>Tell us what your systems need to support.</h2></div><Link href="/contact" className="service-detail-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--solensa-platinum)]">Contact Solensa <ArrowUpRight size={16} aria-hidden="true" /></Link></div></section>
    </main>
  );
}

export function ManagementSystemsServicePage({ item }: { item: CatalogItem }) {
  const content = managementSystemsServiceBySlug[item.slug];
  if (!content) return null;
  const number = Number(content.id.slice(-3));
  const scene = (number - 1) % 8;
  const related = content.related.map((entry) => ({ ...entry, item: managementSystemsServiceBySlug[entry.slug] })).filter((entry) => entry.item);

  return (
    <main className="mse-category-page bg-[var(--solensa-obsidian)] text-[var(--solensa-white)]">
      <section className="service-detail-hero relative overflow-hidden">
        <div className="container-main relative">
          <nav aria-label="Breadcrumb" className="service-detail-breadcrumb flex flex-wrap gap-3 text-xs text-[#B8BEC1]/75">
            <Link href="/" className="hover:text-white">Home</Link><span aria-hidden="true">/</span>
            <Link href="/services" className="hover:text-white">Services</Link><span aria-hidden="true">/</span>
            <Link href="/services/management-systems" className="hover:text-white">{categoryTitle}</Link><span aria-hidden="true">/</span>
            <span aria-current="page" className="text-white">{item.title}</span>
          </nav>
          <div className="service-detail-hero-grid">
            <div className="service-detail-copy">
              <p className="site-eyebrow mb-5 text-[#B8BEC1]">MANAGEMENT SYSTEMS / SERVICE {String(number).padStart(2, "0")}</p>
              <h1 className="display">{item.title}</h1>
              <p>{content.positioning}</p>
              <div className="service-detail-actions">
                <Link href="/contact" className="service-detail-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--solensa-platinum)]">Discuss this system need <ArrowUpRight size={16} aria-hidden="true" /></Link>
                <Link href="#mse-service-scope" className="service-detail-secondary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--solensa-platinum)]">Explore scope <ArrowRight size={15} aria-hidden="true" /></Link>
              </div>
              <MarketAvailabilityNotice categoryId="management-systems" serviceId={item.slug} />
            </div>
            <ServiceFluidFrame scene={scene} number={String(scene + 1).padStart(2, "0")} title={item.title} />
          </div>
          <dl className="service-detail-facts"><div><dt>Catalogue service</dt><dd>{item.title}</dd></div><div><dt>Category</dt><dd>{categoryTitle}</dd></div><div><dt>Technical scope</dt><dd>Verified per project</dd></div><div><dt>Availability</dt><dd>Varies by market</dd></div></dl>
        </div>
      </section>

      <section className="service-page-light py-20 lg:py-28"><div className="container-main grid gap-10 lg:grid-cols-[.75fr_1.25fr]"><div><p className="site-eyebrow">THE BUSINESS NEED</p><h2>Understand the pressure around the system.</h2><p className="mse-problem-copy mt-5">{content.problem}</p></div><div><p className="text-lg leading-8 text-black/75">{content.whyItMatters}</p><p className="mse-source-note mt-6">The business-offer status is based on Solensa&apos;s company-wide owner statement. The detailed service scope and delivery model remain to be confirmed.</p></div></div></section>

      <section id="mse-service-scope" className="service-page-dark py-20 lg:py-28"><div className="container-main"><header className="service-section-heading"><div><p className="site-eyebrow">SERVICE REQUIREMENTS</p><h2>{content.scopeHeading}</h2></div><p>{content.scopeIntro}</p></header><div className="mse-detail-grid">{content.scopeAreas.map((area, index) => <article key={area.title}><span>{String(index + 1).padStart(2, "0")}</span><h3>{area.title}</h3><p>{area.detail}</p></article>)}</div></div></section>

      <section className="service-page-light py-20 lg:py-28"><div className="container-main"><header className="service-section-heading"><div><p className="site-eyebrow">TECHNICAL AND OPERATIONAL QUESTIONS</p><h2>Check the dependencies before choosing an approach.</h2></div><p>These are project-scoping considerations, not verified technical capabilities or delivery commitments.</p></header><div className="mse-consideration-grid">{content.considerations.map((entry) => <article key={entry.title}><h3>{entry.title}</h3><p>{entry.detail}</p></article>)}</div></div></section>

      <section className="service-page-dark py-20"><div className="container-main grid gap-12 lg:grid-cols-2"><article><p className="site-eyebrow">POTENTIAL OUTPUTS</p><h2 className="mt-3 text-3xl">Agree what the engagement should produce.</h2><p className="mt-5 max-w-xl text-sm leading-7 text-white/70">The current service record does not establish standard deliverables for this service. Confirm requested outputs, acceptance criteria and exclusions in the engagement scope.</p></article><article><p className="site-eyebrow">CLIENT INPUTS AND OWNERSHIP</p><h2 className="mt-3 text-3xl">Name the people behind the decisions.</h2><p className="mt-5 max-w-xl text-sm leading-7 text-white/70">Identify who provides process information and system access, validates business requirements, approves technical decisions and owns ongoing operation. These responsibilities are not standardized in the fact pack.</p></article></div></section>

      <section className="service-page-light py-20"><div className="container-main"><header className="service-section-heading"><div><p className="site-eyebrow">ILLUSTRATIVE CONTEXTS</p><h2>When this system question may come up.</h2></div><p>These situations are examples to help a visitor recognize a possible fit. They are not customer engagements, case studies or confirmed sector specializations.</p></header><ul className="mse-context-list">{content.contexts.map((context, index) => <li key={context}><span>{String(index + 1).padStart(2, "0")}</span><p>{context}</p></li>)}</ul></div></section>

      <section className="service-page-dark py-20"><div className="container-main"><header className="service-section-heading"><div><p className="site-eyebrow">RELATED SERVICES</p><h2>Keep neighboring system needs distinct.</h2></div><p>These links show useful points of comparison. They do not establish shared delivery scope or contractual boundaries.</p></header><div className="mse-related-grid">{related.map(({ slug, title, distinction }) => <Link key={slug} href={`/services/management-systems/${slug}`}><span>{title}<ArrowUpRight size={17} aria-hidden="true" /></span><p>{distinction}</p></Link>)}</div></div></section>

      <section className="service-page-light py-20"><div className="container-main grid gap-10 lg:grid-cols-[.7fr_1.3fr]"><div><p className="site-eyebrow">SCOPE THE ENGAGEMENT</p><h2>Make the question, owners and limits clear.</h2></div><div className="mse-engagement-copy"><p>Start with the business need, the current systems and the people who use or govern them. Then identify technical dependencies, data boundaries and the decisions that need approval.</p><p>No implementation method, technology stack or support package is assumed here. The specific service, requested outputs, acceptance criteria, client inputs and ongoing ownership must be agreed before work begins.</p></div></div></section>

      <section className="service-page-dark py-20"><div className="container-main grid gap-10 lg:grid-cols-[.7fr_1.3fr]"><div><p className="site-eyebrow">QUESTIONS</p><h2>Frequently asked questions.</h2></div><div className="mse-faq">{content.faqs.map((faq) => <details key={faq.question}><summary>{faq.question}<span aria-hidden="true">+</span></summary><p>{faq.answer}</p></details>)}</div></div></section>

      <section className="service-page-cta py-16"><div className="container-main flex flex-wrap items-center justify-between gap-8"><div><p className="site-eyebrow">START A CONVERSATION</p><h2>Discuss {item.title} with Solensa.</h2></div><Link href="/contact" className="service-detail-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--solensa-platinum)]">Contact Solensa <ArrowUpRight size={16} aria-hidden="true" /></Link></div></section>
    </main>
  );
}
