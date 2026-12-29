import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { EditorialCapabilityCard } from "@/components/editorial-capability-card";
import { divisions } from "@/lib/site";
import { slugifyService } from "@/lib/international";
import { MarketAvailabilityNotice } from "@/components/market-availability-notice";
import { SilverImageFrame } from "@/components/silver-image-frame";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return divisions.map((division) => ({ slug: division.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const division = divisions.find((item) => item.slug === slug);
  return division
    ? {
        title: division.title,
        description: division.description,
        alternates: { canonical: `/businesses/${slug}` },
      }
    : { title: "Division" };
}

export default async function DivisionPage({ params }: Props) {
  const { slug } = await params;
  const division = divisions.find((item) => item.slug === slug);
  if (!division) notFound();
  const related = divisions
    .filter((item) => item.slug !== slug)
    .slice(0, 3);

  return (
    <>
      <section className="relative overflow-hidden bg-[var(--solensa-obsidian)] text-[var(--solensa-white)]">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_25%,rgba(190,197,202,0.22),transparent_48%)]"
        />
        <div className="container-main relative grid min-h-[620px] items-center gap-12 pb-16 pt-36 lg:grid-cols-[1.08fr_.92fr]">
          <div className="max-w-4xl">
            <p className="eyebrow mb-7 text-[var(--solensa-platinum)]">Division {division.number}</p>
            <h1 className="display text-5xl sm:text-7xl lg:text-[84px]">{division.title}</h1>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-[var(--solensa-white)]/75">{division.description}</p>
            <MarketAvailabilityNotice categoryId={slug} />
            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                href={`/services/${slug}`}
                className="inline-flex items-center gap-6 rounded-xl bg-[var(--solensa-platinum)] px-6 py-4 text-sm font-semibold text-[var(--solensa-obsidian)] transition hover:bg-[var(--solensa-white)]"
              >
                Explore specialist services <ArrowRight size={17} />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-6 rounded-xl border border-[var(--solensa-white)]/30 px-6 py-4 text-sm font-semibold transition hover:border-[var(--solensa-platinum)] hover:text-[var(--solensa-platinum)]"
              >
                Discuss an inquiry <ArrowUpRight size={17} />
              </Link>
            </div>
          </div>
          <SilverImageFrame src="/images/solensa/showcase/silver-systems.webp" alt={`Silver system forms for ${division.title}`} caption={division.title} />
        </div>
      </section>

      <section className="bg-[var(--solensa-white)] py-24 lg:py-32">
        <div className="container-main grid gap-12 lg:grid-cols-[.7fr_1.3fr]">
          <p className="eyebrow text-[var(--solensa-gunmetal)]">Division Overview</p>
          <div>
            <h2 className="display max-w-3xl text-5xl text-[var(--solensa-obsidian)] sm:text-6xl">
              Integrated capability for consequential work.
            </h2>
            <p className="mt-8 max-w-2xl leading-8 text-[var(--solensa-obsidian)]/72">
              {division.description} This division contributes to a broader technology ecosystem
              rather than operating as a standalone commercial category.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[var(--solensa-obsidian)] py-24 text-[var(--solensa-white)]">
        <div className="container-main">
          <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <p className="eyebrow text-[var(--solensa-platinum)]">Capabilities &amp; Services</p>
            <Link
              href={`/services/${slug}`}
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--solensa-platinum)] hover:text-[var(--solensa-white)]"
            >
              View as service cards <ArrowUpRight size={15} />
            </Link>
          </div>
          <div className="grid border-t border-[var(--solensa-white)]/15 md:grid-cols-2">
            {division.services.map((service, index) => {
              const serviceSlug = slugifyService(service);
              return (
                <Link
                  key={service}
                  href={`/services/${slug}/${serviceSlug}`}
                  className="group flex items-center justify-between border-b border-[var(--solensa-white)]/15 py-7 transition hover:text-[var(--solensa-platinum)] md:odd:border-r md:odd:pr-8 md:even:pl-8"
                >
                  <div>
                    <span className="mr-6 text-xs text-[var(--solensa-platinum)]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <h3 className="inline font-serif text-2xl">{service}</h3>
                  </div>
                  <ArrowUpRight
                    size={17}
                    className="opacity-50 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
                  />
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-[var(--solensa-ice-silver)] py-24 lg:py-32">
        <div className="container-main grid gap-12 lg:grid-cols-2">
          <div>
            <p className="eyebrow mb-6 text-[var(--solensa-gunmetal)]">Applications</p>
            <h2 className="display text-5xl text-[var(--solensa-obsidian)]">
              Designed around real operating environments.
            </h2>
          </div>
          <p className="max-w-xl text-lg leading-9 text-[var(--solensa-obsidian)]/75">
            Applications are explored across enterprise systems, industrial environments, emerging
            products and research-led initiatives. Technical scope is developed collaboratively
            rather than presented as a fixed, pre-packaged product.
          </p>
        </div>
      </section>

      <section className="bg-[var(--solensa-ice-silver)] py-24">
        <div className="container-main">
          <p className="eyebrow mb-10 text-[var(--solensa-gunmetal)]">Related Technologies</p>
          <div className="grid gap-6 md:grid-cols-3">
            {related.map((item, index) => (
              <EditorialCapabilityCard
                key={item.slug}
                variant="editorial"
                index={index}
                categoryLabel={`Division ${item.number}`}
                title={item.title}
                description={item.description}
                href={`/businesses/${item.slug}`}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[var(--solensa-obsidian)] py-20 text-[var(--solensa-white)]">
        <div className="container-main flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <h2 className="display text-5xl">Discuss a technology inquiry.</h2>
          <Link
            href="/contact"
            className="inline-flex items-center gap-8 rounded-xl border border-[var(--solensa-platinum)]/45 px-6 py-4 text-sm font-semibold text-[var(--solensa-platinum)] transition hover:bg-[var(--solensa-platinum)] hover:text-[var(--solensa-obsidian)]"
          >
            Make an inquiry <ArrowUpRight size={17} />
          </Link>
        </div>
      </section>
    </>
  );
}
