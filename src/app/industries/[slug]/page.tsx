import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Container, Eyebrow } from "@/components/site-ui";
import { SilverImageFrame } from "@/components/silver-image-frame";
import { industryContexts, getIndustryContext } from "@/lib/industry-content";
import { canonicalServicePath, services } from "@/lib/catalog";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return industryContexts.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const industry = getIndustryContext(slug);
  return industry ? {
    title: `${industry.title} Application Context | Solensa Enterprise`,
    description: industry.introduction,
    alternates: { canonical: `/industries/${industry.slug}` },
  } : { title: "Industry Application Context" };
}

export default async function IndustryPage({ params }: Props) {
  const { slug } = await params;
  const industry = getIndustryContext(slug);
  if (!industry) notFound();
  const linkedServices = industry.services.map((service) => {
    const item = services.find((candidate) => candidate.divisionSlug === service.category && candidate.slug === service.slug);
    return item ? { ...service, href: canonicalServicePath(item) } : null;
  }).filter((item): item is NonNullable<typeof item> => item !== null);

  const applicationLayout = industry.composition === "sequence" ? (
    <div className="grid gap-0 border-t border-white/20 sm:grid-cols-2 lg:grid-cols-4">{industry.applications.map((item, index) => <article key={item} className="min-h-48 border-b border-white/20 p-6 sm:border-r lg:min-h-64"><span className="text-[10px] tracking-[.16em] text-[var(--solensa-platinum)]">0{index + 1} / CONNECTION</span><h3 className="mt-12 max-w-xs font-serif text-2xl">{item}</h3></article>)}</div>
  ) : industry.composition === "layers" ? (
    <div className="grid gap-3 lg:grid-cols-[.85fr_1.15fr]">{industry.applications.map((item, index) => <article key={item} className={`flex min-h-36 items-end justify-between border border-[var(--solensa-graphite)]/20 p-6 ${index === 1 ? "bg-[var(--solensa-ice-silver)] lg:translate-x-8" : "bg-white"}`}><span className="text-xs text-[var(--solensa-gunmetal)]/70">LAYER 0{index + 1}</span><h3 className="max-w-sm font-serif text-2xl">{item}</h3></article>)}</div>
  ) : industry.composition === "boundaries" ? (
    <div className="grid gap-0 border-y border-white/20 lg:grid-cols-3">{industry.considerations.map((item, index) => <article key={item} className="py-7 lg:border-r lg:px-7 lg:first:pl-0 lg:last:border-r-0"><span className="font-serif text-4xl text-[var(--solensa-platinum)]/65">0{index + 1}</span><p className="mt-5 max-w-xs text-sm leading-7 text-white/75">{item}</p></article>)}</div>
  ) : industry.composition === "field-notes" ? (
    <div className="grid gap-0 md:grid-cols-2">{industry.applications.map((item, index) => <article key={item} className="grid min-h-36 grid-cols-[70px_1fr] border-t border-white/20 py-6"><span className="text-xs text-[var(--solensa-platinum)]">NOTE 0{index + 1}</span><h3 className="max-w-lg font-serif text-2xl">{item}</h3></article>)}</div>
  ) : (
    <div className="grid gap-0 md:grid-cols-3">{industry.applications.map((item, index) => <article key={item} className="min-h-52 border-t border-[var(--solensa-graphite)]/20 py-6 md:mr-8"><span className="text-xs text-[var(--solensa-gunmetal)]/70">PRACTICE AREA / 0{index + 1}</span><h3 className="mt-14 max-w-sm font-serif text-2xl">{item}</h3></article>)}</div>
  );

  return (
    <>
      <section className="relative overflow-hidden bg-[var(--solensa-obsidian)] pb-20 pt-36 text-[var(--solensa-white)] lg:pb-28">
        <Container>
          <Link href="/industries" className="inline-flex items-center gap-2 text-xs text-white/65 transition hover:text-white"><ArrowLeft size={14} /> All application contexts</Link>
          <div className="mt-10 grid items-end gap-12 lg:grid-cols-[1.1fr_.9fr]">
            <div><Eyebrow className="text-[var(--solensa-platinum)]">{industry.eyebrow} / Illustrative context</Eyebrow><h1 className="mt-7 max-w-4xl font-serif text-6xl leading-[.9] tracking-[-.055em] sm:text-8xl">{industry.title}</h1><p className="mt-8 max-w-2xl text-base leading-8 text-white/68">{industry.introduction}</p></div>
            <SilverImageFrame src="/images/solensa/showcase/silver-systems.webp" alt={`Silver engineering structures representing ${industry.title}`} caption={`${industry.shortTitle} / illustrative context`} />
          </div>
          <p className="mt-8 max-w-4xl border-l border-[var(--solensa-platinum)]/45 pl-4 text-xs leading-6 text-white/55">This page describes a possible application context based on listed Solensa capabilities. It does not claim client work, a completed deployment, industry specialization or certification.</p>
        </Container>
      </section>
      <section className="bg-[var(--solensa-white)] py-20 text-[var(--solensa-obsidian)] lg:py-28">
        <Container className="grid gap-12 lg:grid-cols-[.7fr_1.3fr]">
          <div><Eyebrow>Context / not a case study</Eyebrow><h2 className="mt-5 font-serif text-4xl leading-none tracking-[-.04em] sm:text-5xl">Start with the operating conditions.</h2></div>
          <div><p className="max-w-3xl text-base leading-8 text-[var(--solensa-graphite)]/75">{industry.context}</p><div className="mt-12 grid gap-6 sm:grid-cols-2">{industry.considerations.map((item, index) => <article key={item} className="border-t border-[var(--solensa-graphite)]/20 pt-4"><span className="text-[10px] font-semibold tracking-[.14em] text-[var(--solensa-gunmetal)]">CONSIDERATION 0{index + 1}</span><p className="mt-3 text-sm leading-7 text-[var(--solensa-graphite)]/75">{item}</p></article>)}</div></div>
        </Container>
      </section>
      <section className={`${industry.composition === "boundaries" || industry.composition === "sequence" ? "bg-[var(--solensa-graphite)] text-white" : "bg-[var(--solensa-ice-silver)] text-[var(--solensa-obsidian)]"} py-20 lg:py-28`}>
        <Container><Eyebrow className={industry.composition === "boundaries" || industry.composition === "sequence" ? "text-[var(--solensa-platinum)]" : ""}>Application map / illustrative</Eyebrow><h2 className="mt-5 mb-12 max-w-3xl font-serif text-4xl leading-none tracking-[-.04em] sm:text-6xl">Where digital systems may connect.</h2>{applicationLayout}</Container>
      </section>
      <section className="bg-[var(--solensa-white)] py-20 lg:py-28">
        <Container><div className="mb-10 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between"><div><Eyebrow>Related services / from the published catalog</Eyebrow><h2 className="mt-4 font-serif text-4xl tracking-[-.04em] sm:text-5xl">Explore relevant capabilities.</h2></div><Link href="/services" className="text-xs font-semibold underline underline-offset-4">All services</Link></div><div className="grid gap-0 border-t border-[var(--solensa-graphite)]/20 md:grid-cols-2">{linkedServices.map((service, index) => <Link key={`${service.category}/${service.slug}`} href={service.href} className="group flex min-h-24 items-center justify-between gap-4 border-b border-[var(--solensa-graphite)]/20 py-5 md:odd:mr-7 md:even:ml-7"><span className="flex items-center gap-5"><small className="text-[10px] text-[var(--solensa-gunmetal)]">0{index + 1}</small><span className="font-serif text-xl transition-colors group-hover:text-[var(--solensa-gunmetal)]">{service.title}</span></span><ArrowUpRight size={16} className="shrink-0 text-[var(--solensa-gunmetal)]" /></Link>)}</div></Container>
      </section>
      <section className="bg-[var(--solensa-obsidian)] py-16 text-white"><Container className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between"><div><Eyebrow className="text-[var(--solensa-platinum)]">Discuss a requirement</Eyebrow><h2 className="mt-5 max-w-3xl font-serif text-4xl tracking-[-.04em] sm:text-5xl">Bring your operating context.</h2><p className="mt-4 max-w-xl text-sm leading-7 text-white/65">Availability and scope are confirmed for each market and inquiry.</p></div><Link href="/contact" className="inline-flex items-center gap-4 border-b border-[var(--solensa-platinum)]/55 pb-3 text-sm font-semibold text-[var(--solensa-platinum)]">Contact Solensa <ArrowUpRight size={16}/></Link></Container></section>
    </>
  );
}
