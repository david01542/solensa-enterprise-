import Link from "next/link";
import type { Metadata } from "next";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpenText,
  UsersRound,
  Workflow,
} from "lucide-react";
import { EditorialCapabilityCard } from "@/components/editorial-capability-card";
import { articles, divisions } from "@/lib/site";

export const metadata: Metadata = {
  title: "Custom Software, AI & Digital Transformation",
  description:
    "Solensa Enterprise helps organizations solve complex challenges with custom software, artificial intelligence, enterprise systems, digital transformation and applied research.",
  keywords: [
    "custom software development",
    "AI solutions for business",
    "enterprise software development",
    "digital transformation consulting",
    "intelligent automation",
    "applied technology research",
  ],
  alternates: { canonical: "/" },
};

const featuredDivisionSlugs = [
  "digital-transformation",
  "management-systems",
  "software-development",
  "artificial-intelligence",
  "research-development",
  "cloud-infrastructure",
] as const;

const featuredDivisions = featuredDivisionSlugs
  .map((slug) => divisions.find((division) => division.slug === slug))
  .filter((division): division is (typeof divisions)[number] => Boolean(division));

const approach = [
  ["01", "Discover", "Understand the real question before choosing a solution."],
  ["02", "Develop", "Bring research, design and engineering into the same process."],
  ["03", "Deliver", "Turn considered ideas into useful, lasting capabilities."],
];

const trustSignals = [
  {
    icon: UsersRound,
    title: "Meet our leadership",
    description:
      "Learn about the people guiding Solensa Enterprise and their roles.",
    href: "/leadership",
    link: "Meet the team",
    bg: "#FFF9F4",
  },
  {
    icon: Workflow,
    title: "Understand our approach",
    description:
      "See how we move from discovery and development to delivery.",
    href: "/our-approach",
    link: "How we work",
    bg: "#FDECE2",
  },
  {
    icon: BookOpenText,
    title: "Explore our thinking",
    description:
      "Read perspectives on applied AI, software and research.",
    href: "/insights",
    link: "Read our insights",
    bg: "#DCF0FA",
  },
];

