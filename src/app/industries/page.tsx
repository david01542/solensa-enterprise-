import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container, Eyebrow } from "@/components/site-ui";
import { IndustryVisual } from "@/components/industry-visual";
import { SilverImageFrame } from "@/components/silver-image-frame";
import { industryContexts } from "@/lib/industry-content";
import { ScrollReveal } from "@/components/motion/scroll-reveal";

export const metadata: Metadata = {
  title: "Industries & Application Contexts | Solensa Enterprise",
  description: "Explore illustrative industry application contexts for Solensa's published software, enterprise systems, mobile and technology capabilities.",
  alternates: { canonical: "/industries" },
};

export default function IndustriesPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-[var(--solensa-obsidian)] pb-20 pt-36 text-[var(--solensa-white)] lg:pb-28">
        <Container className="relative grid items-end gap-14 lg:grid-cols-[1.2fr_.8fr]">
          <div><Eyebrow className="text-[var(--solensa-platinum)]">Solensa / Application contexts</Eyebrow><h1 className="mt-8 max-w-5xl font-serif text-6xl leading-[.9] tracking-[-.055em] sm:text-8xl">Technology meets the work around it.</h1><p className="mt-8 max-w-2xl text-base leading-8 text-white/65">Explore how capabilities in Solensa&apos;s published service catalog may relate to different operating environments.</p></div>
          <SilverImageFrame src="/images/solensa/showcase/silver-wire-mesh.webp" alt="Silver mesh structure representing connected industry systems" caption="Technology / operating contexts" />
        </Container>
      </section>
      <section className="bg-[var(--solensa-ice-silver)] py-16 text-[var(--solensa-obsidian)] lg:py-20">
        <Container className="grid gap-6 border-y border-[var(--solensa-graphite)]/20 py-7 md:grid-cols-[.6fr_1.4fr]">
          <Eyebrow>Reading these pages</Eyebrow><p className="max-w-3xl text-sm leading-7 text-[var(--solensa-graphite)]/75">These are illustrative application contexts based on services in the current catalog. They are not claims of client engagements, sector specializations, certifications or completed deployments.</p>
        </Container>
      </section>
      <section className="bg-[var(--solensa-white)] py-20 lg:py-28">
        <Container>
          {industryContexts.map((industry, index) => (
            <ScrollReveal key={industry.slug}><article className="grid gap-8 border-t border-[var(--solensa-graphite)]/20 py-10 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-1"><span className="text-xs font-semibold tracking-[.14em] text-[var(--solensa-gunmetal)]">{String(index + 1).padStart(2, "0")}</span></div>
              <div className="lg:col-span-5"><p className="text-[10px] font-semibold uppercase tracking-[.17em] text-[var(--solensa-gunmetal)]/70">{industry.shortTitle}</p><h2 className="mt-5 max-w-2xl font-serif text-4xl leading-[.98] tracking-[-.04em] sm:text-6xl">{industry.title}</h2><p className="mt-6 max-w-xl text-sm leading-7 text-[var(--solensa-graphite)]/72">{industry.introduction}</p><Link className="mt-7 inline-flex items-center gap-3 text-xs font-semibold" href={`/industries/${industry.slug}`}>Explore this context <ArrowUpRight size={15} /></Link></div>
              <div className="lg:col-span-6"><IndustryVisual variant={industry.composition} label={`Illustrative visual for ${industry.title}`} /></div>
            </article></ScrollReveal>
          ))}
          <div className="mt-10 border-t border-[var(--solensa-graphite)]/20 pt-8 text-sm text-[var(--solensa-graphite)]/70">Need a different context? <Link href="/contact" className="font-semibold text-[var(--solensa-obsidian)] underline underline-offset-4">Discuss your requirements</Link>.</div>
        </Container>
      </section>
    </>
  );
}
