import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { leaders } from "@/lib/site";

export const metadata: Metadata = {
  title: "Leadership",
  description: "Meet the founding leadership and research team at Solensa Enterprise.",
  alternates: { canonical: "/leadership" },
};

const profileSlugs = ["ali-hamza", "ali-hussain", "sajeel-amjad"];

export default function LeadershipPage() {
  return (
    <>
      <PageHero
        eyebrow="Executive Leadership"
        title="The People Behind the Vision"
        description="A founding leadership team and research practice shaping the direction of Solensa Enterprise."
        visualSrc="/images/solensa/showcase/silver-systems.webp"
        visualAlt="Layered silver glass structures representing a connected organization"
      />
      <section className="bg-[var(--solensa-white)] py-20 sm:py-28">
        <div className="container-main grid gap-12 lg:grid-cols-[.65fr_1.35fr] lg:gap-20">
          <div>
            <p className="eyebrow text-[var(--solensa-gunmetal)]">Founding Leadership</p>
            <h2 className="mt-6 max-w-[10ch] font-serif text-4xl leading-[1.02] tracking-[-.045em] text-[var(--solensa-obsidian)] sm:text-5xl">A team shaping what comes next.</h2>
            <p className="mt-6 max-w-md text-sm leading-7 text-[var(--solensa-graphite)]/72">Meet the founders and explore their roles in building Solensa Enterprise.</p>
          </div>
          <div className="border-t border-[var(--solensa-obsidian)]/20">
            {leaders.map((leader, index) => (
              <Link
                key={leader.name}
                href={`/leadership/${profileSlugs[index]}`}
                className="group grid min-h-32 grid-cols-[42px_1fr_22px] items-center gap-4 border-b border-[var(--solensa-obsidian)]/16 py-6 text-[var(--solensa-obsidian)] transition-colors hover:bg-[var(--solensa-obsidian)]/[.025] sm:grid-cols-[62px_1fr_24px] sm:gap-6"
              >
                <span className="self-start pt-2 text-[10px] font-semibold tracking-[.12em] text-[var(--solensa-gunmetal)]">0{index + 1}</span>
                <span className="grid gap-2">
                  <strong className="font-serif text-2xl font-normal tracking-[-.03em] sm:text-4xl">{leader.name}</strong>
                  <span className="text-[10px] font-semibold uppercase tracking-[.12em] text-[var(--solensa-gunmetal)]">{leader.role}</span>
                  <span className="max-w-2xl text-sm leading-6 text-[var(--solensa-graphite)]/72">{leader.bio}</span>
                </span>
                <ArrowUpRight aria-hidden="true" size={18} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-[var(--solensa-obsidian)] py-20 text-[var(--solensa-white)] sm:py-28">
        <div className="container-main grid gap-10 lg:grid-cols-[.65fr_1.35fr] lg:gap-20">
          <div>
            <p className="eyebrow text-[var(--solensa-platinum)]">Research &amp; Innovation</p>
            <h2 className="mt-6 max-w-[11ch] font-serif text-4xl leading-[1.02] tracking-[-.045em] sm:text-5xl">Questions that move technology forward.</h2>
          </div>
          <article className="grid gap-6 border-t border-[var(--solensa-white)]/20 pt-7 sm:grid-cols-[1fr_auto] sm:items-end">
            <div>
              <h3 className="font-serif text-3xl tracking-[-.035em] sm:text-4xl">Hammad Younas</h3>
              <p className="mt-2 text-[10px] font-semibold uppercase tracking-[.12em] text-[var(--solensa-platinum)]">Researcher</p>
              <p className="mt-5 max-w-2xl text-sm leading-7 text-[var(--solensa-white)]/72">A member of the research and innovation practice, contributing to technical exploration and the development of new technology concepts.</p>
            </div>
            <Link href="/leadership/hammad-younas" className="inline-flex items-center gap-2 border-b border-[var(--solensa-platinum)]/45 pb-2 text-xs font-semibold uppercase tracking-[.1em] text-[var(--solensa-platinum)] transition hover:border-white hover:text-white">View profile <ArrowUpRight size={15} /></Link>
          </article>
          <p className="text-xs leading-6 text-[var(--solensa-white)]/45 lg:col-start-2">Leadership portraits will be added when approved photographs are available.</p>
        </div>
      </section>
    </>
  );
}
