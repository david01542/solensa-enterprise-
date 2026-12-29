import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { SilverImageFrame } from "@/components/silver-image-frame";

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
      <section className="bg-[var(--solensa-obsidian)] pb-20 pt-36 text-[var(--solensa-white)]">
        <div className="container-main">
          <Link href="/leadership" className="inline-flex items-center gap-3 text-xs text-[var(--solensa-white)]/70 hover:text-[var(--solensa-platinum)]">
            <ArrowLeft size={15} />
            Leadership
          </Link>
          <div className="leadership-profile-layout mt-12 grid gap-12 lg:grid-cols-[1.08fr_.92fr]">
            <div className="leadership-profile-copy flex flex-col justify-end">
              <p className="eyebrow mb-6 text-[var(--solensa-platinum)]">{person.role}</p>
              <h1 className="display text-6xl sm:text-8xl">{person.name}</h1>
              <p className="mt-8 max-w-xl text-lg leading-8 text-[var(--solensa-white)]/74">{person.bio}</p>
              <Link
                href="/contact"
                className="mt-8 inline-flex w-fit items-center gap-3 border-b border-[var(--solensa-platinum)]/45 pb-2 text-sm text-[var(--solensa-platinum)] transition hover:border-[var(--solensa-white)] hover:text-[var(--solensa-white)]"
              >
                Connect with leadership <ArrowUpRight size={16} />
              </Link>
            </div>
            <div className="leadership-profile-visual relative min-w-0">
              <SilverImageFrame
                src="/images/solensa/showcase/silver-systems.webp"
                alt={`Silver engineering visual accompanying ${person.name}'s leadership profile`}
                caption="Leadership / portrait pending approval"
                className="w-full"
              />
            </div>
          </div>
        </div>
      </section>
      <section className="bg-[var(--solensa-white)] py-24">
        <div className="container-main grid gap-12 lg:grid-cols-[.7fr_1.3fr]">
          <p className="eyebrow text-[var(--solensa-gunmetal)]">Responsibilities</p>
          <div className="grid gap-5 md:grid-cols-2">
            {[
              "Strategic direction",
              "Technology perspective",
              "Institutional development",
              "Research and innovation",
            ].map((item, index) => (
              <div
                key={item}
                className="editorial-card-shadow rounded-xl border border-[var(--solensa-obsidian)]/8 bg-[var(--solensa-ice-silver)] p-8"
              >
                <span className="text-xs font-semibold text-[var(--solensa-gunmetal)]">0{index + 1}</span>
                <h2 className="mt-8 font-serif text-3xl text-[var(--solensa-obsidian)]">{item}</h2>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-[var(--solensa-ice-silver)] py-20">
        <div className="container-main flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <h2 className="display max-w-3xl text-5xl text-[var(--solensa-obsidian)]">
            Explore the vision behind the leadership.
          </h2>
          <Link
            href="/our-vision"
            className="inline-flex items-center gap-8 rounded-xl bg-[var(--solensa-obsidian)] px-7 py-5 text-sm font-semibold text-[var(--solensa-white)] transition hover:bg-[var(--solensa-gunmetal)]"
          >
            Our Vision <ArrowUpRight size={17} />
          </Link>
        </div>
      </section>
    </>
  );
}
