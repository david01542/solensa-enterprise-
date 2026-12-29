"use client";

import { useEffect, useRef } from "react";
import { supportedLocales } from "@/lib/international";

type SphereInstance = {
  live: boolean;
  seek?: (time: number) => void;
  resume?: () => void;
  destroy: () => void;
};

type SphereRoot = HTMLDivElement & {
  __sv?: SphereInstance;
};

type SphereWindow = Window & {
  __solensaInitialPath?: string;
  __solensaHeroIntroStarted?: boolean;
  SolensaHero?: {
    init: (root: SphereRoot) => SphereInstance;
  };
};

export function HeroSphere() {
  const rootRef = useRef<SphereRoot>(null);

  useEffect(() => {
    const root = rootRef.current;
    const hero = root?.closest<HTMLElement>(".home-hero");
    if (!root || !hero) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const browserWindow = window as SphereWindow;
    const initialPath = browserWindow.__solensaInitialPath;
    const introShouldPlay = !browserWindow.__solensaHeroIntroStarted && (initialPath === undefined
      || initialPath === "/"
      || supportedLocales.some(({ code }) => initialPath === `/${code}` || initialPath === `/${code}/`));
    let disposed = false;
    let revealTimer = 0;
    let startupTimer = 0;
    let script: HTMLScriptElement | null = null;
    let sphereInstance: SphereInstance | null = null;

    const revealPage = (announce = true) => {
      if (disposed || root.dataset.introState !== "forming") return;
      window.clearTimeout(startupTimer);
      root.dataset.introState = "revealing";
      hero.dataset.sphereState = "revealing";
      hero.classList.remove("is-armed");
      hero.classList.add("is-go");
      root.classList.add("is-go");
      if (announce) window.dispatchEvent(new Event("solensa:hero-intro-complete"));
      revealTimer = window.setTimeout(() => {
        if (!disposed) {
          root.dataset.introState = "complete";
          hero.dataset.sphereState = "settled";
        }
      }, 1700);
    };

    const onIntro = () => revealPage(false);
    root.addEventListener("solensa:hero-intro", onIntro, { once: true });

    if (reducedMotion || !introShouldPlay) {
      hero.dataset.sphereState = "settled";
      root.dataset.introState = "complete";
      hero.classList.remove("is-armed");
      hero.classList.add("is-go");
      root.removeEventListener("solensa:hero-intro", onIntro);
      return () => {
        disposed = true;
        root.removeEventListener("solensa:hero-intro", onIntro);
        delete hero.dataset.sphereState;
      };
    } else {
      browserWindow.__solensaHeroIntroStarted = true;
      hero.dataset.sphereState = "forming";
      root.dataset.introState = "forming";
      hero.classList.add("is-armed");
    }

    const device = navigator as Navigator & { deviceMemory?: number };
    const compactDevice = window.matchMedia("(max-width: 820px), (pointer: coarse)").matches;
    root.dataset.particles = device.deviceMemory && device.deviceMemory <= 4
      ? "900"
      : compactDevice ? "1200" : "1700";

    script = document.createElement("script");
    script.src = `${process.env.SOLENSA_BASE_PATH ?? ""}/solensa-hero-assets-v2/solensa-hero.js`;
    script.async = true;
    script.onload = () => {
      if (disposed) return;
      try {
        const engine = (window as SphereWindow).SolensaHero;
        sphereInstance = engine?.init(root) ?? null;
        if (!sphereInstance?.live) {
          revealPage();
          return;
        }
        // Keep the sphere animation running, but never make the page wait for its full timeline.
      } catch {
        revealPage();
      }
    };
    script.onerror = () => revealPage();
    document.head.appendChild(script);
    startupTimer = window.setTimeout(() => revealPage(), 1250);

    return () => {
      disposed = true;
      window.clearTimeout(revealTimer);
      window.clearTimeout(startupTimer);
      root.removeEventListener("solensa:hero-intro", onIntro);
      root.__sv?.destroy();
      if (script?.parentNode) script.parentNode.removeChild(script);
      delete hero.dataset.sphereState;
    };
  }, []);

  return (
    <>
    <noscript>
      <style>{`
        body:has(.home-hero-sphere[data-intro-state="forming"]) { overflow: auto; }
        body:has(.home-hero-sphere[data-intro-state="forming"]) main > :not(.home-hero),
        body:has(.home-hero-sphere[data-intro-state="forming"]) footer,
        body:has(.home-hero-sphere[data-intro-state="forming"]) .back-to-top,
        body:has(.home-hero-sphere[data-intro-state="forming"]) .home-hero-layout > :not(.home-hero-sphere) { opacity: 1; visibility: visible; pointer-events: auto; }
        body:has(.home-hero-sphere[data-intro-state="forming"]) .site-header { width: min(calc(100% - 40px), 1120px); min-width: 0; }
        body:has(.home-hero-sphere[data-intro-state="forming"]) .site-header-inner { min-height: 68px; justify-content: space-between; gap: 12px; padding: 8px 20px; }
        body:has(.home-hero-sphere[data-intro-state="forming"]) .site-header .site-logo { flex: initial; width: auto; height: auto; gap: 10px; padding: 0; border-radius: 999px; }
        body:has(.home-hero-sphere[data-intro-state="forming"]) .site-header .logo-wordmark,
        body:has(.home-hero-sphere[data-intro-state="forming"]) .site-header .site-nav,
        body:has(.home-hero-sphere[data-intro-state="forming"]) .site-header .site-header-cta,
        body:has(.home-hero-sphere[data-intro-state="forming"]) .site-header .site-mobile-toggle { flex: initial; width: auto; max-width: none; opacity: 1; visibility: visible; pointer-events: auto; overflow: visible; }
        .home-hero.hero.is-armed .rv { opacity: 1; transform: none; }
      `}</style>
    </noscript>
    <div
      ref={rootRef}
      className="home-hero-sphere"
      data-intro-state="forming"
      data-solensa-hero
      data-autoplay="false"
      data-particles="1500"
      data-speed="1.7"
      data-wires="1"
      data-thickness="1.2"
      data-brightness="1.4"
      data-glow="0.72"
      data-dof="0"
      data-grain="0.25"
      data-liquid="0.08"
      aria-hidden="true"
    >
      <div className="sv__stage" />
      <ol hidden>
        <li className="sv__item" data-scene="0" />
      </ol>
    </div>
    </>
  );
}
