"use client";

import Image from "next/image";
import { useEffect, useRef, type PointerEvent } from "react";
import type { divisions } from "@/lib/site";

type Division = (typeof divisions)[number];

const labels: Record<string, string> = {
  "digital-transformation": "Digital & Marketing",
  "management-systems": "Enterprise Systems",
  "software-development": "Software",
  "website-development": "Websites",
  "mobile-application-development": "Mobile Apps",
  "artificial-intelligence": "AI Systems",
  "research-development": "R&D",
  "cloud-infrastructure": "Cloud & Integration",
};

export function HeroIntelligenceField({ items }: { items: Division[] }) {
  const fieldRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const field = fieldRef.current;
    if (!field || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const updateScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const rect = field.getBoundingClientRect();
        const progress = Math.max(-1, Math.min(1, (window.innerHeight * 0.5 - rect.top) / (window.innerHeight + rect.height)));
        field.style.setProperty("--hero-scroll", progress.toFixed(3));
      });
    };
    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    window.addEventListener("resize", updateScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", updateScroll);
      window.removeEventListener("resize", updateScroll);
    };
  }, []);

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "touch" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    event.currentTarget.style.setProperty("--pointer-x", `${(x * 14).toFixed(1)}px`);
    event.currentTarget.style.setProperty("--pointer-y", `${(y * 14).toFixed(1)}px`);
  };

  const resetPointer = (event: PointerEvent<HTMLDivElement>) => {
    event.currentTarget.style.setProperty("--pointer-x", "0px");
    event.currentTarget.style.setProperty("--pointer-y", "0px");
  };

  return <div ref={fieldRef} className="hero-intelligence-field" onPointerMove={handlePointerMove} onPointerLeave={resetPointer} role="img" aria-label="A polished silver Solensa core forms inside a connected wire structure with eight active division nodes">
    <div className="hero-intelligence-backdrop" aria-hidden="true" />
    <svg className="hero-intelligence-mesh" viewBox="0 0 800 560" aria-hidden="true">
      <defs><linearGradient id="hero-wire-silver" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#f0f4f6" stopOpacity=".86"/><stop offset=".46" stopColor="#9eabb3" stopOpacity=".46"/><stop offset="1" stopColor="#e5edf2" stopOpacity=".78"/></linearGradient></defs>
      <g className="hero-mesh-lines">
        <path d="M490 40C665 40 790 140 790 280S665 520 490 520 190 420 190 280 315 40 490 40Z" />
        <path d="M490 40C390 128 342 207 342 280S390 432 490 520M490 40C590 128 638 207 638 280S590 432 490 520" />
        <path d="M190 280C300 202 680 202 790 280M190 280C300 358 680 358 790 280" />
        <path d="M264 111C370 205 584 355 717 446M717 111C584 205 370 355 264 446" />
        <path d="M490 40C478 157 505 222 490 280S478 413 490 520M190 280C310 266 394 293 490 280S670 266 790 280" />
      </g>
      <g className="hero-mesh-points">{[[490,40],[790,280],[490,520],[190,280],[315,75],[665,75],[760,150],[760,410],[665,485],[315,485],[220,410],[220,150],[342,280],[638,280],[490,160],[490,400]].map(([x,y],i)=><circle key={i} cx={x} cy={y} r={i===0?4:2.8}/>)}</g>
    </svg>
    <div className="hero-orbit-halo" aria-hidden="true"><span/><span/><span/></div>
    <div className="hero-orbit-core" aria-hidden="true"><Image src="/images/solensa/solensa-mark-transparent.webp" alt="" width={116} height={116} priority /></div>
    <div className="hero-orbit-labels" aria-hidden="true">{items.map((item,index)=><span key={item.slug} className={`hero-orbit-label hero-orbit-label-${index+1}`}><i/>{labels[item.slug] ?? item.title}</span>)}</div>
  </div>;
}
