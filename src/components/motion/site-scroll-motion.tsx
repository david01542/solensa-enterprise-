"use client";

import { useEffect, useLayoutEffect } from "react";
import { usePathname } from "next/navigation";

type SolensaWindow = Window & { __solensaInitialPath?: string };

export function SiteScrollMotion() {
  const pathname = usePathname();

  useLayoutEffect(() => {
    const browserWindow = window as SolensaWindow;
    if (browserWindow.__solensaInitialPath === undefined) {
      browserWindow.__solensaInitialPath = pathname;
    }
  }, [pathname]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const sections = Array.from(document.querySelectorAll<HTMLElement>("main section:not(.home-hero)"));
    const targets = sections.flatMap((section) => {
      if (section.querySelector("[data-scroll-reveal]")) return [];
      const content = section.querySelector<HTMLElement>(":scope > .site-container, :scope > .container-main, :scope > .container")
        ?? section.querySelector<HTMLElement>(":scope > div:not([aria-hidden='true'])");
      return content ? [content] : [];
    });

    if (!("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.setAttribute("data-site-motion", "visible");
        observer.unobserve(entry.target);
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.04 });

    targets.forEach((target) => {
      if (target.getBoundingClientRect().top < window.innerHeight * 0.92) {
        target.setAttribute("data-site-motion", "visible");
      } else {
        target.setAttribute("data-site-motion", "pending");
        observer.observe(target);
      }
    });
    return () => {
      observer.disconnect();
      targets.forEach((target) => target.removeAttribute("data-site-motion"));
    };
  }, [pathname]);

  return null;
}
