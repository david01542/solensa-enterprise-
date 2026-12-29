import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { technologies } from "@/lib/catalog";
import { ServiceFluidFrame } from "@/components/services/service-fluid-frame";

const technologyScenes: Record<string, number> = {
  "ai-applications": 5,
  "enterprise-software": 1,
  "cloud-platforms": 7,
  "data-systems": 2,
  "intelligent-automation": 5,
  "digital-transformation": 0,
  "applied-research": 6,
  "computer-vision": 6,
};

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return technologies.map((technology) => ({ slug: technology[0] }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug: routeSlug } = await params;
  const technology = technologies.find((item) => item[0] === routeSlug);
  return technology
    ? {
        title: technology[1],
        description: technology[2],
        alternates: { canonical: `/technology/${routeSlug}` },
      }
    : { title: "Technology" };
}

export default async function TechnologyDetailPage({ params }: Props) {
  const { slug: routeSlug } = await params;
  const technology = technologies.find((item) => item[0] === routeSlug);
  if (!technology) notFound();

  const [technologySlug, title, description] = technology;
  const technologyNumber = String(technologies.findIndex((item) => item[0] === technologySlug) + 1).padStart(2, "0");
  const processStages = ["Explore", "Define", "Implement", "Evaluate"];
  const practicalApplications = [
    "Enterprise systems",
    "Digital services",
    "Decision support",
    "Research initiatives",
  ];
  return (
    <>
      <section className="service-detail-hero technology-detail-hero relative overflow-hidden bg-[var(--solensa-obsidian)] text-[var(--solensa-white)]">
        <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(90deg,transparent_49.95%,rgba(229,233,236,.055)_50%,transparent_50.05%)]" />
        <div className="container-main relative">
          <nav aria-label="Breadcrumb" className="service-detail-breadcrumb flex flex-wrap gap-3 text-xs text-[#B8BEC1]/75">
            <Link href="/" className="hover:text-white">Home</Link><span>/</span><Link href="/technology" className="hover:text-white">Technology Library</Link><span>/</span><span className="font-medium text-white">{title}</span>
          </nav>
          <div className="service-detail-hero-grid">
            <div className="service-detail-copy">
              <p className="eyebrow mb-5 text-[#B8BEC1]">Technology / {technologyNumber}</p>
              <h1 className="display">{title}</h1>
              <p>{description}</p>
              <div className="service-detail-actions">
                <Link href="/contact" className="service-detail-primary">Discuss this technology <ArrowUpRight size={16}/></Link>
                <Link className="service-detail-secondary" href="#technology-applications">Explore applications <ArrowRight size={15}/></Link>
              </div>
            </div>
            <ServiceFluidFrame scene={technologyScenes[technologySlug] ?? 3} number={technologyNumber} title={title}/>
          </div>
          <dl className="service-detail-facts">
            <div><dt>Technology domain</dt><dd>{title}</dd></div>
            <div><dt>Context</dt><dd>Business and engineering needs</dd></div>
            <div><dt>Application</dt><dd>Defined by requirements</dd></div>
            <div><dt>Related services</dt><dd>Confirmed by scope</dd></div>
          </dl>
        </div>
      </section>

      <section className="bg-[var(--solensa-white)] py-24">
        <div className="container-main grid gap-12 lg:grid-cols-[.7fr_1.3fr]">
          <p className="eyebrow text-[var(--solensa-gunmetal)]">What It Is</p>
          <div>
            <h2 className="display text-5xl text-[var(--solensa-obsidian)]">
              A technical discipline within the Solensa ecosystem.
            </h2>
            <p className="mt-8 max-w-3xl text-lg leading-9 text-[var(--solensa-obsidian)]/72">
              {description} Solensa considers this technology in relation to business needs,
              system architecture, engineering constraints and responsible implementation.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[var(--solensa-obsidian)] py-24 text-[var(--solensa-white)]">
        <div className="container-main grid gap-12 lg:grid-cols-2">
          <div>
            <p className="eyebrow mb-6 text-[var(--solensa-platinum)]">How It Works</p>
            <h2 className="display text-5xl sm:text-6xl">
              From information to integrated action.
            </h2>
          </div>
          <ol className="grid grid-cols-2 gap-4">
            {processStages.map((stage, index) => (
              <li
                key={stage}
                className="rounded-xl border border-[var(--solensa-white)]/12 bg-[var(--solensa-obsidian)] p-8"
              >
                <span className="text-xs text-[var(--solensa-platinum)]">0{index + 1}</span>
                <h3 className="mt-8 font-serif text-3xl">{stage}</h3>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="technology-applications" className="bg-[var(--solensa-ice-silver)] py-24">
        <div className="container-main">
          <p className="eyebrow mb-10 text-[var(--solensa-gunmetal)]">Practical Applications &amp; Relevance</p>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {practicalApplications.map((application) => (
              <div
                key={application}
                className="editorial-card-shadow rounded-xl border border-[var(--solensa-obsidian)]/8 bg-[var(--solensa-ice-silver)] p-7"
              >
                <h3 className="font-serif text-2xl text-[var(--solensa-obsidian)]">{application}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[var(--solensa-ice-silver)] py-24">
        <div className="container-main">
          <p className="eyebrow mb-10 text-[var(--solensa-gunmetal)]">Related Areas</p>
          <div className="grid gap-6 md:grid-cols-3">
            {[
              ["/businesses", "Business Divisions", "var(--solensa-ice-silver)"],
              ["/businesses/artificial-intelligence", "Artificial Intelligence", "var(--solensa-platinum)"],
              ["/research", "Research & Development", "var(--solensa-ice-silver)"],
            ].map(([href, label, bg]) => (
              <Link
                key={href}
                href={href}
                style={{ backgroundColor: bg }}
                className="editorial-card-shadow group flex flex-col justify-between rounded-xl border border-[var(--solensa-obsidian)]/8 p-8 hover:-translate-y-1.5"
              >
                <h3 className="font-serif text-3xl text-[var(--solensa-obsidian)]">{label}</h3>
                <ArrowUpRight
                  className="mt-12 text-[var(--solensa-gunmetal)] transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1"
                  size={20}
                />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
