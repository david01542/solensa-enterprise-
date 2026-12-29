import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, ArrowUpRight, BrainCircuit, Code2, Layers3, Network, ScanLine, Workflow } from "lucide-react";
import { leaders } from "@/lib/site";
import { industryContexts } from "@/lib/industry-content";
import { Container, Eyebrow, PrimaryButton, SecondaryButton, Section } from "@/components/site-ui";
import { HeroMotion } from "@/components/motion/hero-motion";
import { HeroSphere } from "@/components/motion/hero-sphere";
import { ScrollReveal } from "@/components/motion/scroll-reveal";
import { HomePerspective } from "@/components/motion/home-perspective";
import { HomeServicesShowcase } from "@/components/services/home-services-showcase";
import { EngineeringShowcase } from "@/components/home/engineering-showcase";
import { InquiryForm } from "@/components/inquiry-form";

export const metadata: Metadata = {
  title: "Engineering Intelligence for Complex Work",
  description: "We engineer intelligent digital solutions that help businesses innovate, operate efficiently, and grow with confidence.",
  keywords: ["software engineering", "artificial intelligence", "digital transformation", "enterprise systems", "applied research"],
  alternates: { canonical: "/" },
};

const homepageLeaders = [...leaders, { name: "Hammad Younas", role: "Researcher", initials: "HY", slug: "hammad-younas" }];
const leaderSlugs = ["ali-hamza", "ali-hussain", "sajeel-amjad", "hammad-younas"];
const icons = [Network, Layers3, Code2, BrainCircuit, Workflow, ScanLine];

export default function Home() {
  const schema = { "@context": "https://schema.org", "@type": "Organization", name: "Solensa Enterprise", url: "https://solensaenterprise.com", description: "Technology and engineering company specializing in software, intelligent systems, digital transformation and applied research.", knowsAbout: ["Software engineering", "Artificial intelligence", "Digital transformation", "Enterprise systems", "Applied research"] };
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />

    <section className="home-hero hero is-armed" aria-labelledby="home-heading"><HeroMotion><Container className="home-hero-layout">
      <div className="home-hero-copy hero__copy">
        <Eyebrow className="home-hero-eyebrow rv flex items-center gap-3 text-[var(--color-silver)]"><span aria-hidden="true" className="h-px w-9 bg-[var(--color-silver)]" />SOLENSA ENTERPRISE | TECHNOLOGY &amp; DIGITAL INNOVATION</Eyebrow>
        <h1 id="home-heading" className="home-hero-title"><span className="home-hero-title-line ln"><span className="rv">Built on intelligence.</span></span><span className="home-hero-title-line ln"><span className="rv">Driven by innovation.</span></span></h1>
        <p className="home-hero-lead rv">We engineer intelligent digital solutions that help businesses innovate, operate efficiently, and grow with confidence.</p>
        <div className="home-hero-actions rv"><PrimaryButton href="/services">Explore Our Services <ArrowRight aria-hidden="true" size={16} /></PrimaryButton><SecondaryButton href="/contact">Let&apos;s talk <ArrowUpRight aria-hidden="true" size={15} /></SecondaryButton></div>
      </div>
      <HeroSphere />
    </Container></HeroMotion></section>

    <HomePerspective />

    <Section className="home-capability-experience home-services-section">
      <ScrollReveal><HomeServicesShowcase /></ScrollReveal>
    </Section>

    <Section className="home-engineering-story home-workflow-section">
      <Container className="home-engineering-layout home-workflow-layout">
        <div className="home-engineering-copy"><Eyebrow className="text-[var(--color-steel)]">THE SOLENSA WORKFLOW</Eyebrow><h2>One connected workflow.<br/><span>Built around the work.</span></h2><p>Solensa brings business, technology and engineering into a shared process—from understanding the challenge to shaping, building and improving a practical solution.</p><Link className="home-editorial-link" href="/technology">Explore our approach <ArrowUpRight aria-hidden="true" size={16}/></Link></div>
        <div className="workflow-zip-frame-wrap"><iframe className="workflow-zip-frame" src={`${process.env.SOLENSA_BASE_PATH ?? ""}/solensa-workflow-zip/solensa-website/index.html?v=motion-fix-20261223`} title="Solensa animated orbital workflow" scrolling="no" loading="lazy" /></div>
      </Container>
    </Section>

    <Section className="home-context-section">
      <Container className="home-context-layout">
        <ScrollReveal><div className="home-context-intro"><Eyebrow className="text-[var(--solensa-platinum)]">04 / Application contexts</Eyebrow><h2>Technology meets the work around it.</h2><p>These are illustrative contexts for the current service catalog, not claims of client engagements or sector specializations.</p><Link className="home-editorial-link home-editorial-link-light" href="/industries">Explore application contexts <ArrowUpRight aria-hidden="true" size={16}/></Link></div></ScrollReveal>
        <div className="home-context-list">{industryContexts.map((context,index)=><ScrollReveal key={context.slug}><Link className="home-context-row" href={`/industries/${context.slug}`}><span>{String(index+1).padStart(2,"0")}</span><div><small>{context.shortTitle}</small><strong>{context.title}</strong></div><ArrowUpRight aria-hidden="true" size={18}/></Link></ScrollReveal>)}</div>
      </Container>
    </Section>

    <EngineeringShowcase />

    <Section className="home-leadership-section">
      <Container>
        <div className="home-leadership-heading"><ScrollReveal><Eyebrow className="text-[var(--color-steel)]">07 / People behind the work</Eyebrow><h2>Leadership shaped by<br/><span>engineering and research.</span></h2></ScrollReveal><ScrollReveal className="home-leadership-brand"><iframe className="home-leadership-name" src="/solensa-name.html" title="Solensa animated name" loading="lazy" scrolling="no" sandbox="allow-scripts"/><Link className="home-editorial-link" href="/leadership">Meet the team <ArrowUpRight aria-hidden="true" size={16}/></Link></ScrollReveal></div>
        <div className="home-leadership-list">{homepageLeaders.map((leader,index)=>{const Icon=icons[index%icons.length];return <ScrollReveal key={leader.name}><Link href={`/leadership/${leaderSlugs[index]}`} className="home-leader-row"><span className="home-leader-number">0{index+1}</span><span className="home-leader-icon" aria-hidden="true"><Icon size={18} strokeWidth={1.4}/></span><div><strong>{leader.name}</strong><small>{leader.role}</small></div><ArrowUpRight aria-hidden="true" size={18}/></Link></ScrollReveal>;})}</div>
      </Container>
    </Section>

    <Section className="home-final-cta">
      <Container className="home-final-cta-inner">
        <ScrollReveal className="home-final-cta-copy"><Eyebrow className="text-[var(--solensa-platinum)]">08 / Start a conversation</Eyebrow><h2>Have a challenge<br/><span>worth solving?</span></h2><p>Share the question, the operating context and what progress would mean.</p></ScrollReveal>
        <ScrollReveal className="home-final-inquiry-wrap"><div className="home-final-inquiry-panel"><InquiryForm /></div></ScrollReveal>
      </Container>
    </Section>

  </>;
}
