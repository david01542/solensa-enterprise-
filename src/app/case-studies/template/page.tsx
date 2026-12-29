import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Container, Eyebrow } from "@/components/site-ui";
import { SilverImageFrame } from "@/components/silver-image-frame";

export const metadata: Metadata = {
  title: "Case Study Template Preview | Solensa Enterprise",
  description: "A transparent preview of the Solensa case study format. All project content remains placeholder copy until approved evidence is available.",
  alternates: { canonical: "/case-studies/template" },
  robots: { index: false, follow: true },
};

const sections = [
  { number: "01", title: "Organization and context", placeholder: "Placeholder: add only the approved organization name and verified operating context." },
  { number: "02", title: "Challenge and objectives", placeholder: "Placeholder: describe the documented challenge and objectives agreed for the engagement." },
  { number: "03", title: "Scope and responsibilities", placeholder: "Placeholder: list the confirmed work, boundaries and responsibilities of each party." },
  { number: "04", title: "Technical approach", placeholder: "Placeholder: include only technologies, integrations and methods confirmed by the project record." },
  { number: "05", title: "Evidence and outcomes", placeholder: "No outcomes are shown. Add only reviewed evidence with its measurement method, period and limitations." },
];

export default function CaseStudyTemplatePage() {
  return <>
    <section className="bg-[var(--solensa-obsidian)] pb-20 pt-32 text-white lg:pb-28 lg:pt-40">
      <Container className="grid items-center gap-12 lg:grid-cols-[1.08fr_.92fr]">
        <div>
        <Link href="/case-studies" className="inline-flex items-center gap-2 text-xs text-white/65 transition hover:text-white"><ArrowLeft size={14}/> Case studies</Link>
        <div className="mt-10 flex flex-wrap items-center gap-3"><Eyebrow className="text-[var(--solensa-platinum)]">Case study format / preview</Eyebrow><span className="border border-[var(--solensa-platinum)]/35 px-3 py-2 text-[9px] font-semibold uppercase tracking-[.14em] text-[var(--solensa-platinum)]">Placeholder content</span></div>
        <h1 className="mt-7 max-w-5xl font-serif text-6xl leading-[.9] tracking-[-.055em] sm:text-8xl">A record built around evidence.</h1>
        <p className="mt-8 max-w-3xl text-base leading-8 text-white/65">This is a reusable case-study page structure, not an actual project story. The repository contains no approved client project record or publication permissions, so every content field remains clearly labeled placeholder guidance.</p>
        <p className="mt-8 border-l border-[var(--solensa-platinum)]/45 pl-4 text-xs leading-6 text-white/55">No organization, completed engagement, deployment, outcome or performance metric is represented on this page.</p>
        </div>
        <SilverImageFrame src="/images/solensa/showcase/silver-systems.webp" alt="Silver structures representing a documented case study framework" caption="Case study / evidence framework" />
      </Container>
    </section>
    <section className="bg-[var(--solensa-white)] py-16 text-[var(--solensa-obsidian)] lg:py-24">
      <Container className="grid gap-10 lg:grid-cols-[.7fr_1.3fr]">
        <div><Eyebrow>Case study / structure</Eyebrow><h2 className="mt-5 max-w-md font-serif text-4xl leading-none tracking-[-.04em] sm:text-5xl">Specific, reviewed and attributable.</h2><p className="mt-5 max-w-md text-sm leading-7 text-[var(--solensa-graphite)]/70">A published case should distinguish documented facts from interpretation and disclose the evidence behind any stated outcome.</p></div>
        <div className="border-t border-[var(--solensa-graphite)]/20">{sections.map((section) => <article key={section.number} className="grid gap-4 border-b border-[var(--solensa-graphite)]/20 py-7 sm:grid-cols-[70px_1fr]"><span className="text-[10px] font-semibold tracking-[.15em] text-[var(--solensa-gunmetal)]">{section.number} / FIELD</span><div><h3 className="font-serif text-2xl">{section.title}</h3><p className="mt-3 max-w-2xl text-sm leading-7 text-[var(--solensa-graphite)]/70">{section.placeholder}</p></div></article>)}</div>
      </Container>
    </section>
    <section className="bg-[var(--solensa-ice-silver)] py-16"><Container className="grid gap-8 sm:grid-cols-[1fr_auto] sm:items-end"><div><Eyebrow>Publication gate</Eyebrow><h2 className="mt-5 max-w-3xl font-serif text-4xl leading-none tracking-[-.04em] sm:text-5xl">Permission and factual review come first.</h2><p className="mt-5 max-w-2xl text-sm leading-7 text-[var(--solensa-graphite)]/70">A real story requires written permission, an accountable content owner, verified scope, evidence review and a privacy check before publication.</p></div><Link href="/case-studies" className="inline-flex items-center gap-3 border-b border-[var(--solensa-gunmetal)]/35 pb-3 text-sm font-semibold">Evidence standards <ArrowUpRight size={16}/></Link></Container></section>
  </>;
}
