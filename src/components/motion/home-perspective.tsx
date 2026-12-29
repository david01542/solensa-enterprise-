"use client";

import { useRef } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Container, Eyebrow } from "@/components/site-ui";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function HomePerspective() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    const section = sectionRef.current;
    if (!section || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const statement = section.querySelector<HTMLElement>(".home-statement");
    if (!statement) return;

    const timeline = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.8,
        invalidateOnRefresh: true,
      },
    });
    timeline.fromTo(statement, { "--perspective-fill": "0%" }, { "--perspective-fill": "100%", duration: 1, ease: "none" }, 0);
  }, { scope: sectionRef, dependencies: [] });

  return (
    <section ref={sectionRef} className="home-statement-section home-perspective-section" aria-labelledby="home-perspective-heading">
      <div className="home-perspective-pin">
        <Container className="home-perspective-content">
          <Eyebrow className="home-perspective-eyebrow text-[var(--solensa-platinum)]">THE SOLENSA PERSPECTIVE</Eyebrow>
          <h2 id="home-perspective-heading" className="home-statement">Technology should do more than function. <span>It should move business forward.</span></h2>
          <div className="home-statement-footer home-perspective-support">
            <p>We unite AI, software, digital strategy and systems architecture to turn business complexity into intelligent, connected and scalable operations.</p>
            <Link href="/about" className="home-statement-link">About Solensa <ArrowUpRight aria-hidden="true" size={16}/></Link>
          </div>
        </Container>
      </div>
    </section>
  );
}
