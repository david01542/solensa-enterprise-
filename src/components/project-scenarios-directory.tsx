"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ScrollReveal } from "@/components/motion/scroll-reveal";
import { Container } from "@/components/site-ui";
import { ProjectScenarioDiagram } from "@/components/project-scenario-diagram";
import { projectScenarios } from "@/lib/project-scenarios";

export function ProjectScenariosDirectory() {
  const [activeCategory, setActiveCategory] = useState("All scenarios");
  const categories = ["All scenarios", ...new Set(projectScenarios.map((scenario) => scenario.category))];
  const visible = useMemo(() => activeCategory === "All scenarios"
    ? projectScenarios
    : projectScenarios.filter((scenario) => scenario.category === activeCategory), [activeCategory]);

  return (
    <section className="bg-[var(--solensa-white)] py-16 text-[var(--solensa-obsidian)] lg:py-24">
      <Container>
        <div className="flex flex-col gap-5 border-b border-[var(--solensa-graphite)]/20 pb-8 sm:flex-row sm:items-end sm:justify-between">
          <div><p className="text-xs text-[var(--solensa-gunmetal)]/70">FILTER / APPLICATION TYPE</p><div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Filter illustrative scenarios">{categories.map((category) => <button key={category} type="button" aria-pressed={activeCategory === category} onClick={() => setActiveCategory(category)} className="border border-[var(--solensa-graphite)]/20 px-3 py-2 text-[11px] transition-colors aria-pressed:bg-[var(--solensa-obsidian)] aria-pressed:text-white hover:border-[var(--solensa-graphite)]">{category}</button>)}</div></div>
          <p aria-live="polite" className="text-xs text-[var(--solensa-graphite)]/65">{visible.length} illustrative {visible.length === 1 ? "scenario" : "scenarios"}</p>
        </div>
        <div className="mt-8 grid gap-x-6 gap-y-14 md:grid-cols-2">
          {visible.map((scenario, index) => <ScrollReveal key={scenario.slug}><article className="group">
            <Link href={`/projects/${scenario.slug}`} className="block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--solensa-gunmetal)]">
              <ProjectScenarioDiagram scenario={scenario} compact />
              <div className="mt-5 flex items-center justify-between gap-4"><p className="text-[10px] font-semibold uppercase tracking-[.16em] text-[var(--solensa-gunmetal)]/70">{String(index + 1).padStart(2, "0")} / {scenario.category}</p><span className="text-[9px] font-semibold uppercase tracking-[.12em] text-[var(--solensa-gunmetal)]/70">Illustrative</span></div>
              <div className="mt-3 flex items-start justify-between gap-5"><h2 className="max-w-xl font-serif text-3xl leading-[1.02] tracking-[-.035em] sm:text-4xl">{scenario.title}</h2><ArrowUpRight size={18} className="mt-1 shrink-0 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" /></div>
              <p className="mt-4 max-w-xl text-sm leading-7 text-[var(--solensa-graphite)]/70">{scenario.summary}</p>
            </Link>
          </article></ScrollReveal>)}
        </div>
      </Container>
    </section>
  );
}
