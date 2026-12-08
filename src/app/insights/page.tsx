import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { articles } from "@/lib/site";
export const metadata: Metadata = { title: "Insights", description: "Technology insights, research articles and engineering perspectives from Solensa Enterprise." };
export default function InsightsPage() {
  return (<><PageHero eyebrow="Insights & Publications" title="Ideas for a changing technology landscape." description="Analysis and perspectives across artificial intelligence, software, engineering and applied research." image="https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=2200&q=85" imageAlt="Editorial writing and research publications workspace"/>
    <section className="bg-[#17171D] py-24 text-[#F5F2E9]"><div className="container-main"><div className="mb-10 flex gap-6 overflow-x-auto text-xs"><button className="border-b border-[#C59DFF] pb-3 text-[#C59DFF]">All Insights</button><button className="pb-3 text-white/55">Technology</button><button className="pb-3 text-white/55">Research</button><button className="pb-3 text-white/55">Engineering</button><button className="pb-3 text-white/55">Industry</button></div><div className="grid gap-px bg-white/10 md:grid-cols-2 lg:grid-cols-3">{articles.map((article)=><Link key={article.slug} href={`/insights/${article.slug}`} className="group min-h-[420px] bg-[#17171D] p-8 transition hover:bg-[#5424BB]"><p className="text-xs text-[#C59DFF]">{article.category}</p><h2 className="mt-24 font-serif text-4xl leading-tight">{article.title}</h2><p className="mt-5 text-sm leading-7 text-white/60">{article.excerpt}</p><div className="mt-10 flex justify-between border-t border-white/10 pt-5 text-xs text-white/45"><span>{article.read}</span><ArrowUpRight size={16}/></div></Link>)}</div></div></section>
  </>);
}
