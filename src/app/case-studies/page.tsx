import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container, Eyebrow } from "@/components/site-ui";
import { SilverImageFrame } from "@/components/silver-image-frame";

export const metadata: Metadata = {
  title: "Case Studies & Evidence Standards | Solensa Enterprise",
  description: "Solensa's evidence-first case study standards and current publication status.",
  alternates: { canonical: "/case-studies" },
};

const requirements = [
  ["Permission", "Written approval for the organization name, project details, quotations and any included imagery."],
  ["Context and scope", "A clear description of the original need, agreed work and technical boundaries."],
  ["Evidence", "Verifiable implementation details or outcomes, with methods and limitations stated."],
  ["Review", "A factual review process and confirmation that sensitive information has been removed."],
];

export default function CaseStudiesPage() {
  return <>
    <section className="bg-[var(--solensa-obsidian)] pb-20 pt-36 text-white lg:pb-28"><Container className="grid items-center gap-12 lg:grid-cols-[1.08fr_.92fr]"><div><Eyebrow className="text-[var(--solensa-platinum)]">Solensa / Case studies</Eyebrow><h1 className="mt-8 max-w-5xl font-serif text-6xl leading-[.9] tracking-[-.055em] sm:text-8xl">Evidence before claims.</h1><p className="mt-8 max-w-3xl text-base leading-8 text-white/65">No approved client case studies are currently available in this repository. This page sets out the evidence standard for publishing them when reviewed project records and permissions are provided.</p><div className="mt-8 inline-flex border border-[var(--solensa-platinum)]/35 px-4 py-3 text-[10px] font-semibold uppercase tracking-[.16em] text-[var(--solensa-platinum)]">Publication status / none verified</div></div><SilverImageFrame src="/images/solensa/showcase/silver-systems.webp" alt="Precisely aligned silver structures representing documented project work" caption="Evidence before publication" /></Container></section>
    <section className="bg-[var(--solensa-white)] py-20 text-[var(--solensa-obsidian)] lg:py-28"><Container><div className="grid gap-12 lg:grid-cols-[.7fr_1.3fr]"><div><Eyebrow>Editorial standard</Eyebrow><h2 className="mt-5 font-serif text-4xl leading-none tracking-[-.04em] sm:text-5xl">A complete project record needs proof.</h2></div><div className="grid border-t border-[var(--solensa-graphite)]/20">{requirements.map(([title, detail], index) => <article key={title} className="grid gap-3 border-b border-[var(--solensa-graphite)]/20 py-6 sm:grid-cols-[100px_1fr]"><span className="text-[10px] font-semibold tracking-[.15em] text-[var(--solensa-gunmetal)]/70">0{index + 1} / {title.toUpperCase()}</span><p className="max-w-2xl text-sm leading-7 text-[var(--solensa-graphite)]/75">{detail}</p></article>)}</div></div></Container></section>
    <section className="bg-[var(--solensa-graphite)] py-16 text-white"><Container className="grid gap-8 sm:grid-cols-[1fr_auto] sm:items-end"><div><Eyebrow className="text-[var(--solensa-platinum)]">Illustrative project content</Eyebrow><h2 className="mt-5 max-w-3xl font-serif text-4xl leading-none tracking-[-.04em] sm:text-5xl">Explore scenarios without confusing them for client work.</h2><p className="mt-5 max-w-2xl text-sm leading-7 text-white/65">The projects section contains clearly labeled application scenarios based on listed capabilities. They are not case studies.</p></div><div className="flex flex-col items-start gap-5"><Link href="/projects" className="inline-flex items-center gap-3 border-b border-[var(--solensa-platinum)]/50 pb-3 text-sm font-semibold text-[var(--solensa-platinum)]">View illustrative scenarios <ArrowUpRight size={16}/></Link><Link href="/case-studies/template" className="text-xs font-medium text-white/70 underline underline-offset-4 hover:text-white">Preview the case-study page template</Link></div></Container></section>
  </>;
}
