"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { CatalogItem } from "@/lib/catalog";
import { useSiteTranslation } from "@/components/localized-content";

export function ServiceTemplate({ item, related }: { item: CatalogItem & { divisionSlug?: string }; related: CatalogItem[] }) {
  const { t, translateData } = useSiteTranslation();
  const localizedItem = translateData(item);
  const localizedRelated = translateData(related);
  const base = localizedItem.divisionSlug ?? "research-development";
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: localizedItem.title,
    description: localizedItem.description,
    category: localizedItem.division,
    provider: {
      "@type": "Organization",
      name: "Solensa Enterprise",
      url: "https://solensaenterprise.com",
    },
    areaServed: "Worldwide",
  };
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
      />
      <section className="relative min-h-[680px] bg-[#17171D] text-[#F7F5EF]">
        <Image fill priority src={item.image} alt={`${item.title} technology environment`} sizes="100vw" className="object-cover opacity-45"/>
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(16,16,20,.96),rgba(16,16,20,.32))]"/>
        <div className="container-main relative flex min-h-[680px] items-end pb-16 pt-36">
          <div className="max-w-5xl">
            <Link href={`/businesses/${base}`} className="eyebrow mb-7 block text-[#DCC7FF]">{localizedItem.division}</Link>
            <h1 className="display text-6xl sm:text-7xl lg:text-[88px]">{localizedItem.headline}</h1>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-white/72">{localizedItem.description}</p>
            <Link href="/contact" className="mt-9 inline-flex items-center gap-8 bg-[#F7F5EF] px-6 py-4 text-sm font-semibold text-[#17171D]">{t("Discuss this capability")} <ArrowRight size={17}/></Link>
          </div>
        </div>
      </section>

      <nav aria-label={t("Breadcrumb")} className="border-b border-[#17171D]/12 bg-[#F7F5EF]"><div className="container-main flex gap-3 py-4 text-xs text-[#252722]/55"><Link href="/">{t("Home")}</Link><span>/</span><Link href="/businesses">{t("Businesses")}</Link><span>/</span><Link href={`/businesses/${base}`}>{localizedItem.division}</Link><span>/</span><span className="text-[#17171D]">{localizedItem.title}</span></div></nav>

      <section className="bg-[#F7F5EF] py-24 lg:py-32"><div className="container-main grid gap-12 lg:grid-cols-[.68fr_1.32fr]"><p className="eyebrow text-[#6D42B8]">{t("The Business Problem")}</p><div><h2 className="display max-w-4xl text-5xl text-[#17171D] sm:text-6xl">{t("Turning a defined need into a dependable capability.")}</h2><p className="mt-8 max-w-3xl text-lg leading-9 text-[#252722]/68">{localizedItem.problem}</p></div></div></section>

      <section className="bg-[#17171D] py-24 text-[#F7F5EF]"><div className="container-main"><p className="eyebrow mb-10 text-[#DCC7FF]">{t("Service Capabilities")}</p><div className="grid border-t border-white/15 md:grid-cols-2">{localizedItem.capabilities.map((capability,index)=><div key={capability} className="border-b border-white/15 py-7 md:odd:border-r md:odd:pr-8 md:even:pl-8"><span className="mr-6 text-xs text-[#C59DFF]">{String(index+1).padStart(2,"0")}</span><h2 className="inline font-serif text-2xl">{capability}</h2></div>)}</div></div></section>

      <section className="bg-[#EDE4FF] py-24 lg:py-32"><div className="container-main grid gap-12 lg:grid-cols-2"><div><p className="eyebrow mb-6 text-[#17171D]">{t("Approach & Methodology")}</p><h2 className="display text-5xl text-[#17171D]">{t("A clear path from discovery to delivery.")}</h2></div><ol className="grid grid-cols-2 gap-px bg-[#17171D]/15">{["Discover","Define","Engineer","Validate"].map((stage,index)=><li key={stage} className="bg-[#EDE4FF] p-7"><span className="text-xs text-[#6D42B8]">0{index+1}</span><h3 className="mt-10 font-serif text-3xl text-[#17171D]">{t(stage)}</h3></li>)}</ol></div></section>

      <section className="bg-[#F7F5EF] py-24"><div className="container-main grid gap-12 lg:grid-cols-2"><div><p className="eyebrow mb-6 text-[#6D42B8]">{t("Relevant Technologies")}</p><div className="flex flex-wrap gap-3">{localizedItem.technologies.map((technology)=><Link key={technology} href="/technology" className="border border-[#17171D]/20 px-4 py-3 text-sm text-[#17171D]">{technology}</Link>)}</div></div><div><p className="eyebrow mb-6 text-[#6D42B8]">{t("Industry Applications")}</p><div className="grid grid-cols-2 gap-px bg-[#17171D]/15">{localizedItem.industries.map((industry)=><Link href="/industries" key={industry} className="bg-[#F7F5EF] p-5 text-sm text-[#17171D]">{industry}</Link>)}</div></div></div></section>

      <section className="relative min-h-[520px] overflow-hidden bg-[#5424BB]"><Image fill src={localizedItem.image} alt="" sizes="100vw" className="object-cover opacity-35"/><div className="absolute inset-0 bg-[#101014]/25"/><div className="container-main relative flex min-h-[520px] items-center"><div className="max-w-3xl text-[#F7F5EF]"><p className="eyebrow mb-6 text-[#DCC7FF]">{t("Potential Outcomes")}</p><h2 className="display text-5xl sm:text-6xl">{t("More clarity, stronger integration and an architecture prepared for change.")}</h2></div></div></section>

      <section className="bg-[#F7F5EF] py-24"><div className="container-main"><p className="eyebrow mb-10 text-[#6D42B8]">{t("Related Services")}</p><div className="grid gap-px bg-[#17171D]/15 md:grid-cols-3">{localizedRelated.map((service)=><Link key={service.slug} href={`/services/${base}/${service.slug}`} className="group bg-[#F7F5EF] p-8"><span className="text-xs text-[#6D42B8]">{service.title}</span><h3 className="mt-16 font-serif text-3xl text-[#17171D]">{service.headline}</h3><ArrowUpRight className="mt-8" size={20}/></Link>)}</div></div></section>

      <section className="bg-[#17171D] py-20 text-[#F7F5EF]"><div className="container-main grid gap-10 lg:grid-cols-2"><div><p className="eyebrow mb-6 text-[#DCC7FF]">{t("Frequently Asked Questions")}</p><h2 className="display text-5xl">{t("Common considerations.")}</h2></div><div className="divide-y divide-white/15">{[
        [`How is ${item.title.toLowerCase()} scoped?`,"Scope is established through requirements discovery, existing-system review and alignment with the intended operational outcome."],
        ["Can this integrate with existing systems?","Integration requirements are addressed as part of the technical assessment and solution architecture."],
        ["How do projects typically progress?","Work generally moves through discovery, definition, engineering, validation and operational handover."],
      ].map(([q,a])=><details key={q} className="group py-5"><summary className="cursor-pointer list-none font-serif text-xl">{t(q)}<span className="float-right">+</span></summary><p className="mt-4 max-w-xl text-sm leading-7 text-white/60">{t(a)}</p></details>)}</div></div></section>

      <section className="bg-[#EDE4FF] py-20 text-[#17171D]"><div className="container-main flex flex-col gap-8 md:flex-row md:items-center md:justify-between"><h2 className="display max-w-3xl text-5xl">{t("Explore what this capability could make possible.")}</h2><Link href="/contact" className="inline-flex shrink-0 items-center gap-8 bg-[#17171D] px-7 py-5 text-sm font-semibold text-[#F7F5EF]">{t("Start an inquiry")} <ArrowUpRight size={17}/></Link></div></section>
    </>
  );
}
