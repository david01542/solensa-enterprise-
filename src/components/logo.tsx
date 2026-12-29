"use client";

import Link from "next/link";
import Image from "next/image";
import { useSiteTranslation } from "@/components/localized-content";

export function Logo({ light = false, framed = false, showEnterprise = true, priority = false }: { light?: boolean; framed?: boolean; showEnterprise?: boolean; priority?: boolean }) {
  const { t } = useSiteTranslation();
  return (
    <Link
      href="/"
      aria-label={t(showEnterprise ? "Solensa Enterprise home" : "Solensa home")}
      className="site-logo flex items-center gap-3 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B8BEC1]"
    >
      <span className={framed ? "logo-medallion" : undefined}>
        <Image src="/images/solensa/solensa-mark-transparent.webp" alt="" width={44} height={44} className="logo-symbol" loading={priority ? "eager" : "lazy"} fetchPriority={priority ? "high" : "auto"} />
      </span>
      <span
        className={`logo-wordmark whitespace-nowrap text-[14px] font-semibold tracking-[0.2em] ${
          light ? "text-[var(--solensa-white)]" : "text-[var(--solensa-graphite)]"
        }`}
      >
        SOLENSA {showEnterprise && <span className="font-normal tracking-[0.15em] opacity-75">ENTERPRISE</span>}
      </span>
    </Link>
  );
}
