import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { divisions } from "@/lib/site";
import { getAvailableCategoryIds, slugifyService } from "@/lib/international";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return divisions.map((division) => ({ slug: division.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const division = divisions.find((item) => item.slug === slug);
  return division ? { title: division.title, description: division.description } : { title: "Division" };
}

export default async function DivisionPage({ params }: Props) {
  const { slug } = await params;
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#17171D]" />}>
      <AvailableDivisionPage slug={slug} />
    </Suspense>
  );
}

async function AvailableDivisionPage({ slug }: { slug: string }) {
  const selectedMarket = null;
  const availableCategoryIds = getAvailableCategoryIds(selectedMarket);
  const division = divisions.find((item) => item.slug === slug);
  if (!division || !availableCategoryIds.includes(slug)) notFound();
  const related = divisions
    .filter((item) => item.slug !== slug && availableCategoryIds.includes(item.slug))
    .slice(0, 3);

  return (
    <>
      <section className="relative min-h-[680px] bg-[#17171D] text-[#F5F2E9]">
        <Image fill priority src={division.image} alt="" className="object-cover opacity-45"/>
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(23,23,29,.92),rgba(23,23,29,.22))]"/>
        <div className="container-main relative flex min-h-[680px] items-end pb-16 pt-36"><div className="max-w-4xl"><p className="eyebrow mb-7 text-[#C59DFF]">Division {division.number}</p><h1 className="display text-6xl sm:text-7xl lg:text-[88px]">{division.title}</h1><p className="mt-7 max-w-2xl text-lg leading-8 text-white/72">{division.description}</p><Link href="/contact" className="mt-9 inline-flex items-center gap-8 bg-[#F5F2E9] px-6 py-4 text-sm font-semibold text-[#17171D]">Discuss an inquiry <ArrowRight size={17}/></Link></div></div>
      </section>
      <section className="bg-[#F5F2E9] py-24 lg:py-32"><div className="container-main grid gap-12 lg:grid-cols-[.7fr_1.3fr]"><p className="eyebrow text-[#6D42B8]">Division Overview</p><div><h2 className="display max-w-3xl text-5xl text-[#17171D] sm:text-6xl">Integrated capability for consequential work.</h2><p className="mt-8 max-w-2xl leading-8 text-[#242722]/68">{division.description} This division contributes to a broader technology ecosystem rather than operating as a standalone commercial category.</p></div></div></section>
      <section className="bg-[#17171D] py-24 text-[#F5F2E9]"><div className="container-main"><p className="eyebrow mb-10 text-[#C59DFF]">Capabilities & Services</p><div className="grid border-t border-white/15 md:grid-cols-2">{division.services.map((service,index)=>{const serviceSlug=slugifyService(service);return <Link key={service} href={`/services/${slug}/${serviceSlug}`} className="group flex items-center justify-between border-b border-white/15 py-7 md:odd:border-r md:odd:pr-8 md:even:pl-8"><div><span className="mr-6 text-xs text-[#C59DFF]">{String(index+1).padStart(2,"0")}</span><h3 className="inline font-serif text-2xl">{service}</h3></div><ArrowUpRight size={17} className="opacity-0 transition group-hover:opacity-100"/></Link>})}</div></div></section>
      <section className="bg-[#EDE4FF] py-24 lg:py-32"><div className="container-main grid gap-12 lg:grid-cols-2"><div><p className="eyebrow mb-6 text-[#5424BB]">Applications</p><h2 className="display text-5xl text-[#17171D]">Designed around real operating environments.</h2></div><p className="max-w-xl text-lg leading-9 text-[#242722]/70">Applications are explored across enterprise systems, industrial environments, emerging products and research-led initiatives. Technical scope is developed collaboratively rather than presented as a fixed, pre-packaged product.</p></div></section>
      <section className="bg-[#F5F2E9] py-24"><div className="container-main"><p className="eyebrow mb-10 text-[#6D42B8]">Related Technologies</p><div className="grid gap-px bg-[#17171D]/15 md:grid-cols-3">{related.map((item)=><Link key={item.slug} href={`/businesses/${item.slug}`} className="group bg-[#F5F2E9] p-8"><span className="text-xs text-[#6D42B8]">{item.number}</span><h3 className="mt-16 font-serif text-3xl text-[#17171D]">{item.title}</h3><ArrowUpRight className="mt-10" size={20}/></Link>)}</div></div></section>
      <section className="bg-[#17171D] py-20 text-[#F5F2E9]"><div className="container-main flex flex-col gap-8 md:flex-row md:items-center md:justify-between"><h2 className="display text-5xl">Discuss a technology inquiry.</h2><Link href="/contact" className="inline-flex items-center gap-8 border border-white/30 px-6 py-4 text-sm">Make an inquiry <ArrowUpRight size={17}/></Link></div></section>
    </>
  );
}
