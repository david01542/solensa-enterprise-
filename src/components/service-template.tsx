"use client";

import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { CatalogItem } from "@/lib/catalog";
import { useSiteTranslation } from "@/components/localized-content";
import { ServiceFluidFrame, serviceSceneForDetail } from "@/components/services/service-fluid-frame";
import { TechnologyStrip } from "@/components/services/technology-strip";
import { MarketAvailabilityNotice } from "@/components/market-availability-notice";
import { primaryServices } from "@/lib/service-architecture";

export function ServiceTemplate({
  item,
  related,
}: {
  item: CatalogItem & { divisionSlug?: string };
  related: CatalogItem[];
}) {
  const { t, translateData } = useSiteTranslation();
  const localizedItem = translateData(item);
  const localizedRelated = translateData(related);
  const base = localizedItem.divisionSlug ?? "research-development";
  const categoryNumber = String(Math.max(1, primaryServices.findIndex((service) => service.slug === base) + 1)).padStart(2, "0");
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
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
      />
      <section className="service-detail-hero relative overflow-hidden bg-[var(--solensa-obsidian)] text-[var(--solensa-white)]">
        <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(90deg,transparent_49.95%,rgba(229,233,236,.055)_50%,transparent_50.05%)]" />
        <div className="container-main relative">
          <nav aria-label={t("Breadcrumb")} className="service-detail-breadcrumb flex flex-wrap gap-3 text-xs text-[#B8BEC1]/75">
            <Link href="/" className="hover:text-white">{t("Home")}</Link><span>/</span><Link href="/services" className="hover:text-white">{t("Services")}</Link><span>/</span><Link href={`/businesses/${base}`} className="hover:text-white">{localizedItem.division}</Link><span>/</span><span className="font-medium text-white">{localizedItem.headline}</span>
          </nav>
          <div className="service-detail-hero-grid">
            <div className="service-detail-copy">
              <Link href={`/businesses/${base}`} className="eyebrow mb-5 block text-[#B8BEC1]">{localizedItem.division}</Link>
              <h1 className="display">{localizedItem.headline}</h1>
              <p>{localizedItem.description}</p>
              <div className="service-detail-actions">
                <Link href="/contact" className="service-detail-primary">{t("Discuss this capability")} <ArrowUpRight size={16} /></Link>
                <Link href="#service-capabilities" className="service-detail-secondary">{t("Explore capabilities")} <ArrowRight size={15} /></Link>
              </div>
              <MarketAvailabilityNotice categoryId={base} serviceId={localizedItem.slug} />
            </div>
            <ServiceFluidFrame scene={serviceSceneForDetail(base, localizedItem.slug)} number={categoryNumber} title={localizedItem.headline} />
          </div>
          <dl className="service-detail-facts">
            <div><dt>{t("Capability")}</dt><dd>{localizedItem.headline}</dd></div>
            <div><dt>{t("Service family")}</dt><dd>{localizedItem.division}</dd></div>
            <div><dt>{t("Engagement")}</dt><dd>{t("Scoped to requirements")}</dd></div>
            <div><dt>{t("Availability")}</dt><dd>{t("Confirmed by market")}</dd></div>
          </dl>
        </div>
      </section>

      <section className="bg-[var(--solensa-white)] py-24 lg:py-32">
        <div className="container-main grid gap-12 lg:grid-cols-[.68fr_1.32fr]">
          <p className="eyebrow text-[#737B80]">{t("The Business Problem")}</p>
          <div>
            <h2 className="display max-w-4xl text-5xl text-[var(--solensa-graphite)] sm:text-6xl">
              {t("Turning a defined need into a dependable capability.")}
            </h2>
            <p className="mt-8 max-w-3xl text-lg leading-9 text-[var(--solensa-graphite)]/72">{localizedItem.problem}</p>
          </div>
        </div>
      </section>

      <section id="service-capabilities" className="bg-[var(--solensa-graphite)] py-24 text-[var(--solensa-white)]">
        <div className="container-main">
          <p className="eyebrow mb-10 text-[#B8BEC1]">{t("Service Capabilities")}</p>
          <div className="grid border-t border-[var(--solensa-white)]/15">
            {localizedItem.capabilities.map((capability, index) => (
              <div
                key={capability}
                className="grid grid-cols-[48px_1fr_20px] items-center gap-4 border-b border-[var(--solensa-white)]/15 py-6 transition-colors hover:bg-[var(--solensa-white)]/[.035] sm:grid-cols-[64px_1fr_20px]"
              >
                <span className="text-[10px] font-semibold tracking-[.12em] text-[#B8BEC1]">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl">{capability}</h2>
                <ArrowUpRight aria-hidden="true" size={17} className="text-[#B8BEC1]" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#E1E4E4] py-24 lg:py-32">
        <div className="container-main grid gap-12 lg:grid-cols-2">
          <div>
            <p className="eyebrow mb-6 text-[#737B80]">{t("Approach & Methodology")}</p>
            <h2 className="display text-5xl text-[var(--solensa-graphite)]">
              {t("A clear path from discovery to delivery.")}
            </h2>
          </div>
          <ol className="grid grid-cols-2 gap-x-0 gap-y-4 lg:grid-cols-4">
            {["Discover", "Define", "Engineer", "Validate"].map((stage, index) => (
              <li
                key={stage}
                className="border-t border-[var(--solensa-graphite)]/22 bg-transparent px-4 py-6 first:pl-0 lg:first:pl-4"
              >
                <span className="text-xs font-semibold text-[#737B80]">0{index + 1}</span>
                <h3 className="mt-8 font-serif text-2xl text-[var(--solensa-graphite)]">{t(stage)}</h3>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-[var(--solensa-white)] py-24">
        <div className="container-main grid gap-12 lg:grid-cols-2">
          <div>
            <p className="eyebrow mb-6 text-[#737B80]">{t("Relevant Technologies")}</p>
            <TechnologyStrip technologies={localizedItem.technologies} />
          </div>
          <div>
            <p className="eyebrow mb-6 text-[#737B80]">{t("Industry Applications")}</p>
            <div className="grid grid-cols-2 gap-3">
              {localizedItem.industries.map((industry) => (
                <span
                  key={industry}
                  className="rounded-lg border border-[var(--solensa-graphite)]/12 bg-[#E1E4E4] p-5 text-sm text-[var(--solensa-graphite)]"
                >
                  {industry}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="relative min-h-[420px] overflow-hidden bg-[#B8BEC1] text-[var(--solensa-obsidian)]">
        <div className="container-main relative flex min-h-[420px] items-center py-20">
          <div className="max-w-3xl">
            <p className="eyebrow mb-6 text-[var(--solensa-obsidian)]/78">{t("Potential Outcomes")}</p>
            <h2 className="display text-5xl sm:text-6xl">
              {t("More clarity, stronger integration and an architecture prepared for change.")}
            </h2>
          </div>
        </div>
      </section>

      {localizedRelated.length > 0 && (
        <section className="bg-[#E1E4E4] py-24">
          <div className="container-main">
            <p className="eyebrow mb-10 text-[#737B80]">{t("Related Services")}</p>
            <div className="border-t border-[var(--solensa-graphite)]/20">
              {localizedRelated.map((service, index) => (
                <Link key={service.slug} href={`/services/${base}/${service.slug}`} className="group grid min-h-20 grid-cols-[42px_1fr_auto_20px] items-center gap-4 border-b border-[var(--solensa-graphite)]/15 py-4 text-[var(--solensa-obsidian)] transition-colors hover:bg-[var(--solensa-graphite)]/[.035] sm:grid-cols-[60px_1fr_minmax(180px,.7fr)_20px]">
                  <span className="text-[10px] font-semibold tracking-[.1em] text-[var(--solensa-gunmetal)]">{String(index + 1).padStart(2, "0")}</span>
                  <span className="font-serif text-xl sm:text-2xl">{service.title}</span>
                  <span className="hidden text-xs leading-6 text-[var(--solensa-graphite)]/70 sm:block">{service.description}</span>
                  <ArrowUpRight size={16} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="bg-[var(--solensa-graphite)] py-20 text-[var(--solensa-white)]">
        <div className="container-main grid gap-10 lg:grid-cols-2">
          <div>
            <p className="eyebrow mb-6 text-[#B8BEC1]">{t("Frequently Asked Questions")}</p>
            <h2 className="display text-5xl">{t("Common considerations.")}</h2>
          </div>
          <div className="divide-y divide-[var(--solensa-white)]/15">
            {[
              [
                `How is ${item.title.toLowerCase()} scoped?`,
                "Scope is established through requirements discovery, existing-system review and alignment with the intended operational outcome.",
              ],
              [
                "Can this integrate with existing systems?",
                "Integration requirements are addressed as part of the technical assessment and solution architecture.",
              ],
              [
                "How do projects typically progress?",
                "Work generally moves through discovery, definition, engineering, validation and operational handover.",
              ],
            ].map(([q, a]) => (
              <details key={q} className="group py-5">
                <summary className="cursor-pointer list-none font-serif text-xl">
                  {t(q)}
                  <span className="float-right text-[#B8BEC1]">+</span>
                </summary>
                <p className="mt-4 max-w-xl text-sm leading-7 text-[var(--solensa-white)]/68">{t(a)}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#E1E4E4] py-20 text-[var(--solensa-graphite)]">
        <div className="container-main flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <h2 className="display max-w-3xl text-5xl">
            {t("Explore what this capability could make possible.")}
          </h2>
          <Link
            href="/contact"
            className="inline-flex shrink-0 items-center gap-8 rounded-xl bg-[var(--solensa-graphite)] px-7 py-5 text-sm font-semibold text-[var(--solensa-white)] transition hover:bg-[#737B80]"
          >
            {t("Start an inquiry")} <ArrowUpRight size={17} />
          </Link>
        </div>
      </section>
    </>
  );
}
