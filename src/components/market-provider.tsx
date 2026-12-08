"use client";

import { createContext, useCallback, useContext, useMemo, useSyncExternalStore } from "react";
import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { getMarket, getAvailableCategoryIds, type Market } from "@/lib/international";

type MarketContextValue = {
  market: Market | null;
  selectMarket: (slug: string) => void;
};

const MarketContext = createContext<MarketContextValue | null>(null);
const STORAGE_KEY = "solensa-selected-market";

function subscribeToMarketChanges(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener("solensa-market-change", callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener("solensa-market-change", callback);
  };
}

function getSelectedMarketSlug() {
  try {
    const savedSlug = window.localStorage.getItem(STORAGE_KEY);
    return savedSlug ? getMarket(savedSlug)?.slug ?? null : null;
  } catch (error) {
    console.error("Could not read the selected market from browser storage.", error);
    return null;
  }
}

function getServerSelectedMarketSlug() {
  return null;
}

export function MarketProvider({ children }: { children: ReactNode }) {
  const selectedSlug = useSyncExternalStore(
    subscribeToMarketChanges,
    getSelectedMarketSlug,
    getServerSelectedMarketSlug,
  );

  const selectMarket = useCallback((slug: string) => {
    const selected = getMarket(slug);
    if (!selected) return;
    window.localStorage.setItem(STORAGE_KEY, selected.slug);
    const secure = window.location.protocol === "https:" ? "; Secure" : "";
    document.cookie = `solensa-market=${selected.slug}; Path=/; Max-Age=31536000; SameSite=Lax${secure}`;
    window.dispatchEvent(new Event("solensa-market-change"));
  }, []);

  const value = useMemo(
    () => ({ market: selectedSlug ? getMarket(selectedSlug) ?? null : null, selectMarket }),
    [selectedSlug, selectMarket],
  );

  return <MarketContext.Provider value={value}>{children}</MarketContext.Provider>;
}

export function useMarket() {
  const value = useContext(MarketContext);
  if (!value) throw new Error("useMarket must be used within a MarketProvider");
  return value;
}

export function getVisibleCategoryIds(market: Market | null): readonly string[] {
  return getAvailableCategoryIds(market);
}

type MarketLinkProps = Omit<ComponentProps<typeof Link>, "href" | "onClick"> & {
  market: Market;
};

export function MarketLink({ market, children, ...props }: MarketLinkProps) {
  const { selectMarket } = useMarket();
  return (
    <Link
      {...props}
      href={`/locations/${market.slug}`}
      onClick={() => selectMarket(market.slug)}
    >
      {children}
    </Link>
  );
}

