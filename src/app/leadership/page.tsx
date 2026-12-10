import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { leaders } from "@/lib/site";

export const metadata: Metadata = {
  title: "Leadership",
  description: "Meet the founding leadership and research team at Solensa Enterprise.",
  alternates: { canonical: "/leadership" },
};

const cardTints = ["#FFF9F4", "#FDECE2", "#DCF0FA"];

export default function LeadershipPage() {
  return (
    <>
      <PageHero
        eyebrow="Executive Leadership"
        title="The People Behind the Vision"
        description="A founding leadership team and research practice shaping the direction of Solensa Enterprise."
        image="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=2200&q=85"
        imageAlt="Professional corporate environment representing Solensa Enterprise leadership"
      />
      <section className="bg-[#FBF7F3] py-24">
        <div className="container-main">
          <p className="eyebrow mb-10 text-[#B94B2B]">Founding Leadership</p>
          <div className="grid gap-8 md:grid-cols-3">
            {leaders.map((leader, index) => (
              <article
                key={leader.name}
                style={{ backgroundColor: cardTints[index % cardTints.length] }}
                className="editorial-card-shadow flex flex-col justify-between rounded-xl border border-[#162E3A]/8 p-7"
              >
                <div>
                  <div className="flex h-64 items-end rounded-lg bg-[#162E3A] p-7">
                    <span className="font-serif text-8xl text-[#F4A588]/40">{leader.initials}</span>
                  </div>
                  <div className="pt-7">
                    <h2 className="font-serif text-4xl text-[#162E3A]">{leader.name}</h2>
                    <p className="mt-2 text-xs font-bold uppercase tracking-[.14em] text-[#B94B2B]">
                      {leader.role}
                    </p>
                    <p className="mt-5 text-sm leading-7 text-[#162E3A]/72">{leader.bio}</p>
                  </div>
                </div>
                <Link
                  href={`/leadership/${["ali-hamza", "ali-hussain", "sajeel-amjad"][index]}`}
                  className="mt-7 inline-flex items-center gap-2 border-t border-[#162E3A]/15 pt-5 text-xs font-bold uppercase tracking-[.12em] text-[#162E3A] transition hover:text-[#B94B2B]"
                >
                  View profile <ArrowUpRight size={14} />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-[#162E3A] py-24 text-[#FBF7F3]">
        <div className="container-main grid gap-12 lg:grid-cols-[.8fr_1.2fr]">
          <p className="eyebrow text-[#F4A588]">Research &amp; Innovation</p>
          <div className="rounded-xl border border-[#FBF7F3]/12 bg-[#10232D] p-8 sm:p-10">
            <div className="flex h-56 items-end rounded-lg bg-[#EC8866] p-8">
              <span className="font-serif text-8xl text-[#10232D]/35">HY</span>
            </div>
            <h2 className="mt-7 font-serif text-4xl">Hammad Younas</h2>
            <p className="mt-2 text-xs font-bold uppercase tracking-[.14em] text-[#F4A588]">
              Researcher
            </p>
            <p className="mt-6 max-w-2xl leading-8 text-[#FBF7F3]/74">
              A member of the research and innovation practice, contributing to technical
              exploration and the development of new technology concepts.
            </p>
            <Link
              href="/leadership/hammad-younas"
              className="mt-8 inline-flex items-center gap-3 border-b border-[#F4A588]/45 pb-2 text-sm text-[#F4A588] transition hover:border-[#FBF7F3] hover:text-[#FBF7F3]"
            >
              View profile <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
