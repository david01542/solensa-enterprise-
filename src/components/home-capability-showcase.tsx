"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import Link from "next/link";
import { ArrowUpRight, Network, Layers3, Code2, BrainCircuit, Workflow, ScanLine } from "lucide-react";
import type { divisions } from "@/lib/site";

type Division = (typeof divisions)[number];

const icons = [Network, Layers3, Code2, BrainCircuit, Workflow, ScanLine];
const homepageCapabilitySlugs = new Set([
  "digital-transformation",
  "management-systems",
  "software-development",
  "artificial-intelligence",
  "research-development",
  "cloud-infrastructure",
]);

const seoHomepageService = {
  slug: "search-engine-optimization-seo",
  title: "Search Engine Optimization (SEO)",
  short: "Organic search visibility and technical foundations",
  description: "Improve discoverability with a considered approach to technical SEO, useful content and search performance.",
  services: ["Technical SEO", "Content strategy", "Search performance"],
};

export function HomeCapabilityShowcase({ items }: { items: Division[] }) {
  const displayedItems = [
    ...items
    .filter((item) => homepageCapabilitySlugs.has(item.slug))
    .map((item) => ({ ...item, displayNumber: "" })),
    { ...seoHomepageService, number: "", displayNumber: "" },
  ].map((item, index) => ({ ...item, displayNumber: String(index + 1).padStart(2, "0") }));
  const [activeIndex, setActiveIndex] = useState(0);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;

    const choices = Array.from(list.querySelectorAll<HTMLButtonElement>(".home-capability-choice"));
    let frame = 0;
    const updateActiveChoice = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const center = window.innerHeight / 2;
        const zone = window.innerHeight * 0.22;
        const listBounds = list.getBoundingClientRect();
        if (listBounds.bottom < center - zone || listBounds.top > center + zone) return;
        const focused = choices
          .map((choice, index) => ({ index, distance: Math.abs(choice.getBoundingClientRect().top + choice.getBoundingClientRect().height / 2 - center) }))
          .filter((choice) => choice.distance <= zone)
          .sort((a, b) => a.distance - b.distance)[0];
        if (focused) setActiveIndex(focused.index);
      });
    };

    updateActiveChoice();
    window.addEventListener("scroll", updateActiveChoice, { passive: true });
    window.addEventListener("resize", updateActiveChoice);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", updateActiveChoice);
      window.removeEventListener("resize", updateActiveChoice);
    };
  }, [displayedItems.length]);

  const active = displayedItems[activeIndex] ?? displayedItems[0];
  if (!active) return null;

  const Icon = icons[activeIndex % icons.length];
  const relatedServices = active.services.slice(0, 3);

  return (
    <div className="home-capability-showcase">
      <div ref={listRef} className="home-capability-list" role="group" aria-label="Select a Solensa business capability">
        <div className="home-capability-list-heading" aria-hidden="true"><span>Service</span></div>
        {displayedItems.map((item, index) => (
          <button
            key={item.slug}
            type="button"
            className="home-capability-choice"
            data-active={activeIndex === index}
            aria-pressed={activeIndex === index}
            aria-controls="home-capability-detail"
            onMouseEnter={() => setActiveIndex(index)}
            onFocus={() => setActiveIndex(index)}
            onClick={() => setActiveIndex(index)}
          >
            <span className="home-capability-choice-number">{item.displayNumber}</span>
            <span className="home-capability-choice-copy">
              <strong>{item.title}</strong>
              <small>{item.short}</small>
            </span>
            <span className="home-capability-choice-price" aria-label="Pricing confirmed after consultation">Pricing on request</span>
          </button>
        ))}
        <Link className="home-capability-all" href="/services">Explore all services <ArrowUpRight aria-hidden="true" size={15} /></Link>
      </div>

      <article
        className="home-capability-detail"
        id="home-capability-detail"
        aria-live="polite"
        style={{ "--profile-progress": `${((activeIndex + 1) / displayedItems.length) * 100}%` } as CSSProperties}
      >
        <div key={active.slug} className="home-capability-detail-content">
          <div className="home-capability-detail-meta"><span>{active.displayNumber} / {String(displayedItems.length).padStart(2, "0")}</span><span>CAPABILITY PROFILE</span></div>
          <div className="home-capability-detail-mark" aria-hidden="true"><Icon size={24} strokeWidth={1.35} /></div>
          <p className="home-capability-detail-kicker">{active.short}</p>
          <h3>{active.title}</h3>
          <p className="home-capability-detail-description">{active.description}</p>
          <div className="home-capability-service-list">
            {relatedServices.map((service, index) => <span key={service}><small>0{index + 1}</small>{service}</span>)}
          </div>
          <Link href={`/businesses/${active.slug}`} className="home-capability-detail-link">View capability <ArrowUpRight aria-hidden="true" size={16} /></Link>
        </div>
        <svg className="home-capability-structure" viewBox="0 0 560 240" aria-hidden="true" preserveAspectRatio="none">
          <path d={`M38 ${140 + (activeIndex % 3) * 8}H174L240 ${70 + (activeIndex % 4) * 12}H354L420 ${125 + (activeIndex % 2) * 16}H522`} />
          <path d={`M38 ${176 - (activeIndex % 3) * 10}H136L203 ${205 - (activeIndex % 4) * 13}H330L393 ${160 + (activeIndex % 2) * 12}H522`} />
          {[38, 174, 240, 354, 420, 522].map((x, index) => <circle key={`${x}-${index}`} cx={x} cy={index % 2 === 0 ? 140 + (activeIndex % 3) * 8 : 70 + (activeIndex % 4) * 12} r={index === 2 ? 4 : 2.5} />)}
        </svg>
      </article>
    </div>
  );
}
