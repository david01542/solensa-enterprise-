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
        alternates: { canonical: `/en/technology/${slug}` },
      }
    : { title: "Technology" };
}

export default async function TechnologyDetailPage({ params }: Props) {
  const { slug } = await params;
  const technology = technologies.find((item) => item[0] === slug);
  if (!technology) notFound();

  const [key, title, description] = technology;
  const processStages = ["Explore", "Define", "Implement", "Evaluate"];
  const practicalApplications = ["Enterprise systems", "Digital services", "Decision support", "Research initiatives"];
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
  const hero = heroImages[key] ?? { src: "1518770660439-4636190af475", alt: `${title} technology components` };

  return (
    <>
      <section className="relative min-h-[660px] bg-[#17171D] text-[#F7F5EF]">
        <Image
          fill
          priority
          src={`https://images.unsplash.com/${hero.src}?auto=format&fit=crop&w=2200&q=85`}
          alt={hero.alt}
          sizes="100vw"
          className="object-cover opacity-42"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(16,16,20,.94),rgba(16,16,20,.18))]" />
        <div className="container-main relative flex min-h-[660px] items-end pb-16 pt-36">
          <div className="max-w-4xl">
            <p className="eyebrow mb-6 text-[#DCC7FF]">Technology Library</p>
            <h1 className="display text-6xl sm:text-8xl">{title}</h1>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-white/72">{description}</p>
            <Link href="/contact" className="mt-9 inline-flex items-center gap-8 bg-[#F7F5EF] px-6 py-4 text-sm font-semibold text-[#17171D]">
              Discuss this technology <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      <nav aria-label="Breadcrumb" className="border-b border-[#17171D]/12 bg-[#F7F5EF]">
        <div className="container-main flex gap-3 py-4 text-xs text-[#252722]/55">
          <Link href="/">Home</Link><span>/</span><Link href="/technology">Technology Library</Link><span>/</span><span className="text-[#17171D]">{title}</span>
        </div>
      </nav>

      <section className="bg-[#F7F5EF] py-24">
        <div className="container-main grid gap-12 lg:grid-cols-[.7fr_1.3fr]">
          <p className="eyebrow text-[#6D42B8]">What It Is</p>
          <div>
            <h2 className="display text-5xl text-[#17171D]">A technical discipline within the Solensa ecosystem.</h2>
            <p className="mt-8 max-w-3xl text-lg leading-9 text-[#252722]/68">{description} Solensa considers this technology in relation to business needs, system architecture, engineering constraints and responsible implementation.</p>
          </div>
        </div>
      </section>

      <section className="bg-[#17171D] py-24 text-[#F7F5EF]">
        <div className="container-main grid gap-12 lg:grid-cols-2">
          <div><p className="eyebrow mb-6 text-[#DCC7FF]">How It Works</p>          <h2 className="display text-5xl sm:text-6xl">From information to integrated action.</h2></div>
          <ol className="grid grid-cols-2 gap-px bg-white/10">
            {processStages.map((stage, index) => (
              <li key={stage} className="bg-[#17171D] p-8"><span className="text-xs text-[#C59DFF]">0{index + 1}</span><h3 className="mt-10 font-serif text-3xl">{stage}</h3></li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-[#EDE4FF] py-24">
        <div className="container-main">
          <p className="eyebrow mb-10 text-[#17171D]">Practical Applications &amp; Relevance</p>
          <div className="grid gap-px bg-[#17171D]/15 md:grid-cols-2 lg:grid-cols-4">
            {practicalApplications.map((application) => (
              <div key={application} className="bg-[#EDE4FF] p-7"><h3 className="font-serif text-2xl text-[#17171D]">{application}</h3></div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#F7F5EF] py-24">
        <div className="container-main">
          <p className="eyebrow mb-10 text-[#6D42B8]">Related Areas</p>
          <div className="grid gap-px bg-[#17171D]/15 md:grid-cols-3">
            <Link href="/businesses" className="bg-[#F7F5EF] p-8"><h3 className="font-serif text-3xl text-[#17171D]">Business Divisions</h3><ArrowUpRight className="mt-12" /></Link>
            <Link href="/businesses/artificial-intelligence" className="bg-[#F7F5EF] p-8"><h3 className="font-serif text-3xl text-[#17171D]">Artificial Intelligence</h3><ArrowUpRight className="mt-12" /></Link>
            <Link href="/research" className="bg-[#F7F5EF] p-8"><h3 className="font-serif text-3xl text-[#17171D]">Research &amp; Development</h3><ArrowUpRight className="mt-12" /></Link>
          </div>
        </div>
      </section>
    </>
  );
}
