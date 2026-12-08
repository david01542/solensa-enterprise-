import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpenText,
  UsersRound,
  Workflow,
} from "lucide-react";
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
  alternates: { canonical: "/en" },
};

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
  },
  {
    icon: Workflow,
    title: "Understand our approach",
    description:
      "See how we move from discovery and development to delivery.",
    href: "/our-approach",
    link: "How we work",
  },
  {
    icon: BookOpenText,
    title: "Explore our thinking",
    description:
      "Read perspectives on applied AI, software and research.",
    href: "/insights",
    link: "Read our insights",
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
      <section className="relative isolate min-h-[760px] overflow-hidden bg-[#101014] text-white lg:min-h-[calc(100svh-6rem)]">
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10"
          style={{
            background:
              "radial-gradient(ellipse at 79% 43%, rgba(84,36,187,.48), transparent 34%), radial-gradient(ellipse at 92% 10%, rgba(197,157,255,.16), transparent 28%)",
          }}
        />
        <div className="container-main grid min-h-[760px] items-center gap-14 py-28 lg:min-h-[calc(100svh-6rem)] lg:grid-cols-[1.15fr_.85fr] lg:py-20">
          <div className="relative z-10 max-w-4xl">
            <p className="eyebrow mb-8 flex items-center gap-3 text-[#C59DFF]">
              <span className="h-px w-9 bg-[#C59DFF]" />
              Solensa Enterprise · Technology &amp; Innovation
            </p>
            <h1 className="font-sans text-[clamp(4rem,9vw,8rem)] font-semibold leading-[.88] tracking-[-.075em]">
              Technology
              <br />
              <span className="text-[#C59DFF]">built for impact.</span>
            </h1>
            <p className="mt-9 max-w-xl text-base leading-8 text-white/65 sm:text-lg">
              Solensa Enterprise combines custom software engineering,
              artificial intelligence and applied research to help organizations
              modernize operations, improve decisions and build lasting capabilities.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href="/businesses"
                className="inline-flex items-center gap-8 bg-[#C59DFF] px-6 py-4 text-sm font-semibold text-[#17111F] transition hover:bg-white"
              >
                Explore our capabilities <ArrowRight size={17} />
              </Link>
              <Link
                href="/about"
                className="inline-flex items-center gap-3 border border-white/25 px-6 py-4 text-sm font-semibold transition hover:border-[#C59DFF] hover:text-[#C59DFF]"
              >
                About Solensa <ArrowUpRight size={16} />
              </Link>
            </div>
            <div className="mt-16 flex flex-wrap gap-x-8 gap-y-3 border-t border-white/15 pt-5 text-[10px] font-semibold uppercase tracking-[.18em] text-white/45">
              <span>Digital transformation</span>
              <span>Software</span>
              <span>Artificial intelligence</span>
              <span>Research</span>
            </div>
          </div>

          <div className="relative mx-auto aspect-square w-full max-w-[500px]" aria-hidden="true">
            <div className="absolute inset-[8%] rounded-full border border-white/10" />
            <div className="absolute inset-[20%] rounded-full border border-[#C59DFF]/25" />
            <div className="absolute inset-[33%] rounded-full border border-white/10" />
            <div className="absolute inset-[24%] rounded-full bg-[#5424BB]/35 blur-3xl" />
            <div className="absolute left-1/2 top-1/2 grid h-[42%] w-[42%] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-[#C59DFF]/50 bg-[#21172F]/80 shadow-[0_0_90px_rgba(84,36,187,.42)]">
              <span className="font-serif text-[clamp(5rem,12vw,9rem)] leading-none text-[#C59DFF]">S</span>
            </div>
            <div className="absolute left-[8%] top-[25%] rounded-full border border-white/15 bg-[#17171D]/85 px-4 py-3 text-[10px] uppercase tracking-[.18em] text-white/75 backdrop-blur">
              Research
            </div>
            <div className="absolute right-[2%] top-[44%] rounded-full border border-[#C59DFF]/40 bg-[#21172F]/90 px-4 py-3 text-[10px] uppercase tracking-[.18em] text-[#DCC7FF] backdrop-blur">
              Intelligence
            </div>
            <div className="absolute bottom-[18%] left-[21%] rounded-full border border-white/15 bg-[#17171D]/85 px-4 py-3 text-[10px] uppercase tracking-[.18em] text-white/75 backdrop-blur">
              Engineering
            </div>
            <span className="absolute left-[26%] top-[11%] h-2 w-2 rounded-full bg-[#C59DFF] shadow-[0_0_18px_#C59DFF]" />
            <span className="absolute bottom-[24%] right-[20%] h-1.5 w-1.5 rounded-full bg-white/80" />
          </div>
        </div>
        <div className="absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-[#C59DFF]/50 to-transparent" />
      </section>

      <section className="bg-[#F7F5EF] py-24 lg:py-32">
        <div className="container-main">
          <div className="mb-14 grid gap-8 lg:grid-cols-[.8fr_1.2fr] lg:items-end">
            <div>
              <p className="eyebrow mb-5 text-[#6D42B8]">What we do</p>
              <h2 className="display max-w-xl text-5xl text-[#17171D] sm:text-6xl">
                Good thinking.
                <br />
                Useful technology.
              </h2>
            </div>
            <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
              <p className="max-w-xl leading-8 text-[#252722]/65">
                Distinct disciplines, connected by one goal: creating practical
                answers to meaningful challenges.
              </p>
              <Link
                href="/businesses"
                className="inline-flex shrink-0 items-center gap-3 border-b border-[#17171D]/30 pb-2 text-sm font-semibold text-[#17171D] transition hover:border-[#6D42B8] hover:text-[#6D42B8]"
              >
                All capabilities <ArrowUpRight size={16} />
              </Link>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {divisions.map((division) => (
              <Link
                key={division.slug}
                href={`/businesses/${division.slug}`}
                className="group relative flex min-h-[440px] flex-col overflow-hidden bg-[#17171D] text-white"
              >
                <div className="absolute inset-0">
                  <Image
                    fill
                    src={division.image}
                    alt=""
                    sizes="(max-width:640px) 100vw,(max-width:1280px) 50vw,25vw"
                    className="object-cover opacity-55 transition duration-700 group-hover:scale-105 group-hover:opacity-70"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-[#101014] via-[#101014]/35 to-transparent" />
                <div className="relative flex h-full min-h-[440px] flex-col justify-between p-7">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/30 text-xs text-[#DCC7FF]">
                    {division.number}
                  </span>
                  <div>
                    <p className="eyebrow text-[#DCC7FF]">{division.short}</p>
                    <h3 className="mt-4 font-serif text-3xl leading-tight">
                      {division.title}
                    </h3>
                    <p className="mt-4 text-sm leading-6 text-white/65">
                      {division.description}
                    </p>
                    <ArrowUpRight
                      className="mt-7 text-[#C59DFF] transition group-hover:translate-x-1 group-hover:-translate-y-1"
                      size={20}
                    />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#17171D] py-24 text-white lg:py-32">
        <div className="container-main grid gap-16 lg:grid-cols-[.8fr_1.2fr]">
          <div>
            <p className="eyebrow mb-6 text-[#C59DFF]">How we work</p>
            <h2 className="display max-w-lg text-5xl sm:text-6xl">
              From a question to what&apos;s next.
            </h2>
            <p className="mt-8 max-w-md leading-8 text-white/55">
              Progress takes more than a bright idea. We make room for the
              right questions, careful development and outcomes that matter.
            </p>
            <Link
              href="/our-approach"
              className="mt-9 inline-flex items-center gap-3 border-b border-[#C59DFF]/60 pb-2 text-sm font-semibold text-[#DCC7FF] transition hover:border-white hover:text-white"
            >
              Our approach <ArrowRight size={16} />
            </Link>
          </div>
          <div className="border-t border-white/15">
            {approach.map(([number, title, description]) => (
              <article
                key={number}
                className="grid gap-4 border-b border-white/15 py-7 sm:grid-cols-[70px_1fr_1.2fr] sm:items-start"
              >
                <span className="text-xs tracking-[.16em] text-[#C59DFF]">{number}</span>
                <h3 className="font-serif text-3xl">{title}</h3>
                <p className="max-w-sm text-sm leading-7 text-white/55">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#F7F5EF] py-24 lg:py-28">
        <div className="container-main">
          <div className="grid gap-8 lg:grid-cols-[.8fr_1.2fr] lg:items-end">
            <div>
              <p className="eyebrow mb-5 text-[#6D42B8]">Trust &amp; transparency</p>
              <h2 className="display max-w-xl text-5xl text-[#17171D] sm:text-6xl">
                Clarity you can explore.
              </h2>
            </div>
            <p className="max-w-2xl leading-8 text-[#252722]/65">
              Get to know the people, process and ideas behind our work before
              deciding what comes next.
            </p>
          </div>
          <div className="mt-14 grid gap-4 md:grid-cols-3">
            {trustSignals.map(({ icon: Icon, title, description, href, link }) => (
              <Link
                key={title}
                href={href}
                className="group flex min-h-64 flex-col border border-[#17171D]/15 bg-white/50 p-7 transition hover:border-[#6D42B8]/50 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6D42B8]"
              >
                <Icon
                  aria-hidden="true"
                  className="text-[#6D42B8]"
                  size={24}
                  strokeWidth={1.6}
                />
                <h3 className="mt-8 font-serif text-3xl text-[#17171D]">
                  {title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-[#252722]/65">
                  {description}
                </p>
                <span className="mt-auto inline-flex items-center gap-2 pt-6 text-xs font-semibold text-[#5424BB]">
                  {link}
                  <ArrowUpRight
                    aria-hidden="true"
                    className="transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    size={15}
                  />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#EDE4FF] py-24 lg:py-32">
        <div className="container-main">
          <div className="mb-12 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="eyebrow mb-5 text-[#6D42B8]">Ideas &amp; perspectives</p>
              <h2 className="display text-5xl text-[#17171D] sm:text-6xl">
                Notes on what&apos;s next.
              </h2>
            </div>
            <Link
              href="/insights"
              className="inline-flex items-center gap-3 border-b border-[#17171D]/30 pb-2 text-sm font-semibold text-[#17171D] transition hover:border-[#6D42B8] hover:text-[#6D42B8]"
            >
              All insights <ArrowUpRight size={16} />
            </Link>
          </div>
          <div className="divide-y divide-[#17171D]/20 border-y border-[#17171D]/20">
            {articles.map((article, index) => (
              <Link
                key={article.slug}
                href={`/insights/${article.slug}`}
                className="group grid gap-4 py-7 sm:grid-cols-[70px_1fr_auto] sm:items-center"
              >
                <span className="text-xs tracking-[.15em] text-[#6D42B8]">
                  0{index + 1}
                </span>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[.15em] text-[#6D42B8]/75">
                    {article.category}
                  </p>
                  <h3 className="mt-2 font-serif text-3xl text-[#17171D] transition group-hover:text-[#6D42B8]">
                    {article.title}
                  </h3>
                  <p className="mt-2 max-w-2xl text-sm leading-6 text-[#252722]/60">
                    {article.excerpt}
                  </p>
                </div>
                <ArrowUpRight
                  className="hidden text-[#6D42B8] transition group-hover:translate-x-1 group-hover:-translate-y-1 sm:block"
                  size={20}
                />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[#5424BB] py-24 text-white lg:py-32">
        <div
          aria-hidden="true"
          className="absolute -right-36 -top-56 h-[600px] w-[600px] rounded-full border border-white/15"
        />
        <div
          aria-hidden="true"
          className="absolute -right-12 -top-32 h-[350px] w-[350px] rounded-full border border-white/15"
        />
        <div className="container-main relative flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow mb-6 text-white/70">Let&apos;s make progress</p>
            <h2 className="display max-w-3xl text-5xl sm:text-7xl">
              Have a challenge worth solving?
            </h2>
          </div>
          <Link
            href="/contact"
            className="inline-flex shrink-0 items-center gap-8 bg-white px-7 py-5 text-sm font-semibold text-[#24143F] transition hover:bg-[#EDE4FF]"
          >
            Start a conversation <ArrowUpRight size={17} />
          </Link>
        </div>
      </section>
    </>
  );
}
