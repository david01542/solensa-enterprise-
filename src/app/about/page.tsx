import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = {
  title: "About Our Technology & Innovation Company",
  description:
    "Learn about Solensa Enterprise, our software engineering, artificial intelligence, applied research and responsible technology vision.",
  keywords: [
    "technology and innovation company",
    "software engineering company",
    "artificial intelligence company",
    "applied research team",
  ],
  alternates: { canonical: "/en/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHero eyebrow="About Solensa Enterprise" title="Built for technology and innovation." description="Solensa Enterprise develops software, artificial intelligence and digital capabilities through applied research and engineering." image="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=2200&q=85" imageAlt="Software and technology development workspace"/>
      <section className="bg-[#F5F2E9] py-24 lg:py-32"><div className="container-main grid gap-12 lg:grid-cols-[.7fr_1.3fr]"><p className="eyebrow text-[#6D42B8]">Company Overview</p>      <div><h2 className="display text-5xl text-[#17171D] sm:text-6xl">Connected expertise. Practical outcomes.</h2><p className="mt-8 max-w-3xl text-lg leading-9 text-[#242722]/68">Solensa Enterprise brings together digital transformation, software development, artificial intelligence and research. Our teams connect technical exploration with practical solutions for organizational needs.</p></div></div></section>
      <section className="bg-[#17171D] py-24 text-[#F5F2E9]"><div className="container-main grid gap-px bg-white/10 md:grid-cols-3">{[["Our Mission","To develop technology and engineering solutions that help organizations address complex challenges."],["Our Vision","To become a trusted technology group advancing useful, responsible innovation."],["Our Philosophy","Long-term capability grows through disciplined research, thoughtful engineering and continuous learning."]].map(([title,text]) => <div key={title} className="bg-[#17171D] p-10"><h2 className="font-serif text-4xl">{title}</h2><p className="mt-8 leading-8 text-white/65">{text}</p></div>)}</div></section>
      <section className="bg-[#EDE4FF] py-24 lg:py-32"><div className="container-main"><p className="eyebrow mb-6 text-[#5424BB]">Core Values</p><h2 className="display max-w-3xl text-5xl text-[#17171D] sm:text-6xl">Principles for responsible progress.</h2><div className="mt-14 grid border-y border-[#17171D]/20 sm:grid-cols-2 lg:grid-cols-3">{["Innovation","Integrity","Engineering excellence","Research","Accountability","Long-term thinking"].map((value,index)=><div key={value} className="border-b border-[#17171D]/20 p-8 sm:border-r lg:nth-[3n]:border-r-0"><span className="text-xs text-[#5424BB]">0{index+1}</span><h3 className="mt-10 font-serif text-3xl text-[#17171D]">{value}</h3></div>)}</div></div></section>
      <section className="bg-[#F5F2E9] py-24 lg:py-32"><div className="container-main grid gap-14 lg:grid-cols-2"><div><p className="eyebrow mb-6 text-[#6D42B8]">Business Philosophy</p><h2 className="display text-5xl text-[#17171D]">Research connected to implementation.</h2></div><div className="space-y-8 text-base leading-8 text-[#242722]/68"><p>We view technology development as an integrated process. Research, software, data and organizational needs must inform one another.</p><p>Our long-term strategy emphasizes thoughtful experimentation, engineering discipline and responsible innovation.</p></div></div></section>
      <section className="border-t border-[#17171D]/15 bg-[#F5F2E9] py-24"><div className="container-main"><p className="eyebrow mb-10 text-[#6D42B8]">Corporate Timeline</p><div className="grid gap-8 md:grid-cols-4">{[["Founding","Established by Ali Hamza, Ali Hussain and Sajeel Amjad."],["Formation","A unified direction for research, software and engineering."],["Expansion","Continued development across emerging technology domains."],["Long Term","A globally minded technology group in formation."]].map(([year,text])=><div key={year} className="border-t border-[#17171D] pt-5"><h3 className="font-serif text-3xl text-[#17171D]">{year}</h3><p className="mt-4 text-sm leading-7 text-[#242722]/60">{text}</p></div>)}</div></div></section>
    </>
  );
}
