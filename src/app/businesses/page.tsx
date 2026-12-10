import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ServicesDirectory } from "@/components/services-directory";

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
      <section className="relative overflow-hidden bg-[#10232D] text-[#FBF7F3]">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_82%_28%,rgba(236,136,102,0.22),transparent_46%)]"
        />
        <div className="container-main relative flex min-h-[540px] items-end pb-16 pt-36">
          <div className="max-w-5xl">
            <p className="eyebrow mb-7 text-[#F4A588]">Solensa Enterprise Services</p>
            <h1 className="display text-5xl sm:text-7xl lg:text-[88px]">
              Technology Capabilities. Built for What&apos;s Next.
            </h1>
            <p className="mt-8 max-w-3xl text-lg leading-8 text-[#FBF7F3]/76">
              From enterprise software and intelligent automation to artificial intelligence and
              applied research, Solensa Enterprise brings together multidisciplinary capabilities
              to address complex business and technological challenges.
            </p>
            <Link
              href="#service-directory"
              className="mt-9 inline-flex items-center gap-6 border-b border-[#F4A588]/45 pb-3 text-sm font-semibold text-[#F4A588] transition hover:border-[#FBF7F3] hover:text-[#FBF7F3]"
            >
              Explore capabilities <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>
      <div id="service-directory">
        <ServicesDirectory />
      </div>
      <section className="bg-[#162E3A] py-24 text-[#FBF7F3]">
        <div className="container-main grid items-center gap-10 lg:grid-cols-[1fr_auto]">
          <div>
            <p className="eyebrow mb-6 text-[#F4A588]">Start a Conversation</p>
            <h2 className="display max-w-4xl text-5xl sm:text-7xl">
              Have a Challenge Worth Solving?
            </h2>
            <p className="mt-7 max-w-2xl leading-8 text-[#FBF7F3]/72">
              Let&apos;s explore how intelligent software, engineering and emerging technologies can
              help turn your ideas into practical solutions.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
            <Link
              href="/contact"
              className="inline-flex items-center justify-between gap-10 rounded-xl bg-[#EC8866] px-6 py-4 text-sm font-semibold text-[#10232D] transition hover:bg-[#FBF7F3]"
            >
              Discuss Your Project <ArrowRight size={17} />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-between gap-10 rounded-xl border border-[#FBF7F3]/30 px-6 py-4 text-sm font-semibold transition hover:border-[#F4A588] hover:text-[#F4A588]"
            >
              Contact Our Team <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
