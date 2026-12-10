import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

type Props = { params: Promise<{ slug: string }> };

const people = {
  "ali-hamza": {
    name: "Ali Hamza",
    role: "Founder",
    initials: "AH",
    bio: "A founding leader responsible for shaping the direction, ambition and institutional character of Solensa Enterprise.",
  },
  "ali-hussain": {
    name: "Ali Hussain",
    role: "Founder",
    initials: "AH",
    bio: "A founding leader focused on strategy, organizational development and the integration of technology across the group.",
  },
  "sajeel-amjad": {
    name: "Sajeel Amjad",
    role: "Founder",
    initials: "SA",
    bio: "A founding leader guiding enterprise capabilities, technology programs and future opportunities.",
  },
  "hammad-younas": {
    name: "Hammad Younas",
    role: "Researcher",
    initials: "HY",
    bio: "A member of the Solensa Enterprise research and innovation practice contributing to technical exploration and new technology concepts.",
  },
};

export function generateStaticParams() {
  return Object.keys(people).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const person = people[slug as keyof typeof people];
  return person
    ? {
        title: `${person.name} | ${person.role}`,
        description: person.bio,
        alternates: { canonical: `/leadership/${slug}` },
      }
    : { title: "Leadership" };
}

export default async function LeadershipProfilePage({ params }: Props) {
  const { slug } = await params;
  const person = people[slug as keyof typeof people];
  if (!person) return notFound();
  return (
    <>
      <section className="bg-[#10232D] pb-20 pt-36 text-[#FBF7F3]">
        <div className="container-main">
          <Link href="/leadership" className="inline-flex items-center gap-3 text-xs text-[#FBF7F3]/70 hover:text-[#F4A588]">
            <ArrowLeft size={15} />
            Leadership
          </Link>
          <div className="mt-16 grid gap-12 lg:grid-cols-[.75fr_1.25fr]">
            <div className="relative flex h-[480px] items-end overflow-hidden rounded-xl bg-[#162E3A] p-10">
              <Image
                fill
                priority
                src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=85"
                alt="Professional workspace representing the Solensa Enterprise leadership team"
                sizes="(max-width:1024px) 100vw,40vw"
                className="object-cover opacity-35"
              />
              <span
                className="relative font-serif text-[160px] leading-none text-[#F4A588]/70"
                aria-label="Profile portrait not provided"
              >
                {person.initials}
              </span>
              <span className="absolute bottom-4 right-4 text-[10px] uppercase tracking-[.13em] text-[#FBF7F3]/75">
                Portrait to be supplied
              </span>
            </div>
            <div className="flex flex-col justify-end">
              <p className="eyebrow mb-6 text-[#F4A588]">{person.role}</p>
              <h1 className="display text-6xl sm:text-8xl">{person.name}</h1>
              <p className="mt-8 max-w-xl text-lg leading-8 text-[#FBF7F3]/74">{person.bio}</p>
              <Link
                href="/contact"
                className="mt-8 inline-flex w-fit items-center gap-3 border-b border-[#F4A588]/45 pb-2 text-sm text-[#F4A588] transition hover:border-[#FBF7F3] hover:text-[#FBF7F3]"
              >
                Connect with leadership <ArrowUpRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>
      <section className="bg-[#FBF7F3] py-24">
        <div className="container-main grid gap-12 lg:grid-cols-[.7fr_1.3fr]">
          <p className="eyebrow text-[#B94B2B]">Responsibilities</p>
          <div className="grid gap-5 md:grid-cols-2">
            {[
              "Strategic direction",
              "Technology perspective",
              "Institutional development",
              "Research and innovation",
            ].map((item, index) => (
              <div
                key={item}
                className="editorial-card-shadow rounded-xl border border-[#162E3A]/8 bg-[#FFF9F4] p-8"
              >
                <span className="text-xs font-semibold text-[#B94B2B]">0{index + 1}</span>
                <h2 className="mt-8 font-serif text-3xl text-[#162E3A]">{item}</h2>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-[#FDECE2] py-20">
        <div className="container-main flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <h2 className="display max-w-3xl text-5xl text-[#162E3A]">
            Explore the vision behind the leadership.
          </h2>
          <Link
            href="/our-vision"
            className="inline-flex items-center gap-8 rounded-xl bg-[#162E3A] px-7 py-5 text-sm font-semibold text-[#FBF7F3] transition hover:bg-[#B94B2B]"
          >
            Our Vision <ArrowUpRight size={17} />
          </Link>
        </div>
      </section>
    </>
  );
}
