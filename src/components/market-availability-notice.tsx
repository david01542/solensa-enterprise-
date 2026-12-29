"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useMarket } from "@/components/market-provider";
import { getAvailableCategoryIds, isServiceAvailableInMarket } from "@/lib/international";

type Props = {
  categoryId: string;
  serviceId?: string;
};

export function MarketAvailabilityNotice({ categoryId, serviceId }: Props) {
  const { market } = useMarket();
  if (!market) return null;
  const available = serviceId
    ? isServiceAvailableInMarket(market, categoryId, serviceId)
    : getAvailableCategoryIds(market).includes(categoryId);

  return (
    <p
      role="status"
      className="mt-5 max-w-2xl border-l border-[var(--solensa-platinum)]/55 pl-4 text-xs leading-6 text-[var(--solensa-white)]/70"
    >
      {available ? (
          <>This capability is listed for {market.name}. Specific scope and delivery are confirmed for each inquiry.</>
        ) : (
          <>
            This capability is not in the current service listing for {market.name}. You can still ask Solensa to confirm availability.{" "}
            <Link href="/contact" className="inline-flex items-center gap-1 font-semibold text-[var(--solensa-platinum)] underline underline-offset-4">
              Ask about availability <ArrowUpRight size={13} aria-hidden="true" />
            </Link>
          </>
        )}
    </p>
  );
}
