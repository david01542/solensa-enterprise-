import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Container, Eyebrow } from "@/components/site-ui";
import { ProjectScenarioDiagram } from "@/components/project-scenario-diagram";
import { getProjectScenario, projectScenarios } from "@/lib/project-scenarios";
import { canonicalServicePath, services } from "@/lib/catalog";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projectScenarios.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const scenario = getProjectScenario(slug);
  return scenario ? {
    title: `${scenario.title} | Illustrative Scenario | Solensa Enterprise`,
    description: scenario.summary,
    alternates: { canonical: `/projects/${scenario.slug}` },
  } : { title: "Project Scenario" };
}

export default async function ProjectScenarioPage({ params }: Props) {
  const { slug } = await params;
  const scenario = getProjectScenario(slug);
  if (!scenario) notFound();
  const related = scenario.relatedServices.map((service) => {
    const item = services.find((candidate) => candidate.divisionSlug === service.category && candidate.slug === service.slug);
    return item ? { ...service, href: canonicalServicePath(item) } : null;
  }).filter((item): item is NonNullable<typeof item> => item !== null);
  const relatedScenarios = projectScenarios.filter((item) => item.slug !== scenario.slug).slice(0, 2);

  return <>
    <section className="bg-[var(--solensa-obsidian)] pb-20 pt-32 text-white lg:pb-28 lg:pt-40">
      <Container><Link href="/projects" className="inline-flex items-center gap-2 text-xs text-white/65 hover:text-white"><ArrowLeft size={14}/> All scenarios</Link><div className="mt-10 grid items-end gap-10 lg:grid-cols-[1.1fr_.9fr]"><div><Eyebrow className="text-[var(--solensa-platinum)]">{scenario.category} / Illustrative application scenario</Eyebrow><h1 className="mt-7 max-w-4xl font-serif text-6xl leading-[.9] tracking-[-.055em] sm:text-8xl">{scenario.title}</h1><p className="mt-8 max-w-2xl text-base leading-8 text-white/68">{scenario.summary}</p></div><ProjectScenarioDiagram scenario={scenario}/></div><p className="mt-8 border-l border-[var(--solensa-platinum)]/45 pl-4 text-xs leading-6 text-white/55">This is an illustrative scenario, not a completed client engagement. It includes no customer, deployment, measured outcome or performance claim.</p></Container>
    </section>
    <section className="bg-[var(--solensa-white)] py-20 text-[var(--solensa-obsidian)] lg:py-28"><Container className="grid gap-12 lg:grid-cols-[.7fr_1.3fr]"><div><Eyebrow>01 / Context</Eyebrow><h2 className="mt-5 font-serif text-4xl leading-none tracking-[-.04em]">A situation to reason from.</h2></div><p className="max-w-3xl text-base leading-8 text-[var(--solensa-graphite)]/75">{scenario.context}</p></Container></section>
    <section className="bg-[var(--solensa-ice-silver)] py-20 lg:py-28"><Container className="grid gap-12 lg:grid-cols-[.7fr_1.3fr]"><div><Eyebrow>02 / Illustrative objective</Eyebrow><h2 className="mt-5 font-serif text-4xl leading-none tracking-[-.04em]">What the work could explore.</h2></div><div><p className="max-w-3xl text-base leading-8 text-[var(--solensa-graphite)]/75">{scenario.objective}</p><p className="mt-6 max-w-3xl border-l border-[var(--solensa-gunmetal)]/35 pl-4 text-xs leading-6 text-[var(--solensa-graphite)]/65">Any real engagement would need separately agreed objectives, constraints and acceptance criteria.</p></div></Container></section>
    <section className="bg-[var(--solensa-graphite)] py-20 text-white lg:py-28"><Container><Eyebrow className="text-[var(--solensa-platinum)]">03 / Possible technical scope</Eyebrow><h2 className="mt-5 max-w-4xl font-serif text-4xl leading-none tracking-[-.04em] sm:text-6xl">Questions before implementation.</h2><div className="mt-12 grid gap-0 border-t border-white/20 md:grid-cols-3">{scenario.scope.map((item, index) => <article key={item} className="min-h-52 border-b border-white/20 py-6 md:mr-8"><span className="text-[10px] tracking-[.14em] text-[var(--solensa-platinum)]">SCOPE / 0{index + 1}</span><h3 className="mt-8 max-w-sm font-serif text-2xl leading-snug">{item}</h3></article>)}</div></Container></section>
    <section className="bg-[var(--solensa-white)] py-20 text-[var(--solensa-obsidian)] lg:py-28"><Container className="grid gap-12 lg:grid-cols-[.7fr_1.3fr]"><div><Eyebrow>04 / Service catalog</Eyebrow><h2 className="mt-5 font-serif text-4xl leading-none tracking-[-.04em]">Relevant capabilities.</h2></div><div className="grid border-t border-[var(--solensa-graphite)]/20">{related.map((service, index) => <Link key={`${service.category}/${service.slug}`} href={service.href} className="group flex items-center justify-between gap-5 border-b border-[var(--solensa-graphite)]/20 py-5"><span className="flex items-center gap-5"><small className="text-[10px] text-[var(--solensa-gunmetal)]">0{index + 1}</small><span className="font-serif text-xl">{service.title}</span></span><ArrowUpRight size={16} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"/></Link>)}</div></Container></section>
    <section className="bg-[var(--solensa-ice-silver)] py-20"><Container><Eyebrow>05 / Technical capabilities</Eyebrow><div className="mt-6 grid gap-5 border-t border-[var(--solensa-graphite)]/20 pt-6 sm:grid-cols-2 lg:grid-cols-4">{scenario.capabilities.map((capability, index) => <div key={capability} className="flex min-h-32 flex-col justify-between"><span className="text-[10px] text-[var(--solensa-gunmetal)]">DOMAIN 0{index + 1}</span><h3 className="font-serif text-2xl">{capability}</h3></div>)}</div></Container></section>
    <section className="bg-[var(--solensa-obsidian)] py-16 text-white"><Container className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between"><div><Eyebrow className="text-[var(--solensa-platinum)]">Related illustrative scenarios</Eyebrow><div className="mt-5 flex flex-col gap-3">{relatedScenarios.map((item) => <Link key={item.slug} href={`/projects/${item.slug}`} className="inline-flex items-center gap-3 font-serif text-2xl hover:text-[var(--solensa-platinum)]">{item.title}<ArrowUpRight size={16}/></Link>)}</div></div><Link href="/contact" className="inline-flex items-center gap-3 border-b border-[var(--solensa-platinum)]/50 pb-3 text-sm font-semibold text-[var(--solensa-platinum)]">Discuss a requirement <ArrowUpRight size={16}/></Link></Container></section>
  </>;
}
