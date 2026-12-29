"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";

const slides = [
  {
    image: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=2200&q=90",
    alt: "Team collaborating around a technology project",
  },
  {
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=2200&q=90",
    alt: "Software engineer working on a website or management system",
  },
  {
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=2200&q=90",
    alt: "Technology professional reviewing business data",
  },
  {
    image: "https://images.unsplash.com/photo-1555255707-c07966088b7b?auto=format&fit=crop&w=2200&q=90",
    alt: "Engineer training an artificial intelligence model",
  },
];

export function HeroCarousel() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActive((current) => (current + 1) % slides.length);
    }, 7000);
    return () => window.clearInterval(timer);
  }, []);

  const previous = () => setActive((current) => (current - 1 + slides.length) % slides.length);
  const next = () => setActive((current) => (current + 1) % slides.length);

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Solensa Enterprise introduction"
      className="relative min-h-[760px] overflow-hidden bg-[var(--solensa-obsidian)] text-[var(--solensa-white)]"
    >
      {slides.map((slide, index) => (
        <div
          key={slide.image}
          aria-hidden={index !== active}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === active ? "opacity-100" : "pointer-events-none opacity-0"
          }`}
        >
          <Image
            fill
            priority={index === 0}
            src={slide.image}
            alt={slide.alt}
            sizes="100vw"
            className="object-cover opacity-40"
          />
        </div>
      ))}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_84%_22%,rgba(236,136,102,0.2),transparent_48%),linear-gradient(90deg,rgba(16,35,45,0.95)_0%,rgba(16,35,45,0.62)_58%,rgba(16,35,45,0.22)_100%)]" />
      <div className="container-main relative flex min-h-[760px] items-end pb-20 pt-36">
        <div className="max-w-[760px]" aria-live="polite">
          <p className="eyebrow mb-7 text-[var(--solensa-platinum)]">Technology &amp; Innovation Group</p>
          <h1 className="display text-[56px] sm:text-[78px] lg:text-[98px]">
            Engineering Intelligence.
            <br />
            <em className="font-normal text-[var(--solensa-platinum)]">Building What Comes Next.</em>
          </h1>
          <p className="mt-8 max-w-xl text-base leading-7 text-[var(--solensa-white)]/78">
            Solensa Enterprise advances digital transformation, software, artificial intelligence
            and applied research.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/businesses"
              className="inline-flex items-center gap-6 rounded-xl bg-[var(--solensa-platinum)] px-6 py-4 text-sm font-semibold text-[var(--solensa-obsidian)] transition hover:bg-[var(--solensa-white)]"
            >
              Explore Our Businesses <ArrowRight size={17} />
            </Link>
            <Link
              href="/about"
              className="inline-flex items-center gap-6 rounded-xl border border-[var(--solensa-white)]/35 px-6 py-4 text-sm font-semibold transition hover:border-[var(--solensa-platinum)] hover:text-[var(--solensa-platinum)]"
            >
              Discover Our Vision <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>
      </div>
      <div className="absolute bottom-8 right-6 flex items-center gap-3 lg:right-12">
        <button
          type="button"
          onClick={previous}
          aria-label="Previous hero slide"
          className="grid h-11 w-11 place-items-center rounded-lg border border-[var(--solensa-white)]/30 transition hover:bg-[var(--solensa-platinum)] hover:text-[var(--solensa-obsidian)]"
        >
          <ArrowLeft size={17} />
        </button>
        <div className="flex gap-2" role="tablist" aria-label="Choose hero slide">
          {slides.map((slide, index) => (
            <button
              key={slide.image}
              type="button"
              role="tab"
              aria-selected={active === index}
              aria-label={`Show slide ${index + 1}`}
              onClick={() => setActive(index)}
              className={`h-1 rounded-full transition-all ${
                active === index ? "w-8 bg-[var(--solensa-platinum)]" : "w-4 bg-[var(--solensa-white)]/45"
              }`}
            />
          ))}
        </div>
        <button
          type="button"
          onClick={next}
          aria-label="Next hero slide"
          className="grid h-11 w-11 place-items-center rounded-lg border border-[var(--solensa-white)]/30 transition hover:bg-[var(--solensa-platinum)] hover:text-[var(--solensa-obsidian)]"
        >
          <ArrowRight size={17} />
        </button>
      </div>
    </section>
  );
}
