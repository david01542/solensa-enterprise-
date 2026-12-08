import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ArrowUpRight } from "lucide-react";
import { services } from "@/lib/catalog";
import { divisions } from "@/lib/site";
import { getAvailableCategoryIds, getAvailableServiceIds } from "@/lib/international";

type Props={params:Promise<{division:string}>};
export async function generateMetadata({params}:Props):Promise<Metadata>{
  const {division}=await params;
  const first=services.find((item)=>(item as typeof item&{divisionSlug:string}).divisionSlug===division);
  return first
    ? {
        title:`${first.division} Services & Solutions`,
        description:`Explore ${first.division} services from Solensa Enterprise, including custom implementation, systems integration, engineering support and business process optimization.`,
        keywords:[first.division,"enterprise services","technology solutions","custom implementation","systems integration"],
        alternates:{canonical:`/en/services/${division}`},
      }
    : {title:"Technology Services"};
}
export function generateStaticParams(){return divisions.map(({slug})=>({division:slug}))}
export default async function DivisionServicesPage({params}:Props){const {division}=await params;return <Suspense fallback={<div className="min-h-screen bg-[#17171D]"/>}><AvailableDivisionServices division={division}/></Suspense>}

async function AvailableDivisionServices({division}:{division:string}) {
  const selectedMarket=null;
  const availableCategories=getAvailableCategoryIds(selectedMarket);
  const availableServices=getAvailableServiceIds(selectedMarket);
  const group=divisions.find((item)=>item.slug===division);
  const items=services.filter((item)=>item.divisionSlug===division&&availableServices.includes(item.slug));
  if(!group||!availableCategories.includes(division)||!items.length)return notFound();
  return(<><section className="relative min-h-[560px] bg-[#17171D] pb-20 pt-36 text-[#F7F5EF]"><Image fill priority src={group.image} alt={`${group.title} technology environment`} sizes="100vw" className="object-cover opacity-40"/><div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(16,16,20,.94),rgba(16,16,20,.28))]"/><div className="container-main relative flex min-h-[560px] items-end"><div className="max-w-4xl pb-4"><p className="eyebrow mb-6 text-[#DCC7FF]">{items[0].division}</p><h1 className="display text-6xl sm:text-8xl">Specialist Services</h1><p className="mt-8 max-w-2xl leading-8 text-white/65">Explore capability areas within {items[0].division.toLowerCase()}.</p></div></div></section><section className="bg-[#F7F5EF] py-24"><div className="container-main grid gap-px bg-[#17171D]/15 md:grid-cols-2 lg:grid-cols-3">{items.map((item)=><Link key={item.slug} href={`/services/${division}/${item.slug}`} className="group relative min-h-[380px] overflow-hidden"><Image fill src={item.image} alt={`${item.title} capability`} sizes="(max-width:768px) 100vw,33vw" className="object-cover opacity-75 transition duration-700 group-hover:scale-[1.03]"/><div className="absolute inset-0 bg-gradient-to-t from-[#101014] to-transparent"/><div className="absolute bottom-0 p-7 text-[#F7F5EF]"><h2 className="font-serif text-3xl">{item.title}</h2><ArrowUpRight className="mt-6" size={20}/></div></Link>)}</div></section></>)
}
