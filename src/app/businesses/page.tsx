import type { Metadata } from "next";
import Image from "next/image";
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
  alternates: { canonical: "/en/businesses" },
};

export default function BusinessesPage() {
  return (
    <>
      <section className="relative min-h-[650px] bg-[#17171D] text-[#F7F5EF]">
        <Image fill priority src="https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=2200&q=90" alt="Advanced engineering and technology infrastructure" sizes="100vw" className="object-cover opacity-38"/>
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(16,16,20,.94),rgba(16,16,20,.28))]"/>
        <div className="container-main relative flex min-h-[650px] items-end pb-16 pt-36">
          <div className="max-w-5xl">
            <p className="eyebrow mb-7 text-[#DCC7FF]">Solensa Enterprise Services</p>
            <h1 className="display text-6xl sm:text-7xl lg:text-[88px]">Technology Capabilities. Built for What&apos;s Next.</h1>
            <p className="mt-8 max-w-3xl text-lg leading-8 text-white/72">From enterprise software and intelligent automation to artificial intelligence and applied research, Solensa Enterprise brings together multidisciplinary capabilities to address complex business and technological challenges.</p>
            <Link href="#service-directory" className="mt-9 inline-flex items-center gap-8 border-b border-white/35 pb-3 text-sm font-semibold">Explore capabilities <ArrowRight size={17}/></Link>
          </div>
        </div>
      </section>
      <div id="service-directory"><ServicesDirectory/></div>
      <section className="bg-[#17171D] py-24 text-[#F7F5EF]">
        <div className="container-main grid items-center gap-10 lg:grid-cols-[1fr_auto]">
          <div>
            <p className="eyebrow mb-6 text-[#C59DFF]">Start a Conversation</p>
            <h2 className="display max-w-4xl text-5xl sm:text-7xl">Have a Challenge Worth Solving?</h2>
            <p className="mt-7 max-w-2xl leading-8 text-white/65">Let&apos;s explore how intelligent software, engineering and emerging technologies can help turn your ideas into practical solutions.</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
            <Link href="/contact" className="inline-flex items-center justify-between gap-10 bg-[#F7F5EF] px-6 py-4 text-sm font-semibold text-[#17171D]">Discuss Your Project <ArrowRight size={17}/></Link>
            <Link href="/contact" className="inline-flex items-center justify-between gap-10 border border-white/30 px-6 py-4 text-sm font-semibold">Contact Our Team <ArrowRight size={17}/></Link>
          </div>
        </div>
      </section>
    </>
  );
}
