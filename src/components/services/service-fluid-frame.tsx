"use client";

import { useCallback, useEffect, useRef } from "react";
import Script from "next/script";

type ServicesApi = { init: (root: HTMLElement) => { destroy: () => void } };
type ServiceRoot = HTMLElement & { __sv?: { destroy: () => void } };

export function ServiceFluidFrame({ scene, number, title }: { scene: number; number: string; title: string }) {
  const rootRef = useRef<HTMLElement>(null);

  const initialize = useCallback(() => {
    const root = rootRef.current as ServiceRoot | null;
    const api = (window as Window & { SolensaServices?: ServicesApi }).SolensaServices;
    if (!root || !api || root.__sv) return;
    const device = navigator as Navigator & { deviceMemory?: number };
    const compactDevice = window.matchMedia("(max-width: 820px), (pointer: coarse)").matches;
    root.dataset.particles = device.deviceMemory && device.deviceMemory <= 4
      ? "900"
      : compactDevice ? "1200" : "1800";
    root.__sv = api.init(root);
  }, []);

  useEffect(() => {
    const root = rootRef.current as ServiceRoot | null;
    initialize();
    return () => {
      root?.__sv?.destroy();
      if (root) delete root.__sv;
    };
  }, [initialize]);

  return (
    <>
      <section ref={rootRef} className="sv service-fluid-frame" data-sv data-interval="7000" data-particles="1800" aria-label={`${title} animated fluid visual`}>
        <ol className="sv__list" aria-hidden="true">
          <li className="sv__item" data-scene={scene}>
            <button className="sv__btn" type="button" tabIndex={-1} aria-expanded="true">
              <span><span className="sv__nm">{title}</span></span>
            </button>
          </li>
        </ol>
        <div className="sv__stage" aria-hidden="true">
          <div className="service-fluid-caption"><span>{number} / 08</span><strong>{title}</strong></div>
        </div>
      </section>
      <Script src="/solensa-services-package/js/solensa-services.js" strategy="afterInteractive" onReady={initialize} />
    </>
  );
}

export function serviceSceneForDetail(division: string, slug: string): number {
  const key = `${division}-${slug}`.toLowerCase();
  if (/seo|search-engine/.test(key)) return 2;
  if (/marketing|paid-media|content/.test(key)) return 0;
  if (/management|enterprise-system|erp|crm/.test(key)) return 1;
  if (/website|web-development/.test(key)) return 4;
  if (/artificial|intelligence|automation|ai-/.test(key)) return 5;
  if (/research|development-r-and-d/.test(key)) return 6;
  if (/cloud|infrastructure/.test(key)) return 7;
  if (/mobile|application/.test(key)) return 3;
  return 3;
}
