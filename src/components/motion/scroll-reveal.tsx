"use client";

import { useEffect, useRef, type ReactNode } from "react";

let sharedRevealObserver: IntersectionObserver | null = null;
const pendingRevealTargets = new Set<HTMLElement>();

function observeRevealTarget(stage: HTMLElement) {
  if (!sharedRevealObserver) {
    sharedRevealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        const target = entry.target as HTMLElement;
        if (!entry.isIntersecting || !pendingRevealTargets.has(target)) return;
        pendingRevealTargets.delete(target);
        delete target.dataset.scrollPending;
        target.dataset.scrollVisible = "true";
        observer.unobserve(target);
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.04 });
  }

  pendingRevealTargets.add(stage);
  sharedRevealObserver.observe(stage);
  return () => {
    pendingRevealTargets.delete(stage);
    sharedRevealObserver?.unobserve(stage);
  };
}

export function ScrollReveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  const scope = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stage = scope.current;
    if (!stage || window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
    if (stage.getBoundingClientRect().top < window.innerHeight * 0.92) {
      stage.dataset.scrollVisible = "true";
      return;
    }

    stage.dataset.scrollPending = "true";
    const unobserve = observeRevealTarget(stage);
    return () => {
      unobserve();
      delete stage.dataset.scrollPending;
      delete stage.dataset.scrollVisible;
    };
  }, []);

  return <div ref={scope} className={`scroll-reveal-stage ${className}`} data-scroll-reveal="true">{children}</div>;
}
