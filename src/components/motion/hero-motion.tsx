"use client";

import { useRef, type ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function HeroMotion({ children }: { children: ReactNode }) {
  const scope = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!scope.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const hero = scope.current.querySelector<HTMLElement>(".home-hero");
    let disposed = false;
    // HeroSphere owns the intro reveal. Avoid a second GSAP reveal here.
    const revealOnScroll = () => {
      if (disposed || !scope.current) return;
      gsap.to(scope.current.querySelectorAll<HTMLElement>(".home-hero-copy"), {
        y: -28,
        autoAlpha: 0.12,
        ease: "none",
        scrollTrigger: {
          trigger: hero ?? scope.current,
          start: "top top",
          end: "bottom 30%",
          scrub: 0.7,
          invalidateOnRefresh: true,
        },
      });
      requestAnimationFrame(() => ScrollTrigger.refresh());
    };
    const sphere = scope.current.querySelector<HTMLElement>(".home-hero-sphere");
    if (sphere && sphere.dataset.introState !== "complete") {
      window.addEventListener("solensa:hero-intro-complete", revealOnScroll, { once: true });
    } else {
      revealOnScroll();
    }
    return () => {
      disposed = true;
      window.removeEventListener("solensa:hero-intro-complete", revealOnScroll);
    };
  }, { scope });

  return <div ref={scope} className="hero-motion-scope">{children}</div>;
}
