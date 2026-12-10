"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { CatalogItem } from "@/lib/catalog";
import { EditorialCapabilityCard } from "@/components/editorial-capability-card";
import { useSiteTranslation } from "@/components/localized-content";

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
      <section className="relative min-h-[600px] overflow-hidden bg-[#10232D] text-[#FBF7F3]">
        <Image
          fill
          priority
          src={item.image}
          alt={`${item.title} technology environment`}
          sizes="100vw"
          className="object-cover opacity-25"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_84%_22%,rgba(236,136,102,0.22),transparent_46%),linear-gradient(90deg,rgba(16,35,45,0.96),rgba(16,35,45,0.45))]"
        />
        <div className="container-main relative flex min-h-[600px] items-end pb-16 pt-36">
          <div className="max-w-5xl">
            <Link href={`/businesses/${base}`} className="eyebrow mb-7 block text-[#F4A588]">
              {localizedItem.division}
            </Link>
            <h1 className="display text-5xl sm:text-7xl lg:text-[84px]">{localizedItem.headline}</h1>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-[#FBF7F3]/76">{localizedItem.description}</p>
            <Link
              href="/contact"
              className="mt-9 inline-flex items-center gap-6 rounded-xl bg-[#EC8866] px-6 py-4 text-sm font-semibold text-[#10232D] transition duration-500 hover:bg-[#FBF7F3]"
            >
              {t("Discuss this capability")} <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      <nav aria-label={t("Breadcrumb")} className="border-b border-[#162E3A]/12 bg-[#FBF7F3]">
        <div className="container-main flex flex-wrap gap-3 py-4 text-xs text-[#162E3A]/62">
          <Link href="/" className="hover:text-[#B94B2B]">{t("Home")}</Link>
          <span>/</span>
          <Link href="/businesses" className="hover:text-[#B94B2B]">{t("Businesses")}</Link>
          <span>/</span>
          <Link href={`/businesses/${base}`} className="hover:text-[#B94B2B]">{localizedItem.division}</Link>
          <span>/</span>
          <span className="font-medium text-[#162E3A]">{localizedItem.title}</span>
        </div>
      </nav>

      <section className="bg-[#FBF7F3] py-24 lg:py-32">
        <div className="container-main grid gap-12 lg:grid-cols-[.68fr_1.32fr]">
          <p className="eyebrow text-[#B94B2B]">{t("The Business Problem")}</p>
          <div>
            <h2 className="display max-w-4xl text-5xl text-[#162E3A] sm:text-6xl">
              {t("Turning a defined need into a dependable capability.")}
            </h2>
            <p className="mt-8 max-w-3xl text-lg leading-9 text-[#162E3A]/72">{localizedItem.problem}</p>
          </div>
        </div>
      </section>

      <section className="bg-[#162E3A] py-24 text-[#FBF7F3]">
        <div className="container-main">
          <p className="eyebrow mb-10 text-[#F4A588]">{t("Service Capabilities")}</p>
          <div className="grid border-t border-[#FBF7F3]/15 md:grid-cols-2">
            {localizedItem.capabilities.map((capability, index) => (
              <div
                key={capability}
                className="border-b border-[#FBF7F3]/15 py-7 md:odd:border-r md:odd:pr-8 md:even:pl-8"
              >
                <span className="mr-6 text-xs text-[#F4A588]">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h2 className="inline font-serif text-2xl">{capability}</h2>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#FDECE2] py-24 lg:py-32">
        <div className="container-main grid gap-12 lg:grid-cols-2">
          <div>
            <p className="eyebrow mb-6 text-[#B94B2B]">{t("Approach & Methodology")}</p>
            <h2 className="display text-5xl text-[#162E3A]">
              {t("A clear path from discovery to delivery.")}
            </h2>
          </div>
          <ol className="grid grid-cols-2 gap-4">
            {["Discover", "Define", "Engineer", "Validate"].map((stage, index) => (
              <li
                key={stage}
                className="editorial-card-shadow rounded-xl border border-[#162E3A]/8 bg-[#FFF9F4] p-7"
              >
                <span className="text-xs font-semibold text-[#B94B2B]">0{index + 1}</span>
                <h3 className="mt-8 font-serif text-3xl text-[#162E3A]">{t(stage)}</h3>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-[#FBF7F3] py-24">
        <div className="container-main grid gap-12 lg:grid-cols-2">
          <div>
            <p className="eyebrow mb-6 text-[#B94B2B]">{t("Relevant Technologies")}</p>
            <div className="flex flex-wrap gap-3">
              {localizedItem.technologies.map((technology) => (
                <Link
                  key={technology}
                  href="/technology"
                  className="rounded-lg border border-[#162E3A]/18 bg-[#FFF9F4] px-4 py-3 text-sm text-[#162E3A] transition hover:border-[#B94B2B] hover:text-[#B94B2B]"
                >
                  {technology}
                </Link>
              ))}
            </div>
          </div>
          <div>
            <p className="eyebrow mb-6 text-[#B94B2B]">{t("Industry Applications")}</p>
            <div className="grid grid-cols-2 gap-3">
              {localizedItem.industries.map((industry) => (
                <span
                  key={industry}
                  className="rounded-lg border border-[#162E3A]/12 bg-[#EAF4FB] p-5 text-sm text-[#162E3A]"
                >
                  {industry}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="relative min-h-[420px] overflow-hidden bg-[#EC8866] text-[#10232D]">
        <div className="container-main relative flex min-h-[420px] items-center py-20">
          <div className="max-w-3xl">
            <p className="eyebrow mb-6 text-[#10232D]/78">{t("Potential Outcomes")}</p>
            <h2 className="display text-5xl sm:text-6xl">
              {t("More clarity, stronger integration and an architecture prepared for change.")}
            </h2>
          </div>
        </div>
      </section>

      {localizedRelated.length > 0 && (
        <section className="bg-[#EAF4FB] py-24">
          <div className="container-main">
            <p className="eyebrow mb-10 text-[#B94B2B]">{t("Related Services")}</p>
            <div className="grid gap-6 md:grid-cols-3">
              {localizedRelated.map((service, index) => (
                <EditorialCapabilityCard
                  key={service.slug}
                  variant="editorial"
                  index={index}
                  categoryLabel="Capability"
                  title={service.title}
                  description={service.description}
                  href={`/services/${base}/${service.slug}`}
                  ctaLabel="Explore this capability"
                />
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="bg-[#162E3A] py-20 text-[#FBF7F3]">
        <div className="container-main grid gap-10 lg:grid-cols-2">
          <div>
            <p className="eyebrow mb-6 text-[#F4A588]">{t("Frequently Asked Questions")}</p>
            <h2 className="display text-5xl">{t("Common considerations.")}</h2>
          </div>
          <div className="divide-y divide-[#FBF7F3]/15">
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
                  <span className="float-right text-[#F4A588]">+</span>
                </summary>
                <p className="mt-4 max-w-xl text-sm leading-7 text-[#FBF7F3]/68">{t(a)}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#FDECE2] py-20 text-[#162E3A]">
        <div className="container-main flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <h2 className="display max-w-3xl text-5xl">
            {t("Explore what this capability could make possible.")}
          </h2>
          <Link
            href="/contact"
            className="inline-flex shrink-0 items-center gap-8 rounded-xl bg-[#162E3A] px-7 py-5 text-sm font-semibold text-[#FBF7F3] transition hover:bg-[#B94B2B]"
          >
            {t("Start an inquiry")} <ArrowUpRight size={17} />
          </Link>
        </div>
      </section>
    </>
  );
}
