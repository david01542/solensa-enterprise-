import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { MarketAvailabilityNotice } from "@/components/market-availability-notice";
import { ServiceFluidFrame } from "@/components/services/service-fluid-frame";
import { DigitalTransformationServiceList } from "@/components/services/digital-transformation-service-list";
import type { CatalogItem } from "@/lib/catalog";
import { digitalTransformationGroups, digitalTransformationServiceBySlug } from "@/lib/digital-transformation-content";

const categoryTitle = "Digital Transformation & Marketing";
const serviceOrder: Record<string, { scene: number; number: string }> = {
  "digital-marketing": { scene: 0, number: "01" },
  "search-engine-optimization-seo": { scene: 2, number: "02" },
  "technical-seo": { scene: 2, number: "03" },
  "content-strategy": { scene: 4, number: "04" },
  "digital-strategy-consulting": { scene: 6, number: "05" },
  "marketing-automation": { scene: 5, number: "06" },
  "business-process-optimization": { scene: 1, number: "07" },
};

const serviceDiscoveryGuide = [
  { need: "Planning channel or campaign activity", slug: "digital-marketing" },
  { need: "Clarifying organic-search priorities", slug: "search-engine-optimization-seo" },
  { need: "Investigating site crawling or indexing", slug: "technical-seo" },
  { need: "Organizing content decisions", slug: "content-strategy" },
  { need: "Comparing broader digital priorities", slug: "digital-strategy-consulting" },
  { need: "Mapping repeatable marketing workflows", slug: "marketing-automation" },
  { need: "Reviewing a defined operating process", slug: "business-process-optimization" },
] as const;

