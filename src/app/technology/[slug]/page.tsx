import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { technologies } from "@/lib/catalog";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return technologies.map((technology) => ({ slug: technology[0] }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const technology = technologies.find((item) => item[0] === slug);
  return technology
    ? {
        title: technology[1],
        description: technology[2],
        alternates: { canonical: `/technology/${slug}` },
      }
    : { title: "Technology" };
}

export default async function TechnologyDetailPage({ params }: Props) {
  const { slug } = await params;
  const technology = technologies.find((item) => item[0] === slug);
  if (!technology) notFound();

  const [key, title, description] = technology;
  const processStages = ["Explore", "Define", "Implement", "Evaluate"];
  const practicalApplications = [
    "Enterprise systems",
    "Digital services",
    "Decision support",
    "Research initiatives",
  ];
  const heroImages: Record<string, { src: string; alt: string }> = {
    "ai-applications": { src: "1677442136019-21780ecad995", alt: "Artificial intelligence research environment" },
    "enterprise-software": { src: "1498050108023-c5249f4df085", alt: "Enterprise software development workspace" },
    "cloud-platforms": { src: "1518770660439-4636190af475", alt: "Digital technology infrastructure" },
    "data-systems": { src: "1551288049-bebda4e38f71", alt: "Business data analytics dashboard" },
    "intelligent-automation": { src: "1555255707-c07966088b7b", alt: "Artificial intelligence and automation research" },
    "digital-transformation": { src: "1454165804606-c3d57bc86b40", alt: "Digital transformation planning session" },
    "applied-research": { src: "1532094349884-543bc11b234d", alt: "Applied technology research laboratory" },
    "computer-vision": { src: "1677442136019-21780ecad995", alt: "Artificial intelligence systems research" },
  };
  const hero = heroImages[key] ?? {
    src: "1518770660439-4636190af475",
    alt: `${title} technology components`,
  };

  return (
    <>
      <section className="relative min-h-[580px] overflow-hidden bg-[#10232D] text-[#FBF7F3]">
        <Image
          fill
          priority
          src={`https://images.unsplash.com/${hero.src}?auto=format&fit=crop&w=2200&q=85`}
          alt={hero.alt}
          sizes="100vw"
          className="object-cover opacity-28"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_84%_22%,rgba(236,136,102,0.2),transparent_48%),linear-gradient(90deg,rgba(16,35,45,0.95),rgba(16,35,45,0.45))]"
        />
        <div className="container-main relative flex min-h-[580px] items-end pb-16 pt-36">
          <div className="max-w-4xl">
            <p className="eyebrow mb-6 text-[#F4A588]">Technology Library</p>
            <h1 className="display text-5xl sm:text-7xl lg:text-8xl">{title}</h1>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-[#FBF7F3]/75">{description}</p>
            <Link
              href="/contact"
              className="mt-9 inline-flex items-center gap-6 rounded-xl bg-[#EC8866] px-6 py-4 text-sm font-semibold text-[#10232D] transition hover:bg-[#FBF7F3]"
            >
              Discuss this technology <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      <nav aria-label="Breadcrumb" className="border-b border-[#162E3A]/12 bg-[#FBF7F3]">
        <div className="container-main flex gap-3 py-4 text-xs text-[#162E3A]/60">
          <Link href="/" className="hover:text-[#B94B2B]">Home</Link>
          <span>/</span>
          <Link href="/technology" className="hover:text-[#B94B2B]">Technology Library</Link>
          <span>/</span>
          <span className="font-medium text-[#162E3A]">{title}</span>
        </div>
      </nav>

      <section className="bg-[#FBF7F3] py-24">
        <div className="container-main grid gap-12 lg:grid-cols-[.7fr_1.3fr]">
          <p className="eyebrow text-[#B94B2B]">What It Is</p>
          <div>
            <h2 className="display text-5xl text-[#162E3A]">
              A technical discipline within the Solensa ecosystem.
            </h2>
            <p className="mt-8 max-w-3xl text-lg leading-9 text-[#162E3A]/72">
              {description} Solensa considers this technology in relation to business needs,
              system architecture, engineering constraints and responsible implementation.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#162E3A] py-24 text-[#FBF7F3]">
        <div className="container-main grid gap-12 lg:grid-cols-2">
          <div>
            <p className="eyebrow mb-6 text-[#F4A588]">How It Works</p>
            <h2 className="display text-5xl sm:text-6xl">
              From information to integrated action.
            </h2>
          </div>
          <ol className="grid grid-cols-2 gap-4">
            {processStages.map((stage, index) => (
              <li
                key={stage}
                className="rounded-xl border border-[#FBF7F3]/12 bg-[#10232D] p-8"
              >
                <span className="text-xs text-[#F4A588]">0{index + 1}</span>
                <h3 className="mt-8 font-serif text-3xl">{stage}</h3>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-[#FDECE2] py-24">
        <div className="container-main">
          <p className="eyebrow mb-10 text-[#B94B2B]">Practical Applications &amp; Relevance</p>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {practicalApplications.map((application) => (
              <div
                key={application}
                className="editorial-card-shadow rounded-xl border border-[#162E3A]/8 bg-[#FFF9F4] p-7"
              >
                <h3 className="font-serif text-2xl text-[#162E3A]">{application}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#EAF4FB] py-24">
        <div className="container-main">
          <p className="eyebrow mb-10 text-[#B94B2B]">Related Areas</p>
          <div className="grid gap-6 md:grid-cols-3">
            {[
              ["/businesses", "Business Divisions", "#FFF9F4"],
              ["/businesses/artificial-intelligence", "Artificial Intelligence", "#F9C6AB"],
              ["/research", "Research & Development", "#DCF0FA"],
            ].map(([href, label, bg]) => (
              <Link
                key={href}
                href={href}
                style={{ backgroundColor: bg }}
                className="editorial-card-shadow group flex flex-col justify-between rounded-xl border border-[#162E3A]/8 p-8 hover:-translate-y-1.5"
              >
                <h3 className="font-serif text-3xl text-[#162E3A]">{label}</h3>
                <ArrowUpRight
                  className="mt-12 text-[#B94B2B] transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1"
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
