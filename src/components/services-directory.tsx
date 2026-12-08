"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Search } from "lucide-react";
import { divisions } from "@/lib/site";
import { getVisibleCategoryIds, useMarket } from "@/components/market-provider";
import { useSiteTranslation } from "@/components/localized-content";

export function ServicesDirectory() {
  const { t, translateData } = useSiteTranslation();
  const [query,setQuery]=useState("");
  const [active,setActive]=useState("all");
  const { market } = useMarket();
  const visibleCategoryIds=getVisibleCategoryIds(market);
  const availableDivisions=useMemo(
    ()=>translateData(divisions).filter((division)=>visibleCategoryIds.includes(division.slug)),
    [visibleCategoryIds,translateData],
  );
  const effectiveActive=active==="all"||availableDivisions.some((division)=>division.slug===active)?active:"all";
  const filtered=useMemo(()=>availableDivisions.filter((division)=>{
    const category=effectiveActive==="all"||division.slug===effectiveActive;
    const needle=query.trim().toLowerCase();
    const matches=!needle||division.title.toLowerCase().includes(needle)||division.description.toLowerCase().includes(needle)||division.services.some((service)=>service.toLowerCase().includes(needle));
    return category&&matches;
  }),[query,effectiveActive,availableDivisions]);

  return (
    <>
      <section className="bg-[#F7F5EF] pb-8 pt-20">
        <div className="container-main">
          <div className="grid gap-8 border-y border-[#17171D]/15 py-6 md:grid-cols-[1fr_360px] md:items-center">
            <div className="flex gap-2 overflow-x-auto" aria-label={t("Filter services")}>
              <button onClick={()=>setActive("all")} className={`shrink-0 px-4 py-2 text-xs font-bold ${effectiveActive==="all"?"bg-[#17171D] text-[#F7F5EF]":"border border-[#17171D]/20 text-[#17171D]"}`}>{t("All Capabilities")}</button>
              {availableDivisions.map((division)=><button key={division.slug} onClick={()=>setActive(division.slug)} className={`shrink-0 px-4 py-2 text-xs font-bold ${effectiveActive===division.slug?"bg-[#17171D] text-[#F7F5EF]":"border border-[#17171D]/20 text-[#17171D]"}`}>{division.title}</button>)}
            </div>
            <label className="flex items-center border-b border-[#17171D]/30 px-1">
              <Search size={16} className="text-[#6D42B8]" aria-hidden="true"/>
              <span className="sr-only">{t("Search services")}</span>
              <input value={query} onChange={(event)=>setQuery(event.target.value)} placeholder={t("Search capabilities")} className="w-full bg-transparent px-3 py-3 text-sm outline-none"/>
            </label>
          </div>
        </div>
      </section>

      <section className="bg-[#F7F5EF] pb-24">
        <div className="container-main">
          {filtered.map((division,index)=>(
            <article key={division.slug} className="border-t border-[#17171D]/20 py-10 lg:py-14">
              <div className={`grid items-stretch gap-0 lg:grid-cols-2 ${index%2?"lg:[&>*:first-child]:order-2":""}`}>
                <div className="relative min-h-[420px] overflow-hidden">
                  <Image fill src={division.image} alt={`${division.title} technology environment`} sizes="(max-width:1024px) 100vw,50vw" className="object-cover transition duration-700 hover:scale-[1.02]"/>
                  <span className="absolute left-6 top-6 bg-[#F7F5EF] px-4 py-3 text-xs font-bold tracking-[.16em] text-[#17171D]">{division.number}</span>
                </div>
                <div className="flex flex-col bg-[#17171D] p-8 text-[#F7F5EF] lg:p-12">
                  <p className="eyebrow text-[#C59DFF]">{division.short}</p>
                  <h2 className="mt-8 max-w-xl font-serif text-5xl leading-[1.02]">{division.title}</h2>
                  <p className="mt-6 max-w-xl leading-8 text-white/65">{division.description}</p>
                  <div className="mt-10 grid border-t border-white/12 sm:grid-cols-2">
                    {division.services.map((service)=>(
                      <Link key={service} href={`/services/${division.slug}/${service.toLowerCase().replace(/&/g,"and").replace(/\//g,"-").replace(/[^a-z0-9]+/g,"-").replace(/(^-|-$)/g,"")}${market?`?market=${market.slug}`:""}`} className="group flex items-center justify-between border-b border-white/12 py-3 text-sm text-white/78 transition hover:text-[#C59DFF]">
                        <span>{service}</span><ArrowRight size={14} className="ml-3 shrink-0 opacity-0 transition group-hover:opacity-100"/>
                      </Link>
                    ))}
                  </div>
                  <Link href={`/businesses/${division.slug}${market?`?market=${market.slug}`:""}`} className="mt-10 inline-flex w-fit items-center gap-8 border-b border-white/30 pb-3 text-sm font-semibold">{t("Discover division")} <ArrowUpRight size={17}/></Link>
                </div>
              </div>
            </article>
          ))}
          {filtered.length===0&&<div className="border-y border-[#17171D]/20 py-16 text-center"><p className="font-serif text-3xl text-[#17171D]">{t("No matching capabilities found.")}</p><button onClick={()=>{setQuery("");setActive("all")}} className="mt-6 text-sm font-bold underline">{t("Clear search")}</button></div>}
        </div>
      </section>
    </>
  );
}