export default function Home() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Solensa Enterprise",
    url: "https://solensaenterprise.com",
    description:
      "Technology and innovation company specializing in custom software, artificial intelligence, enterprise systems, digital transformation and applied research.",
    knowsAbout: [
      "Custom software development",
      "Artificial intelligence",
      "Digital transformation",
      "Enterprise software",
      "Business process automation",
      "Applied research",
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
      />
      <section className="relative isolate min-h-[740px] overflow-hidden bg-[#10232D] text-[#FBF7F3] lg:min-h-[calc(100svh-5rem)]">
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10"
          style={{
            background:
              "radial-gradient(ellipse at 79% 43%, rgba(236,136,102,0.22), transparent 36%), radial-gradient(ellipse at 90% 12%, rgba(220,240,250,0.14), transparent 30%)",
          }}
        />
        <div className="container-main grid min-h-[740px] items-center gap-14 py-28 lg:min-h-[calc(100svh-5rem)] lg:grid-cols-[1.15fr_.85fr] lg:py-20">
          <div className="relative z-10 max-w-4xl">
            <p className="eyebrow mb-8 flex items-center gap-3 text-[#F4A588]">
              <span className="h-px w-9 bg-[#F4A588]" />
              Solensa Enterprise · Technology &amp; Innovation
            </p>
            <h1 className="font-sans text-[clamp(3.25rem,8vw,7.5rem)] font-semibold leading-[0.9] tracking-[-0.055em]">
              Technology
              <br />
              <span className="text-[#F4A588]">built for impact.</span>
            </h1>
            <p className="mt-9 max-w-xl text-base leading-8 text-[#FBF7F3]/74 sm:text-lg">
              Solensa Enterprise combines custom software engineering,
              artificial intelligence and applied research to help organizations
              modernize operations, improve decisions and build lasting capabilities.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href="/businesses"
                className="inline-flex items-center gap-6 rounded-xl bg-[#EC8866] px-6 py-4 text-sm font-semibold text-[#10232D] shadow-[0_12px_28px_-10px_rgba(236,136,102,0.5)] transition duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#FBF7F3] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F4A588]"
              >
                Explore our capabilities <ArrowRight size={17} />
              </Link>
              <Link
                href="/about"
                className="inline-flex items-center gap-3 rounded-xl border border-[#FBF7F3]/25 px-6 py-4 text-sm font-semibold transition duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[#F4A588] hover:text-[#F4A588] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F4A588]"
              >
                About Solensa <ArrowUpRight size={16} />
              </Link>
            </div>
            <div className="mt-16 flex flex-wrap gap-x-8 gap-y-3 border-t border-[#FBF7F3]/15 pt-5 text-[10px] font-semibold uppercase tracking-[.18em] text-[#FBF7F3]/55">
              <span>Digital transformation</span>
              <span>Software</span>
              <span>Artificial intelligence</span>
              <span>Research</span>
            </div>
          </div>

          <div className="relative mx-auto aspect-square w-full max-w-[480px]" aria-hidden="true">
            <div className="absolute inset-[8%] rounded-full border border-[#FBF7F3]/12" />
            <div className="absolute inset-[20%] rounded-full border border-[#F4A588]/30" />
            <div className="absolute inset-[33%] rounded-full border border-[#FBF7F3]/12" />
            <div className="absolute inset-[24%] rounded-full bg-[#EC8866]/22 blur-3xl" />
            <div className="absolute left-1/2 top-1/2 grid h-[42%] w-[42%] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-[#F4A588]/45 bg-[#162E3A]/90 shadow-[0_0_90px_rgba(236,136,102,0.22)]">
              <span className="font-serif text-[clamp(4.5rem,11vw,8.5rem)] leading-none text-[#F4A588]">S</span>
            </div>
            <div className="absolute left-[6%] top-[24%] rounded-full border border-[#FBF7F3]/16 bg-[#162E3A]/90 px-4 py-2.5 text-[10px] uppercase tracking-[.18em] text-[#FBF7F3]/85 backdrop-blur">
              Research
            </div>
            <div className="absolute right-[2%] top-[44%] rounded-full border border-[#F4A588]/40 bg-[#1B3A4A]/95 px-4 py-2.5 text-[10px] uppercase tracking-[.18em] text-[#F9C6AB] backdrop-blur">
              Intelligence
            </div>
            <div className="absolute bottom-[18%] left-[19%] rounded-full border border-[#FBF7F3]/16 bg-[#162E3A]/90 px-4 py-2.5 text-[10px] uppercase tracking-[.18em] text-[#FBF7F3]/85 backdrop-blur">
              Engineering
            </div>
            <span className="absolute left-[26%] top-[11%] h-2 w-2 rounded-full bg-[#EC8866] shadow-[0_0_18px_#EC8866]" />
            <span className="absolute bottom-[24%] right-[20%] h-1.5 w-1.5 rounded-full bg-[#DCF0FA]/80" />
          </div>
        </div>
        <div className="absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-[#F4A588]/45 to-transparent" />
      </section>

      <section className="bg-[#EAF4FB] py-24 lg:py-32">
        <div className="container-main">
          <div className="mb-14 grid gap-8 lg:grid-cols-[.8fr_1.2fr] lg:items-end">
            <div>
              <p className="eyebrow mb-5 text-[#B94B2B]">One connected view</p>
              <h2 className="display max-w-xl text-5xl text-[#162E3A] sm:text-6xl">
                Good thinking.
                <br />
                Useful technology.
              </h2>
            </div>
            <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
              <p className="max-w-xl leading-8 text-[#162E3A]/72">
                Distinct disciplines, connected by one goal: creating practical
                answers to meaningful challenges.
              </p>
              <Link
                href="/businesses"
                className="inline-flex shrink-0 items-center gap-3 border-b border-[#162E3A]/30 pb-2 text-sm font-semibold text-[#162E3A] transition duration-400 hover:border-[#B94B2B] hover:text-[#B94B2B] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#162E3A]"
              >
                All capabilities <ArrowUpRight size={16} />
              </Link>
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featuredDivisions.map((division, index) => (
              <EditorialCapabilityCard
                key={division.slug}
                variant="flip"
                index={index}
                total={featuredDivisions.length}
                slug={division.slug}
                categoryLabel="Capability"
                title={division.title}
                description={division.description}
                href={`/businesses/${division.slug}`}
              />
            ))}
          </div>

          <p className="mt-8 flex items-center gap-2.5 text-xs font-medium text-[#162E3A]/68">
            <span aria-hidden="true" className="h-2 w-2 rounded-full bg-[#EC8866]" />
            Hover to flip · tap to reveal on touch screens
          </p>
        </div>
      </section>

      <section className="bg-[#162E3A] py-24 text-[#FBF7F3] lg:py-32">
        <div className="container-main grid gap-16 lg:grid-cols-[.8fr_1.2fr]">
          <div>
            <p className="eyebrow mb-6 text-[#F4A588]">How we work</p>
            <h2 className="display max-w-lg text-5xl sm:text-6xl">
              From a question to what&apos;s next.
            </h2>
            <p className="mt-8 max-w-md leading-8 text-[#FBF7F3]/68">
              Progress takes more than a bright idea. We make room for the
              right questions, careful development and outcomes that matter.
            </p>
            <Link
              href="/our-approach"
              className="mt-9 inline-flex items-center gap-3 border-b border-[#F4A588]/60 pb-2 text-sm font-semibold text-[#F4A588] transition duration-400 hover:border-[#FBF7F3] hover:text-[#FBF7F3] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F4A588]"
            >
              Our approach <ArrowRight size={16} />
            </Link>
          </div>
          <div className="border-t border-[#FBF7F3]/16">
            {approach.map(([number, title, description]) => (
              <article
                key={number}
                className="grid gap-4 border-b border-[#FBF7F3]/16 py-7 sm:grid-cols-[70px_1fr_1.2fr] sm:items-start"
              >
                <span className="text-xs tracking-[.16em] text-[#F4A588]">{number}</span>
                <h3 className="font-serif text-3xl">{title}</h3>
                <p className="max-w-sm text-sm leading-7 text-[#FBF7F3]/68">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#FBF7F3] py-24 lg:py-28">
        <div className="container-main">
          <div className="grid gap-8 lg:grid-cols-[.8fr_1.2fr] lg:items-end">
            <div>
              <p className="eyebrow mb-5 text-[#B94B2B]">Trust &amp; transparency</p>
              <h2 className="display max-w-xl text-5xl text-[#162E3A] sm:text-6xl">
                Clarity you can explore.
              </h2>
            </div>
            <p className="max-w-2xl leading-8 text-[#162E3A]/72">
              Get to know the people, process and ideas behind our work before
              deciding what comes next.
            </p>
          </div>
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {trustSignals.map(({ icon: Icon, title, description, href, link, bg }) => (
              <Link
                key={title}
                href={href}
                style={{ backgroundColor: bg }}
                className="editorial-card-shadow group flex min-h-64 flex-col rounded-xl border border-[#162E3A]/8 p-8 hover:-translate-y-1.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#162E3A]"
              >
                <Icon
                  aria-hidden="true"
                  className="text-[#B94B2B]"
                  size={24}
                  strokeWidth={1.6}
                />
                <h3 className="mt-8 font-serif text-3xl text-[#162E3A]">
                  {title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-[#162E3A]/72">
                  {description}
                </p>
                <span className="mt-auto inline-flex items-center gap-2 pt-6 text-xs font-semibold text-[#B94B2B]">
                  {link}
                  <ArrowUpRight
                    aria-hidden="true"
                    className="transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1 group-hover:-translate-y-1"
                    size={15}
                  />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#FDECE2] py-24 lg:py-32">
        <div className="container-main">
          <div className="mb-12 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="eyebrow mb-5 text-[#B94B2B]">Ideas &amp; perspectives</p>
              <h2 className="display text-5xl text-[#162E3A] sm:text-6xl">
                Notes on what&apos;s next.
              </h2>
            </div>
            <Link
              href="/insights"
              className="inline-flex items-center gap-3 border-b border-[#162E3A]/30 pb-2 text-sm font-semibold text-[#162E3A] transition duration-400 hover:border-[#B94B2B] hover:text-[#B94B2B] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#162E3A]"
            >
              All insights <ArrowUpRight size={16} />
            </Link>
          </div>
          <div className="divide-y divide-[#162E3A]/16 border-y border-[#162E3A]/16">
            {articles.map((article, index) => (
              <Link
                key={article.slug}
                href={`/insights/${article.slug}`}
                className="group grid gap-4 py-7 transition duration-400 sm:grid-cols-[70px_1fr_auto] sm:items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#162E3A]"
              >
                <span className="text-xs font-semibold tracking-[.15em] text-[#B94B2B]">
                  0{index + 1}
                </span>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[.15em] text-[#B94B2B]">
                    {article.category}
                  </p>
                  <h3 className="mt-2 font-serif text-3xl text-[#162E3A] transition duration-400 group-hover:text-[#B94B2B]">
                    {article.title}
                  </h3>
                  <p className="mt-2 max-w-2xl text-sm leading-6 text-[#162E3A]/72">
                    {article.excerpt}
                  </p>
                </div>
                <ArrowUpRight
                  className="hidden text-[#B94B2B] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1 group-hover:-translate-y-1 sm:block"
                  size={20}
                />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[#EC8866] py-24 text-[#10232D] lg:py-32">
        <div
          aria-hidden="true"
          className="absolute -right-36 -top-56 h-[600px] w-[600px] rounded-full border border-[#10232D]/15"
        />
        <div
          aria-hidden="true"
          className="absolute -right-12 -top-32 h-[350px] w-[350px] rounded-full border border-[#10232D]/15"
        />
        <div className="container-main relative flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow mb-6 text-[#10232D]/78">Let&apos;s make progress</p>
            <h2 className="display max-w-3xl text-5xl sm:text-7xl">
              Have a challenge worth solving?
            </h2>
          </div>
          <Link
            href="/contact"
            className="inline-flex shrink-0 items-center gap-8 rounded-xl bg-[#10232D] px-7 py-5 text-sm font-semibold text-[#FBF7F3] shadow-[0_14px_30px_-10px_rgba(16,35,45,0.45)] transition duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#FBF7F3] hover:text-[#10232D] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#10232D]"
          >
            Start a conversation <ArrowUpRight size={17} />
          </Link>
        </div>
      </section>
    </>
  );
}
