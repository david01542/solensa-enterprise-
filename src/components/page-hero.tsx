import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export function PageHero({
  eyebrow,
  title,
  description,
  visualSrc = "/images/solensa/showcase/silver-wire-mesh.webp",
  visualAlt = "Abstract silver engineering form",
}: {
  eyebrow: string;
  title: string;
  description: string;
  visualSrc?: string;
  visualAlt?: string;
}) {
  return (
    <section className="editorial-page-hero relative overflow-hidden bg-[var(--solensa-obsidian)] text-[var(--solensa-white)]">
      <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(90deg,transparent_49.95%,rgba(229,233,236,.055)_50%,transparent_50.05%)]" />
      <div className="container-main editorial-page-hero-inner relative">
        <div className="editorial-page-hero-copy">
          <p className="eyebrow text-[var(--solensa-platinum)]">{eyebrow}</p>
          <h1 className="type-page-title">{title}</h1>
          <p className="editorial-page-hero-description">{description}</p>
          <Link href="/contact" className="editorial-page-hero-cta">
            Discuss a challenge <ArrowUpRight size={16} />
          </Link>
        </div>
        <figure className="editorial-page-hero-visual">
          <Image fill priority src={visualSrc} alt={visualAlt} sizes="(max-width: 760px) 100vw, 46vw" />
          <figcaption>{eyebrow}</figcaption>
        </figure>
      </div>
    </section>
  );
}