export function DigitalTransformationCategoryPage({ items }: { items: CatalogItem[] }) {
  return (
    <main className="dtm-category-page bg-[var(--solensa-obsidian)] text-[var(--solensa-white)]">
      <section className="service-detail-hero relative overflow-hidden">
        <div className="container-main relative">
          <nav aria-label="Breadcrumb" className="service-detail-breadcrumb flex flex-wrap gap-3 text-xs text-[#B8BEC1]/75">
            <Link href="/">Home</Link><span>/</span><Link href="/services">Services</Link><span>/</span><span aria-current="page" className="text-white">{categoryTitle}</span>
          </nav>
          <div className="service-detail-hero-grid">
            <div className="service-detail-copy">
              <p className="site-eyebrow mb-5 text-[#B8BEC1]">SERVICES / 04</p>
              <h1 className="display">{categoryTitle}</h1>
              <p>Find a clear starting point across channel activity, search, content, digital decisions and operating workflows. The right scope depends on the question your team needs to solve.</p>
              <div className="service-detail-actions">
                <Link href="/contact" className="service-detail-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--solensa-platinum)]">Discuss this capability <ArrowUpRight size={16} aria-hidden="true" /></Link>
                <Link href="#category-services" className="service-detail-secondary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--solensa-platinum)]">Explore services <ArrowRight size={15} aria-hidden="true" /></Link>
              </div>
              <MarketAvailabilityNotice categoryId="digital-transformation" />
            </div>
            <ServiceFluidFrame scene={0} number="04" title="Digital Transformation & Marketing" />
          </div>
          <dl className="service-detail-facts">
            <div><dt>Service family</dt><dd>{categoryTitle}</dd></div>
            <div><dt>Scope</dt><dd>Selected per engagement</dd></div>
            <div><dt>Engagement</dt><dd>Defined with your team</dd></div>
            <div><dt>Availability</dt><dd>Varies by market</dd></div>
          </dl>
        </div>
      </section>
      <section id="category-services" className="service-page-dark py-20 lg:py-28">
        <div className="container-main">
          <header className="service-section-heading"><div><p className="site-eyebrow">SEVEN CATALOGUE SERVICES</p><h2>Choose a useful starting point.</h2></div><p>Each service addresses a different kind of business question. Confirm the exact activities, responsibilities and market availability for your engagement.</p></header>
          <DigitalTransformationServiceList items={items} groups={digitalTransformationGroups} />
        </div>
      </section>
      <section className="service-page-light dtm-discovery-section py-20 lg:py-28">
        <div className="container-main">
          <header className="service-section-heading"><div><p className="site-eyebrow">FIND YOUR STARTING POINT</p><h2>Begin with the question in front of you.</h2></div><p>These prompts help route an inquiry to an existing service. They are guidance for choosing a conversation, not a promise that a particular method or output is included.</p></header>
          <ul className="dtm-discovery-list">{serviceDiscoveryGuide.map(({ need, slug }, index) => { const service = items.find((item) => item.slug === slug); return service ? <li key={slug}><span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span><p>{need}</p><Link href={`/services/digital-transformation/${slug}`} aria-label={`${need}: explore ${service.title}`}>{service.title}<ArrowUpRight size={16} aria-hidden="true" /></Link></li> : null; })}</ul>
          <p className="dtm-discovery-note">These links help identify the relevant catalogue page and do not confirm commercial availability in your market. Not sure which service applies? <Link href="/contact">Describe the situation to Solensa</Link> and confirm the appropriate scope together.</p>
        </div>
      </section>
      <section className="service-page-light py-20 lg:py-28"><div className="container-main grid gap-10 lg:grid-cols-[.8fr_1.2fr]"><div><p className="site-eyebrow">SCOPE AND RESPONSIBILITY</p><h2>Make the boundaries clear.</h2></div><div className="grid gap-5 sm:grid-cols-2"><article className="border-t border-black/15 pt-5"><h3>Selected activities</h3><p>Confirm the requested service, channels or work areas, outputs and acceptance criteria.</p></article><article className="border-t border-black/15 pt-5"><h3>Named responsibilities</h3><p>Agree who supplies access and inputs, approves work, implements changes and owns ongoing operation.</p></article><article className="border-t border-black/15 pt-5"><h3>Technical checks</h3><p>Verify platform fit, integrations, permissions and implementation ownership before committing to a delivery plan.</p></article><article className="border-t border-black/15 pt-5"><h3>Evidence and outcomes</h3><p>Project examples, results and public claims require supporting evidence and publication approval.</p></article></div></div></section>
      <section className="service-page-cta py-16"><div className="container-main flex flex-wrap items-center justify-between gap-8"><div><p className="site-eyebrow">START A CONVERSATION</p><h2>Tell us what needs to work better.</h2></div><Link href="/contact" className="service-detail-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--solensa-platinum)]">Contact Solensa <ArrowUpRight size={16} aria-hidden="true" /></Link></div></section>
    </main>
  );
}

