"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { ChevronDown, Menu, X, ArrowUpRight } from "lucide-react";
import { Logo } from "./logo";
import { divisions } from "@/lib/site";
import { markets } from "@/lib/international";
import { getVisibleCategoryIds, useMarket } from "@/components/market-provider";
import { LanguageSelector } from "@/components/language-selector";
import { useSiteTranslation } from "@/components/localized-content";

export function Header() {
  const { t, translateData } = useSiteTranslation();
  const [open,setOpen]=useState(false);
  const [mega,setMega]=useState<string|null>(null);
  const closeTimer=useRef<ReturnType<typeof setTimeout>|null>(null);
  const openMega=(name:string)=>{if(closeTimer.current)clearTimeout(closeTimer.current);setMega(name)};
  const closeMega=()=>{if(closeTimer.current)clearTimeout(closeTimer.current);closeTimer.current=setTimeout(()=>setMega(null),180)};
  const toggleMega=(name:string)=>{if(closeTimer.current)clearTimeout(closeTimer.current);setMega((current)=>current===name?null:name)};
  const { market, selectMarket } = useMarket();
  const localizedDivisions=translateData(divisions);
  const visibleDivisions=localizedDivisions.filter((division)=>getVisibleCategoryIds(market).includes(division.slug));
  const mobileLinks=[
    ["/",t("Home")],["/about",t("About Solensa")],["/our-vision",t("Our Vision")],["/mission-values",t("Mission & Values")],["/businesses",t("Our Businesses")],
    ["/businesses",t("Technology Services")],["/technology",t("Technology Library")],["/research",t("Research & Development")],["/leadership",t("Leadership")],
    ["/blog",t("Blog")],["/locations",t("Locations")],["/partnerships",t("Partnerships")],["/contact",t("Contact")],
  ];
  return(
    <header className="fixed inset-x-4 top-4 z-50 w-auto rounded-2xl border border-white/10 bg-[#101014]/95 text-[#F7F5EF] backdrop-blur-md">
      <div className="mx-auto flex h-24 max-w-[1440px] items-center justify-between px-4 sm:px-6 lg:px-12">
        <Logo light/>
        <nav aria-label={t("Main navigation")} className="hidden items-center gap-5 xl:flex">
          <Link className="nav-link" href="/">{t("Home")}</Link>
          <div className="relative" onMouseEnter={()=>openMega("corporate")} onMouseLeave={closeMega}>
            <button onClick={()=>toggleMega("corporate")} className="nav-link flex items-center gap-1">{t("Corporate")} <ChevronDown size={12}/></button>
            {mega==="corporate"&&<div className="absolute left-0 top-9 w-[270px] border border-white/10 bg-[#17171D] p-3 shadow-2xl">{[["/about","About Solensa","Company overview"],["/our-vision","Our Vision","Long-term direction"],["/mission-values","Mission & Values","Purpose and principles"],["/corporate-strategy","Corporate Strategy","Strategic priorities"],["/leadership","Leadership & Governance","Founding leadership"],["/our-approach","Our Approach","How we work"]].map(([href,title,desc])=><Link key={href} href={href} onClick={()=>setMega(null)} className="block px-4 py-3 hover:bg-white/8"><span className="block text-sm">{t(title)}</span><span className="mt-1 block text-[10px] text-[#C59DFF]">{t(desc)}</span></Link>)}</div>}
          </div>
          <div className="relative" onMouseEnter={()=>openMega("businesses")} onMouseLeave={closeMega}>
            <button onClick={()=>toggleMega("businesses")} className="nav-link flex items-center gap-1">{t("Services")} <ChevronDown size={12}/></button>
            {mega==="businesses"&&<div className="absolute left-1/2 top-9 w-[720px] -translate-x-1/2 grid grid-cols-2 gap-px border border-white/10 bg-[#17171D] p-2 shadow-2xl">{visibleDivisions.map((d)=><Link key={d.slug} href={`/businesses/${d.slug}${market?`?market=${market.slug}`:""}`} onClick={()=>setMega(null)} className="px-5 py-4 hover:bg-white/8"><span className="block text-[10px] tracking-[.15em] text-[#C59DFF]">{d.number}</span><span className="mt-1 block text-sm">{d.title}</span></Link>)}</div>}
          </div>
          <Link className="nav-link" href="/technology">{t("Technology")}</Link>
          <Link className="nav-link" href="/research">{t("R&D")}</Link>
          <Link className="nav-link" href="/blog">{t("Blog")}</Link>
          <div className="relative" onMouseEnter={()=>openMega("locations")} onMouseLeave={closeMega}>
            <button onClick={()=>toggleMega("locations")} className="nav-link flex items-center gap-1">{t("Locations")} <ChevronDown size={12}/></button>
            {mega==="locations"&&<div className="absolute right-0 top-9 grid w-[540px] grid-cols-2 gap-px border border-white/10 bg-[#17171D] p-2 shadow-2xl">{markets.map((item)=><Link key={item.slug} href={`/locations/${item.slug}`} onClick={()=>{selectMarket(item.slug);setMega(null);setOpen(false)}} className="px-5 py-4 text-sm hover:bg-white/8">{t(item.name)}<span className="ml-2 text-[10px] text-[#C59DFF]">{item.isoCode}</span></Link>)}</div>}
          </div>
          <LanguageSelector />
        </nav>
        <Link href="/contact" className="hidden items-center gap-3 border border-white/35 px-5 py-3 text-xs font-semibold tracking-wide transition hover:bg-[#F7F5EF] hover:text-[#17171D] lg:flex">{t("Business Inquiry")} <ArrowUpRight size={15}/></Link>
        <button aria-label={open?t("Close menu"):t("Open menu")} aria-expanded={open} onClick={()=>setOpen(!open)} className="lg:flex xl:hidden">{open?<X/>:<Menu/>}</button>
      </div>
      {open&&<nav aria-label={t("Mobile navigation")} className="absolute left-0 top-24 h-[calc(100vh-7rem)] w-full overflow-y-auto rounded-b-2xl border-x border-b border-white/10 bg-[#17171D] px-6 py-8 xl:hidden">{mobileLinks.map(([href,label])=><Link key={href} href={href} onClick={()=>setOpen(false)} className="block border-b border-white/10 py-4 font-serif text-xl">{label}</Link>)}<div className="pt-6"><LanguageSelector/></div></nav>}
    </header>
  );
}
