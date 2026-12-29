"use client";

import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { primaryServices, getServiceItems } from "@/lib/service-architecture";
import { getAvailableCategoryIds, getAvailableServiceIds } from "@/lib/international";
import { useMarket } from "@/components/market-provider";
import { Container, Eyebrow, PrimaryButton } from "@/components/site-ui";
import { ScrollReveal } from "@/components/motion/scroll-reveal";

export function ServicesDirectoryPage() {
  const { market } = useMarket();
  const categories = getAvailableCategoryIds(market);
  const services = getAvailableServiceIds(market);
  return <>
    <section className="services-directory-hero"><Container><Eyebrow>Solensa Enterprise / Services</Eyebrow><h1>Engineering for the systems people rely on.</h1><p>Six connected service areas, shaped around software, enterprise operations and the infrastructure behind digital work.</p><div><PrimaryButton href="/contact">Discuss your requirements <ArrowUpRight size={16}/></PrimaryButton><Link className="service-text-link" href="/businesses">Explore our businesses <ArrowRight size={15}/></Link></div></Container><div className="directory-hero-index">SERVICE ARCHITECTURE <span>01 — 06</span></div></section>
    <section className="services-intro"><Container><Eyebrow>Integrated capabilities</Eyebrow><div><h2>Start with the requirement.<br/><span>Connect the right disciplines.</span></h2><p>Explore the primary services and the selected capabilities in Solensa’s published catalog. Detailed scope, tools, delivery expectations and market availability are confirmed with the team.</p></div></Container></section>
    <section className="services-directory-body"><Container><div className="service-directory-grid">{primaryServices.map((category,index)=>{const items=getServiceItems(category);const count=new Set(items.filter(item=>categories.includes(item.oldCategoryId)&&services.includes(item.oldServiceId)).map(item=>item.oldServiceId)).size;const selected=[...new Set(items.map(item=>item.title))].slice(0,5);return <ScrollReveal key={category.slug}><article className="service-directory-card" data-featured={index===0}><div className="service-card-overview"><div className="service-card-top"><span>{String(index+1).padStart(2,"0")} / SERVICE</span></div><h2>{category.title}</h2><p>{category.intro}</p><div className="service-card-bottom"><span>{market?`${count} mapped offerings for ${market.name}`:`${count} offerings in the current standard availability set`}</span><Link href={`/services/${category.slug}`} aria-label={`Explore service: ${category.title}`}>Explore service <ArrowUpRight size={16}/></Link></div></div><div className="service-card-selected"><span>SELECTED CAPABILITIES</span><ul>{selected.map(item=><li key={item}>{item}</li>)}</ul></div></article></ScrollReveal>})}</div><p className="services-market-note">Market availability follows the existing Solensa service rules. <Link href="/locations">Review markets <ArrowRight size={13}/></Link></p></Container></section>
    <section className="services-operating"><Container><div><Eyebrow>How we work</Eyebrow><h2>Understand the system.<br/><span>Engineer a considered response.</span></h2><p>Begin by clarifying operational needs and constraints. Then define the solution, engineer and integrate it, validate the agreed requirements, and hand over with clear documentation.</p></div><ol>{[["01","Discover","People, work and constraints"],["02","Define","Scope, system boundaries and plan"],["03","Develop","Engineering and integration"],["04","Validate","Testing, documentation and handover"]].map(([number,title,description])=><li key={number}><span>{number}</span><strong>{title}</strong><small>{description}</small></li>)}</ol></Container></section>
    <section className="services-industry-band"><Container><Eyebrow>Contexts in the current catalog</Eyebrow><h2>Capabilities for different operating environments.</h2><div><span>Professional services</span><span>Retail &amp; digital commerce</span><span>Education</span><span>Healthcare</span><span>B2B organizations</span><span>Field operations</span></div><p>These application contexts appear in the existing category descriptions. They do not represent customer engagements or exclusive sector specializations.</p></Container></section>
    <section className="service-page-cta"><Container><div><Eyebrow>Start a conversation</Eyebrow><h2>Tell us what needs to work better.</h2></div><PrimaryButton href="/contact">Contact Solensa <ArrowUpRight size={16}/></PrimaryButton></Container></section>
  </>;
}
