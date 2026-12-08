"use client";

import Link from "next/link";
import { useSiteTranslation } from "@/components/localized-content";

export function Logo({ light = false }: { light?: boolean }) {
  const { t } = useSiteTranslation();
  const ink = light ? "#F7F5EF" : "#17171D";
  const accent = light ? "#C59DFF" : "#6D42B8";

  return (
    <Link href="/" aria-label={t("Solensa Enterprise home")} className="flex items-center gap-3">
      <svg width="44" height="44" viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <path d="M24 2.5 43.5 13.75v20.5L24 45.5 4.5 34.25v-20.5L24 2.5Z" stroke={ink} strokeWidth="1.4"/>
        <path d="M31.5 17.5c-1.5-2-4.1-3-7.5-3-4.5 0-7.5 2-7.5 5 0 7 15 3 15 10 0 3-3 6-8 6-3 0-6-1-8-3" stroke={accent} strokeWidth="2" strokeLinecap="round"/>
      </svg>
      <span className={`whitespace-nowrap text-[14px] font-semibold tracking-[0.2em] ${light ? "text-[#F7F5EF]" : "text-[#17171D]"}`}>
        SOLENSA <span className="font-normal tracking-[0.15em] opacity-70">ENTERPRISE</span>
      </span>
    </Link>
  );
}
