import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ServicesDirectory } from "@/components/services-directory";
import { SilverImageFrame } from "@/components/silver-image-frame";

export const metadata: Metadata = {
  title: "Custom Software, AI & Enterprise Technology Services",
  description:
    "Explore Solensa Enterprise services for custom software development, enterprise systems, AI applications, digital transformation, website development and applied research.",
  keywords: [
    "enterprise technology services",
    "custom software development",
    "AI application development",
    "website development",
    "enterprise systems",
    "digital transformation services",
  ],
  alternates: { canonical: "/businesses" },
};

export default function BusinessesPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-[var(--solensa-obsidian)] text-[var(--solensa-white)]">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_82%_28%,rgba(190,197,202,0.22),transparent_46%)]"
        />
        <div className="container-main relative grid min-h-[620px] items-center gap-12 pb-16 pt-36 lg:grid-cols-[1.08fr_.92fr]">
          <div className="max-w-5xl">
            <p className="eyebrow mb-7 text-[var(--solensa-platinum)]">Solensa Enterprise Services</p>
            <h1 className="display text-5xl sm:text-7xl lg:text-[88px]">
              Technology Capabilities. Built for What&apos;s Next.
            </h1>
            <p className="mt-8 max-w-3xl text-lg leading-8 text-[var(--solensa-white)]/76">
              From enterprise software and intelligent automation to artificial intelligence and
              applied research, Solensa Enterprise brings together multidisciplinary capabilities
              to address complex business and technological challenges.
            </p>
            <Link
              href="#service-directory"
              className="mt-9 inline-flex items-center gap-6 border-b border-[var(--solensa-platinum)]/45 pb-3 text-sm font-semibold text-[var(--solensa-platinum)] transition hover:border-[var(--solensa-white)] hover:text-[var(--solensa-white)]"
            >
              Explore capabilities <ArrowRight size={17} />
            </Link>
          </div>
          <SilverImageFrame src="/images/solensa/showcase/silver-systems.webp" alt="Layered silver glass forms representing connected business capabilities" caption="Connected technology capabilities" />
        </div>
      </section>
      <div id="service-directory">
        <ServicesDirectory />
      </div>
      <section className="bg-[var(--solensa-obsidian)] py-24 text-[var(--solensa-white)]">
        <div className="container-main grid items-center gap-10 lg:grid-cols-[1fr_auto]">
          <div>
            <p className="eyebrow mb-6 text-[var(--solensa-platinum)]">Start a Conversation</p>
            <h2 className="display max-w-4xl text-5xl sm:text-7xl">
              Have a Challenge Worth Solving?
            </h2>
            <p className="mt-7 max-w-2xl leading-8 text-[var(--solensa-white)]/72">
              Let&apos;s explore how intelligent software, engineering and emerging technologies can
              help turn your ideas into practical solutions.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
            <Link
              href="/contact"
              className="inline-flex items-center justify-between gap-10 rounded-xl bg-[var(--solensa-platinum)] px-6 py-4 text-sm font-semibold text-[var(--solensa-obsidian)] transition hover:bg-[var(--solensa-white)]"
            >
              Discuss Your Project <ArrowRight size={17} />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-between gap-10 rounded-xl border border-[var(--solensa-white)]/30 px-6 py-4 text-sm font-semibold transition hover:border-[var(--solensa-platinum)] hover:text-[var(--solensa-platinum)]"
            >
              Contact Our Team <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