export function DigitalTransformationServicePage({ item }: { item: CatalogItem }) {
  const content = digitalTransformationServiceBySlug[item.slug];
  if (!content) return null;
  const order = serviceOrder[item.slug] ?? { scene: 3, number: "00" };
  const related = content.related.map((entry) => ({ ...entry, item: digitalTransformationServiceBySlug[entry.slug] })).filter((entry) => entry.item);
  return (
    <main className="dtm-category-page bg-[var(--solensa-obsidian)] text-[var(--solensa-white)]">
      <section className="service-detail-hero relative overflow-hidden">
        <div className="container-main relative">
          <nav aria-label="Breadcrumb" className="service-detail-breadcrumb flex flex-wrap gap-3 text-xs text-[#B8BEC1]/75"><Link href="/">Home</Link><span>/</span><Link href="/services">Services</Link><span>/</span><Link href="/services/digital-transformation">{categoryTitle}</Link><span>/</span><span aria-current="page" className="text-white">{item.title}</span></nav>
          <div className="service-detail-hero-grid">
            <div className="service-detail-copy"><p className="site-eyebrow mb-5 text-[#B8BEC1]">DIGITAL TRANSFORMATION &amp; MARKETING</p><h1 className="display">{item.title}</h1><p>{content.positioning}</p><div className="service-detail-actions"><Link href="/contact" className="service-detail-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--solensa-platinum)]">Discuss this capability <ArrowUpRight size={16} aria-hidden="true" /></Link><Link href="#service-scope" className="service-detail-secondary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--solensa-platinum)]">Explore scope <ArrowRight size={15} aria-hidden="true" /></Link></div><MarketAvailabilityNotice categoryId="digital-transformation" serviceId={item.slug} /></div>
            <ServiceFluidFrame scene={order.scene} number={order.number} title={item.title} />
          </div>
          <dl className="service-detail-facts"><div><dt>Capability</dt><dd>{item.title}</dd></div><div><dt>Service family</dt><dd>{categoryTitle}</dd></div><div><dt>Engagement</dt><dd>Scoped to requirements</dd></div><div><dt>Availability</dt><dd>Varies by market</dd></div></dl>
        </div>
      </section>
      <section className="service-page-light py-20 lg:py-28"><div className="container-main grid gap-10 lg:grid-cols-[.75fr_1.25fr]"><div><p className="site-eyebrow">01 / THE BUSINESS NEED</p><h2>Start with the business question.</h2><p className="dtm-scope-note mt-5">{content.buyerProblem}</p></div><div><p className="max-w-3xl text-lg leading-8 text-black/70">{content.positioning}</p><p className="dtm-scope-note mt-5">Why it matters: {content.businessImpact}</p></div></div></section>
      <section id="service-scope" className="service-page-dark py-20 lg:py-28"><div className="container-main"><header className="service-section-heading"><div><p className="site-eyebrow">02 / SERVICE SCOPE</p><h2>{content.scopeHeading}</h2></div><p>{content.scopeIntro}</p></header><div className="mt-12 grid gap-x-10 gap-y-8 md:grid-cols-2 lg:grid-cols-3">{content.scopeAreas.map((area, index) => <article key={area.title} className="border-t border-white/20 pt-5"><span className="text-xs tracking-[.14em] text-white/45">{String(index + 1).padStart(2, "0")}</span><h3 className="mt-5 text-xl">{area.title}</h3><p className="mt-3 text-sm leading-6 text-white/65">{area.detail}</p></article>)}</div></div></section>
      {!content.platforms?.length && content.technicalFactors.length ? <section className="service-page-light py-20 lg:py-28"><div className="container-main grid gap-10 lg:grid-cols-[.75fr_1.25fr]"><div><p className="site-eyebrow">03 / TECHNICAL AND DELIVERY CONTEXT</p><h2>{content.technicalHeading}</h2></div><div className="grid gap-7 sm:grid-cols-2">{content.technicalFactors.map((factor) => <article key={factor.title} className="border-t border-black/15 pt-5"><h3 className="text-lg">{factor.title}</h3><p className="mt-3 text-sm leading-6 text-black/65">{factor.detail}</p></article>)}</div></div></section> : null}
      {content.platforms?.length ? <section className="service-page-light py-16"><div className="container-main"><p className="site-eyebrow">PLATFORMS AND TOOLS ON THE CONFIRMED LIST</p><div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">{content.platforms.map((group) => <article key={group.group}><h3 className="border-b border-black/20 pb-3 text-sm font-semibold">{group.group}</h3><p className="pt-4 text-sm leading-7 text-black/70">{group.names.join(" · ")}</p></article>)}</div><p className="mt-8 max-w-3xl text-xs leading-6 text-black/60">Use, access and technical suitability are confirmed per engagement. Listing a platform does not imply partnership, certification or universal support.</p></div></section> : null}
      <section className="service-page-dark py-20"><div className="container-main grid gap-12 lg:grid-cols-2">{content.deliverables?.length ? <div><p className="site-eyebrow">POSSIBLE DELIVERABLES</p><h2 className="mt-3 text-3xl">Outputs agreed for your engagement.</h2><p className="mt-3 max-w-xl text-sm leading-6 text-white/60">Possible outputs below are selected and confirmed in the engagement scope.</p><ul className="mt-7 space-y-3">{content.deliverables.map((value) => <li key={value} className="border-t border-white/15 py-3 text-sm leading-6 text-white/70">{value}</li>)}</ul></div> : <div><p className="site-eyebrow">POSSIBLE OUTPUTS</p><h2 className="mt-3 text-3xl">Agree what the work should produce.</h2><p className="mt-4 max-w-xl text-sm leading-7 text-white/65">Output formats and acceptance criteria are defined for the engagement; this service does not yet have a confirmed standard deliverable list.</p></div>}{content.clientResponsibilities?.length ? <div><p className="site-eyebrow">CLIENT RESPONSIBILITIES</p><h2 className="mt-3 text-3xl">Inputs and approvals.</h2><ul className="mt-7 space-y-3">{content.clientResponsibilities.map((value) => <li key={value} className="border-t border-white/15 py-3 text-sm leading-6 text-white/70">{value}</li>)}</ul></div> : <div><p className="site-eyebrow">CLIENT RESPONSIBILITIES</p><h2 className="mt-3 text-3xl">Name the people and inputs.</h2><p className="mt-4 max-w-xl text-sm leading-7 text-white/65">Confirm who supplies information and access, approves work, implements changes and owns ongoing operation. This service has no standardized responsibility list in the available record.</p></div>}</div></section>
      {content.exampleContexts.length ? <section className="service-page-light dtm-context-section py-20"><div className="container-main"><header className="service-section-heading"><div><p className="site-eyebrow">05 / COMMON SITUATIONS</p><h2>When this may be a useful conversation.</h2></div><p>Illustrative situations to help visitors recognize a possible fit. They are not customer examples, sector specializations or claims of previous engagements.</p></header><ul className="dtm-context-list">{content.exampleContexts.map((context, index) => <li key={context}><span>{String(index + 1).padStart(2, "0")}</span><p>{context}</p></li>)}</ul></div></section> : null}
      <section className="service-page-light dtm-approach-section py-20"><div className="container-main grid gap-10 lg:grid-cols-[.7fr_1.3fr]"><div><p className="site-eyebrow">06 / SHAPING THE ENGAGEMENT</p><h2>Start with the question. Agree the work.</h2></div><div><p className="max-w-3xl text-sm leading-7 text-black/70">A useful first conversation can clarify the business need, constraints, information and systems involved, and the people responsible for decisions. The proposal then defines the selected activities, outputs, acceptance criteria and any implementation or support responsibilities. This is a scoping guide, not a fixed delivery methodology.</p></div></div></section>
      {content.marketingProcess?.length ? <section className="service-page-dark dtm-marketing-process py-20"><div className="container-main"><header className="service-section-heading"><div><p className="site-eyebrow">07 / DIGITAL MARKETING WORKFLOW</p><h2>A recorded sequence, scoped to the engagement.</h2></div><p>The confirmed process can include the steps below. The exact sequence and activities depend on the approved scope.</p></header><ol className="dtm-process-list">{content.marketingProcess.map((step, index) => <li key={step}><span>{String(index + 1).padStart(2, "0")}</span><p>{step}</p></li>)}</ol></div></section> : null}
      {content.measurement?.length ? <section className="service-page-light dtm-measurement-section py-20"><div className="container-main grid gap-10 lg:grid-cols-[.7fr_1.3fr]"><div><p className="site-eyebrow">08 / MEASUREMENT AREAS</p><h2>Agree definitions before comparing performance.</h2><p className="mt-4 text-sm leading-7 text-black/65">These are recorded measurement areas, not targets or guaranteed outcomes. Data sources, definitions, baseline and reporting window should be agreed per engagement.</p></div><ul className="dtm-measurement-list">{content.measurement.map((metric, index) => <li key={metric}><span>{String(index + 1).padStart(2, "0")}</span><p>{metric}</p></li>)}</ul></div></section> : null}
      {content.communication || content.handover ? <section className="service-page-dark dtm-operations-section py-20"><div className="container-main grid gap-12 lg:grid-cols-2">{content.communication ? <article><p className="site-eyebrow">09 / COMMUNICATION AND REPORTING</p><h2 className="mt-3 text-3xl">Keep coordination visible.</h2><p className="mt-5 max-w-xl text-sm leading-7 text-white/70">{content.communication}</p></article> : null}{content.handover ? <article><p className="site-eyebrow">10 / HANDOVER</p><h2 className="mt-3 text-3xl">Agree what carries forward.</h2><p className="mt-5 max-w-xl text-sm leading-7 text-white/70">{content.handover}</p></article> : null}</div></section> : null}
      {content.exclusions?.length ? <section className="service-page-light dtm-exclusions-section py-20"><div className="container-main grid gap-10 lg:grid-cols-[.7fr_1.3fr]"><div><p className="site-eyebrow">11 / OUTSIDE THE RECORDED SCOPE</p><h2>Set clear limits early.</h2><p className="mt-4 max-w-md text-sm leading-7 text-black/65">These exclusions are recorded for Digital Marketing. Any exception or additional work must be stated in the engagement agreement.</p></div><ul className="dtm-exclusions-list">{content.exclusions.map((exclusion) => <li key={exclusion}>{exclusion}</li>)}</ul></div></section> : null}
      <section className="service-page-dark dtm-scope-questions py-20"><div className="container-main grid gap-10 lg:grid-cols-[.7fr_1.3fr]"><div><p className="site-eyebrow">PLAN YOUR INQUIRY</p><h2>Details to agree together.</h2><p className="mt-4 text-sm leading-7 text-white/60">These prompts help define a clear engagement. They are not a list of included deliverables or capabilities.</p></div><ol className="space-y-3">{content.scopeQuestions.map((question, index) => <li key={question} className="flex gap-5 border-t border-white/15 py-4"><span className="text-xs text-white/45">{String(index + 1).padStart(2, "0")}</span><span className="text-sm leading-6">{question}</span></li>)}</ol></div></section>
      <section className="service-page-dark py-20"><div className="container-main grid gap-10 lg:grid-cols-[.7fr_1.3fr]"><div><p className="site-eyebrow">SERVICE BOUNDARIES</p><h2>Keep expectations explicit.</h2></div><ul className="space-y-3">{content.boundaries.map((boundary) => <li key={boundary} className="border-t border-white/15 py-4 text-sm leading-7 text-white/70">{boundary}</li>)}</ul></div></section>
      {related.length ? <section className="service-page-light py-20"><div className="container-main"><p className="site-eyebrow">RELATED SERVICES</p><div className="mt-7 grid gap-5 md:grid-cols-2">{related.map(({ slug, title, distinction }) => <Link key={slug} href={`/services/digital-transformation/${slug}`} className="group border-t border-black/20 py-5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--solensa-steel)]"><span className="flex items-center justify-between text-xl">{title}<ArrowUpRight className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" size={18} /></span><p className="mt-3 max-w-xl text-sm leading-6 text-black/60">{distinction}</p></Link>)}</div></div></section> : null}
      {content.faqs.length ? <section className="service-page-dark dtm-faq py-20"><div className="container-main grid gap-10 lg:grid-cols-[.7fr_1.3fr]"><div><p className="site-eyebrow">QUESTIONS</p><h2>Frequently asked questions.</h2></div><div>{content.faqs.map((faq) => <details key={faq.question} className="border-t border-white/20 py-5"><summary className="flex cursor-pointer list-none justify-between gap-4 text-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--solensa-platinum)]">{faq.question}<span aria-hidden="true">+</span></summary><p className="mt-4 max-w-3xl text-sm leading-7 text-white/65">{faq.answer}</p></details>)}</div></div></section> : null}
      <section className="service-page-cta py-16"><div className="container-main flex flex-wrap items-center justify-between gap-8"><div><p className="site-eyebrow">START A CONVERSATION</p><h2>Discuss {item.title} with Solensa.</h2></div><Link href="/contact" className="service-detail-primary">Contact Solensa <ArrowUpRight size={16} aria-hidden="true" /></Link></div></section>
    </main>
  );
}
