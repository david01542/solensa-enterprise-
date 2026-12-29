"use client";

import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { primaryServices, getServiceItems, type PrimaryService } from "@/lib/service-architecture";
import { getAvailableCategoryIds, getAvailableServiceIds } from "@/lib/international";
import { useMarket } from "@/components/market-provider";
import { Container, Eyebrow, PrimaryButton, Section } from "@/components/site-ui";
import { ServiceFluidFrame } from "@/components/services/service-fluid-frame";
import { TechnologyStrip } from "@/components/services/technology-strip";

const serviceScenes: Record<string, number> = {
  "ai-intelligent-automation": 5,
  "custom-software-development": 3,
  "enterprise-systems": 1,
  "web-development": 4,
  "mobile-app-development": 3,
  "research-development": 6,
  "cloud-infrastructure": 7,
};

const techByService: Record<string, string[]> = {
  "ai-intelligent-automation": ["AI Applications", "Intelligent Automation", "Data Systems"],
  "custom-software-development": ["Enterprise Software", "Data Systems", "Cloud Platforms"],
  "enterprise-systems": ["Enterprise Software", "Data Systems", "Intelligent Automation"],
  "web-development": ["Enterprise Software", "Data Systems", "Digital Transformation"],
  "mobile-app-development": ["Enterprise Software", "Data Systems", "Cloud Platforms"],
  "cloud-infrastructure": ["Cloud Platforms", "Data Systems", "Enterprise Software"],
};

export function ServiceCategoryPage({ category }: { category: PrimaryService }) {
  const { market } = useMarket();
  const categoryNumber = String(primaryServices.findIndex((item) => item.slug === category.slug) + 1).padStart(2, "0");
  const sourceCategories = getAvailableCategoryIds(market);
  const sourceServices = getAvailableServiceIds(market);
  const published = getServiceItems(category);
  const available = published.filter((item) => sourceCategories.includes(item.oldCategoryId) && sourceServices.includes(item.oldServiceId));
  const seen = new Set<string>();
  const visible = available.filter((item) => !seen.has(item.oldServiceId) && Boolean(seen.add(item.oldServiceId)));
  return <>
    <section className="service-detail-hero service-category-hero relative overflow-hidden bg-[var(--solensa-obsidian)] text-[var(--solensa-white)]">
      <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(90deg,transparent_49.95%,rgba(229,233,236,.055)_50%,transparent_50.05%)]" />
      <div className="container-main relative">
        <nav aria-label="Breadcrumb" className="service-detail-breadcrumb flex flex-wrap gap-3 text-xs text-[#B8BEC1]/75">
          <Link href="/" className="hover:text-white">Home</Link><span>/</span><Link href="/services" className="hover:text-white">Services</Link><span>/</span><span className="font-medium text-white">{category.title}</span>
        </nav>
        <div className="service-detail-hero-grid">
          <div className="service-detail-copy">
            <Eyebrow className="mb-5 text-[#B8BEC1]">Services / {categoryNumber}</Eyebrow>
            <h1 className="display">{category.title}</h1>
            <p>{category.intro}</p>
            <div className="service-detail-actions">
              <Link href="/contact" className="service-detail-primary">Discuss this capability <ArrowUpRight size={16}/></Link>
              <Link className="service-detail-secondary" href="#published-capabilities">Explore capabilities <ArrowRight size={15}/></Link>
            </div>
          </div>
          <ServiceFluidFrame scene={serviceScenes[category.slug] ?? 3} number={categoryNumber} title={category.title}/>
        </div>
        <dl className="service-detail-facts">
          <div><dt>Service family</dt><dd>{category.title}</dd></div>
          <div><dt>Scope</dt><dd>Based on requirements</dd></div>
          <div><dt>Engagement</dt><dd>Defined with your team</dd></div>
          <div><dt>Availability</dt><dd>Confirmed by market</dd></div>
        </dl>
      </div>
    </section>
    <Section className="service-page-light"><Container className="service-page-two-col"><div><Eyebrow>01 / The business need</Eyebrow><h2>Start with the conditions around the work.</h2></div><p>{category.problem}</p></Container></Section>
    <Section id="published-capabilities" className="service-page-dark"><Container><div className="service-section-heading"><div><Eyebrow>02 / Published capabilities</Eyebrow><h2>Areas we can explore together.</h2></div><p>Capabilities below are mapped from Solensa’s existing service catalog. Scope and availability are confirmed for each market and engagement.</p></div><div className="service-groups">{category.groups.map((group,i)=>{const groupIds=new Set<string>(group.ids);const groupItems=visible.filter(item=>groupIds.has(item.oldServiceId));return <article key={group.title}><header><span>0{i+1}</span><h3>{group.title}</h3></header>{groupItems.length?<ul>{groupItems.map(item=><li key={`${item.oldCategoryId}-${item.oldServiceId}`}><span>{item.title}</span><Link href={`/services/${item.oldCategorySlug}/${item.oldServiceId}`} aria-label={`View ${item.title}`}><ArrowUpRight size={15}/></Link></li>)}</ul>:<p className="service-market-note">No mapped items in the currently selected market.</p>}</article>})}</div>{market&&<p className="service-market-footnote">Availability for {market.name} follows the existing market service rules.</p>}</Container></Section>
    <Section className="service-page-light"><Container className="service-page-two-col"><div><Eyebrow>03 / Delivery approach</Eyebrow><h2>Structured around your operational context.</h2></div><div className="service-delivery-steps">{[["01","Understand","Review needs, users, constraints and existing systems."],["02","Plan","Define scope, technical direction, dependencies and acceptance criteria."],["03","Engineer","Develop and integrate the agreed capability."],["04","Validate & hand over","Test against requirements, document the work and agree support boundaries."]].map(([n,title,description])=><article key={n}><span>{n}</span><div><h3>{title}</h3><p>{description}</p></div></article>)}</div></Container></Section>
    <Section className="service-tech-band"><Container className="service-page-two-col"><div><Eyebrow>04 / Technology domains</Eyebrow><h2>Technology for the work.</h2><p>Explore technology areas related to this service.</p></div><TechnologyStrip technologies={techByService[category.slug] ?? []} /></Container></Section>
    <Section className="service-page-light"><Container><div className="service-section-heading"><div><Eyebrow>05 / Applications</Eyebrow><h2>Where this capability may apply.</h2></div><p>Illustrative application areas based on the existing Solensa service and business descriptions.</p></div><div className="service-applications">{category.applications.map((item,i)=><div key={item}><span>0{i+1}</span><strong>{item}</strong></div>)}</div></Container></Section>
    <Section className="service-evidence"><Container className="service-page-two-col"><div><Eyebrow>06 / Project evidence</Eyebrow><h2>Proof belongs to real work.</h2></div><div><p>Approved case studies, outcomes and project imagery are not available in the current repository. This page does not imply client engagements or measured results.</p><Link href="/contact">Share an approved project record <ArrowRight size={15}/></Link></div></Container></Section>
    <Section className="service-page-light"><Container className="service-faq-layout"><div><Eyebrow>07 / Questions</Eyebrow><h2>Frequently asked questions.</h2></div><div>{category.faqs.map(([q,a])=><details key={q}><summary>{q}<span>+</span></summary><p>{a}</p></details>)}</div></Container></Section>
    <Section className="service-page-cta"><Container><div><Eyebrow>08 / Start a conversation</Eyebrow><h2>Bring us the context. We’ll explore the right next step.</h2></div><PrimaryButton href="/contact">Contact Solensa <ArrowUpRight size={16}/></PrimaryButton></Container></Section>
  </>;
}
