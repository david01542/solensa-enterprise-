import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
export const metadata: Metadata = { title: "Research & Development", description: "Applied technology research, experimental engineering and product development." };
export default function ResearchPage() {
  const areas=["Applied technology research","Artificial intelligence research","Software research","Data systems research","Product development","Emerging technology","Experimental engineering","Technology evaluation"];
  return (<><PageHero eyebrow="Research & Development" title="Research for practical innovation." description="Applied research connects technical questions, experimentation and engineering to explore useful technology solutions." image="https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=2200&q=85" imageAlt="Technology research laboratory and experimental engineering"/>
    <section className="bg-[#F7F5EF] py-24"><div className="container-main grid gap-12 lg:grid-cols-[.7fr_1.3fr]"><p className="eyebrow text-[#6D42B8]">Research Programs</p><div className="grid gap-px bg-[#17171D]/15 md:grid-cols-2">{areas.map((area,index)=><div key={area} className="bg-[#F7F5EF] p-8"><span className="text-xs text-[#6D42B8]">0{index+1}</span><h2 className="mt-12 font-serif text-3xl text-[#17171D]">{area}</h2></div>)}</div></div></section>
    <section className="bg-[#17171D] py-24 text-[#F7F5EF]"><div className="container-main grid gap-12 lg:grid-cols-2"><div><p className="eyebrow mb-6 text-[#DCC7FF]">Research Philosophy</p><h2 className="display text-5xl sm:text-6xl">Evidence, iteration and practical learning.</h2></div><p className="text-lg leading-9 text-white/65">Research at Solensa Enterprise explores technical possibilities and evaluates how emerging ideas can address real organizational needs. Disciplined experimentation helps turn promising questions into informed engineering decisions.</p></div></section>
  </>);
}
