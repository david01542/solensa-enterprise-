import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { Container, Eyebrow } from "@/components/site-ui";
import { ProjectScenariosDirectory } from "@/components/project-scenarios-directory";
import { SilverImageFrame } from "@/components/silver-image-frame";

export const metadata: Metadata = {
  title: "Projects & Illustrative Scenarios | Solensa Enterprise",
  description: "Explore clearly labeled illustrative application scenarios based on Solensa's published technology services. These are not client case studies.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return <>
    <section className="relative overflow-hidden bg-[var(--solensa-obsidian)] pb-20 pt-36 text-[var(--solensa-white)] lg:pb-28">
      <Container className="grid items-center gap-12 lg:grid-cols-[1.08fr_.92fr]">
        <div><Eyebrow className="text-[var(--solensa-platinum)]">Solensa / Project scenarios</Eyebrow><h1 className="mt-8 max-w-5xl font-serif text-6xl leading-[.9] tracking-[-.055em] sm:text-8xl">A way to think through the work.</h1><p className="mt-8 max-w-2xl text-base leading-8 text-white/65">Illustrative application scenarios show how published Solensa capabilities could be brought into a defined technical context.</p></div>
        <div><SilverImageFrame src="/images/solensa/showcase/silver-wire-mesh.webp" alt="A silver engineering mesh representing an illustrative project scenario" caption="Illustrative scenarios / not client work" /><div className="mt-4 border-l border-[var(--solensa-platinum)]/30 pl-5"><span className="text-[10px] font-semibold uppercase tracking-[.16em] text-[var(--solensa-platinum)]">Content status / transparent</span><p className="mt-3 font-serif text-xl leading-snug">No verified client project records are currently available for publication.</p><p className="mt-2 text-xs leading-6 text-white/55">Scenarios are examples only. They are not completed engagements, deployments, performance results or customer testimonials.</p></div></div>
      </Container>
    </section>
    <ProjectScenariosDirectory />
    <section className="bg-[var(--solensa-graphite)] py-16 text-white"><Container className="grid gap-8 sm:grid-cols-[1fr_auto] sm:items-end"><div><Eyebrow className="text-[var(--solensa-platinum)]">Evidence matters</Eyebrow><h2 className="mt-5 max-w-3xl font-serif text-4xl leading-none tracking-[-.04em] sm:text-5xl">Real project stories need approved records.</h2><p className="mt-5 max-w-2xl text-sm leading-7 text-white/65">When verified projects and publication permissions are available, case studies can document context, scope, technical decisions and evidence without overstating outcomes.</p></div><Link href="/case-studies" className="inline-flex items-center gap-3 border-b border-[var(--solensa-platinum)]/50 pb-3 text-sm font-semibold text-[var(--solensa-platinum)]">Case study standards <ArrowUpRight size={16}/></Link></Container></section>
  </>;
}
