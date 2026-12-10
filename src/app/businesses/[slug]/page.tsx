import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { EditorialCapabilityCard } from "@/components/editorial-capability-card";
import { divisions } from "@/lib/site";
import { getAvailableCategoryIds, slugifyService } from "@/lib/international";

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
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#10232D]" />}>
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
      <section className="relative overflow-hidden bg-[#10232D] text-[#FBF7F3]">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_25%,rgba(236,136,102,0.22),transparent_48%)]"
        />
        <div className="container-main relative flex min-h-[540px] items-end pb-16 pt-36">
          <div className="max-w-4xl">
            <p className="eyebrow mb-7 text-[#F4A588]">Division {division.number}</p>
            <h1 className="display text-5xl sm:text-7xl lg:text-[84px]">{division.title}</h1>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-[#FBF7F3]/75">{division.description}</p>
            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                href={`/services/${slug}`}
                className="inline-flex items-center gap-6 rounded-xl bg-[#EC8866] px-6 py-4 text-sm font-semibold text-[#10232D] transition hover:bg-[#FBF7F3]"
              >
                Explore specialist services <ArrowRight size={17} />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-6 rounded-xl border border-[#FBF7F3]/30 px-6 py-4 text-sm font-semibold transition hover:border-[#F4A588] hover:text-[#F4A588]"
              >
                Discuss an inquiry <ArrowUpRight size={17} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#FBF7F3] py-24 lg:py-32">
        <div className="container-main grid gap-12 lg:grid-cols-[.7fr_1.3fr]">
          <p className="eyebrow text-[#B94B2B]">Division Overview</p>
          <div>
            <h2 className="display max-w-3xl text-5xl text-[#162E3A] sm:text-6xl">
              Integrated capability for consequential work.
            </h2>
            <p className="mt-8 max-w-2xl leading-8 text-[#162E3A]/72">
              {division.description} This division contributes to a broader technology ecosystem
              rather than operating as a standalone commercial category.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#162E3A] py-24 text-[#FBF7F3]">
        <div className="container-main">
          <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <p className="eyebrow text-[#F4A588]">Capabilities &amp; Services</p>
            <Link
              href={`/services/${slug}`}
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#F4A588] hover:text-[#FBF7F3]"
            >
              View as service cards <ArrowUpRight size={15} />
            </Link>
          </div>
          <div className="grid border-t border-[#FBF7F3]/15 md:grid-cols-2">
            {division.services.map((service, index) => {
              const serviceSlug = slugifyService(service);
              return (
                <Link
                  key={service}
                  href={`/services/${slug}/${serviceSlug}`}
                  className="group flex items-center justify-between border-b border-[#FBF7F3]/15 py-7 transition hover:text-[#F4A588] md:odd:border-r md:odd:pr-8 md:even:pl-8"
                >
                  <div>
                    <span className="mr-6 text-xs text-[#F4A588]">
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

      <section className="bg-[#FDECE2] py-24 lg:py-32">
        <div className="container-main grid gap-12 lg:grid-cols-2">
          <div>
            <p className="eyebrow mb-6 text-[#B94B2B]">Applications</p>
            <h2 className="display text-5xl text-[#162E3A]">
              Designed around real operating environments.
            </h2>
          </div>
          <p className="max-w-xl text-lg leading-9 text-[#162E3A]/75">
            Applications are explored across enterprise systems, industrial environments, emerging
            products and research-led initiatives. Technical scope is developed collaboratively
            rather than presented as a fixed, pre-packaged product.
          </p>
        </div>
      </section>

      <section className="bg-[#EAF4FB] py-24">
        <div className="container-main">
          <p className="eyebrow mb-10 text-[#B94B2B]">Related Technologies</p>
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

      <section className="bg-[#10232D] py-20 text-[#FBF7F3]">
        <div className="container-main flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <h2 className="display text-5xl">Discuss a technology inquiry.</h2>
          <Link
            href="/contact"
            className="inline-flex items-center gap-8 rounded-xl border border-[#F4A588]/45 px-6 py-4 text-sm font-semibold text-[#F4A588] transition hover:bg-[#EC8866] hover:text-[#10232D]"
          >
            Make an inquiry <ArrowUpRight size={17} />
          </Link>
        </div>
      </section>
    </>
  );
}
