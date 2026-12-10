"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ChevronDown, Menu, X, ArrowUpRight } from "lucide-react";
import { Logo } from "./logo";
import { divisions } from "@/lib/site";
import { markets } from "@/lib/international";
import { getVisibleCategoryIds, useMarket } from "@/components/market-provider";
import { LanguageSelector } from "@/components/language-selector";
import { useSiteTranslation } from "@/components/localized-content";

export function Header() {
  const { t, translateData } = useSiteTranslation();
  const [open, setOpen] = useState(false);
  const [mega, setMega] = useState<string | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const openMega = (name: string) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setMega(name);
  };
  const closeMega = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setMega(null), 180);
  };
  const toggleMega = (name: string) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setMega((current) => (current === name ? null : name));
  };

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMega(null);
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const { market, selectMarket } = useMarket();
  const localizedDivisions = translateData(divisions);
  const visibleDivisions = localizedDivisions.filter((division) =>
    getVisibleCategoryIds(market).includes(division.slug),
  );
  const mobileLinks = [
    ["/", t("Home")],
    ["/about", t("About Solensa")],
    ["/our-vision", t("Our Vision")],
    ["/mission-values", t("Mission & Values")],
    ["/businesses", t("Our Businesses")],
    ["/technology", t("Technology Library")],
    ["/research", t("Research & Development")],
    ["/leadership", t("Leadership")],
    ["/insights", t("Insights")],
    ["/blog", t("Blog")],
    ["/locations", t("Locations")],
    ["/partnerships", t("Partnerships")],
    ["/contact", t("Contact")],
  ];

  return (
    <header className="fixed inset-x-4 top-4 z-50 w-auto rounded-xl border border-[#FBF7F3]/12 bg-[#10232D]/95 text-[#FBF7F3] shadow-[0_14px_34px_-12px_rgba(16,35,45,0.45)] backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-[1440px] items-center justify-between px-4 sm:h-24 sm:px-6 lg:px-12">
        <Logo light />
        <nav aria-label={t("Main navigation")} className="hidden items-center gap-5 xl:flex">
          <Link className="nav-link rounded-md px-1 py-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EC8866]" href="/">
            {t("Home")}
          </Link>
          <div className="relative" onMouseEnter={() => openMega("corporate")} onMouseLeave={closeMega}>
            <button
              type="button"
              aria-expanded={mega === "corporate"}
              onClick={() => toggleMega("corporate")}
              className="nav-link flex items-center gap-1 rounded-md px-1 py-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EC8866]"
            >
              {t("Corporate")} <ChevronDown size={12} />
            </button>
            {mega === "corporate" && (
              <div className="absolute left-0 top-9 w-[280px] rounded-xl border border-[#FBF7F3]/12 bg-[#162E3A] p-3 shadow-2xl">
                {[
                  ["/about", "About Solensa", "Company overview"],
                  ["/our-vision", "Our Vision", "Long-term direction"],
                  ["/mission-values", "Mission & Values", "Purpose and principles"],
                  ["/corporate-strategy", "Corporate Strategy", "Strategic priorities"],
                  ["/leadership", "Leadership & Governance", "Founding leadership"],
                  ["/our-approach", "Our Approach", "How we work"],
                ].map(([href, title, desc]) => (
                  <Link
                    key={href}
                    href={href}
                    onClick={() => setMega(null)}
                    className="block rounded-lg px-4 py-3 transition duration-300 hover:bg-[#FBF7F3]/8 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EC8866]"
                  >
                    <span className="block text-sm">{t(title)}</span>
                    <span className="mt-1 block text-[10px] text-[#F4A588]">{t(desc)}</span>
                  </Link>
                ))}
              </div>
            )}
          </div>
          <div className="relative" onMouseEnter={() => openMega("businesses")} onMouseLeave={closeMega}>
            <button
              type="button"
              aria-expanded={mega === "businesses"}
              onClick={() => toggleMega("businesses")}
              className="nav-link flex items-center gap-1 rounded-md px-1 py-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EC8866]"
            >
              {t("Services")} <ChevronDown size={12} />
            </button>
            {mega === "businesses" && (
              <div className="absolute left-1/2 top-9 grid w-[720px] -translate-x-1/2 grid-cols-2 gap-1 rounded-xl border border-[#FBF7F3]/12 bg-[#162E3A] p-3 shadow-2xl">
                {visibleDivisions.map((d) => (
                  <Link
                    key={d.slug}
                    href={`/businesses/${d.slug}${market ? `?market=${market.slug}` : ""}`}
                    onClick={() => setMega(null)}
                    className="rounded-lg px-5 py-4 transition duration-300 hover:bg-[#FBF7F3]/8 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EC8866]"
                  >
                    <span className="block text-[10px] tracking-[.15em] text-[#F4A588]">{d.number}</span>
                    <span className="mt-1 block text-sm">{d.title}</span>
                  </Link>
                ))}
              </div>
            )}
          </div>
          <Link className="nav-link rounded-md px-1 py-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EC8866]" href="/technology">
            {t("Technology")}
          </Link>
          <Link className="nav-link rounded-md px-1 py-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EC8866]" href="/research">
            {t("R&D")}
          </Link>
          <Link className="nav-link rounded-md px-1 py-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EC8866]" href="/blog">
            {t("Blog")}
          </Link>
          <div className="relative" onMouseEnter={() => openMega("locations")} onMouseLeave={closeMega}>
            <button
              type="button"
              aria-expanded={mega === "locations"}
              onClick={() => toggleMega("locations")}
              className="nav-link flex items-center gap-1 rounded-md px-1 py-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EC8866]"
            >
              {t("Locations")} <ChevronDown size={12} />
            </button>
            {mega === "locations" && (
              <div className="absolute right-0 top-9 grid w-[540px] grid-cols-2 gap-1 rounded-xl border border-[#FBF7F3]/12 bg-[#162E3A] p-3 shadow-2xl">
                {markets.map((item) => (
                  <Link
                    key={item.slug}
                    href={`/locations/${item.slug}`}
                    onClick={() => {
                      selectMarket(item.slug);
                      setMega(null);
                      setOpen(false);
                    }}
                    className="rounded-lg px-5 py-3.5 text-sm transition duration-300 hover:bg-[#FBF7F3]/8 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EC8866]"
                  >
                    {t(item.name)}
                    <span className="ml-2 text-[10px] text-[#F4A588]">{item.isoCode}</span>
                  </Link>
                ))}
              </div>
            )}
          </div>
          <LanguageSelector />
        </nav>
        <Link
          href="/contact"
          className="hidden items-center gap-3 rounded-xl border border-[#F4A588]/45 px-5 py-3 text-xs font-semibold tracking-wide transition duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[#EC8866] hover:bg-[#EC8866] hover:text-[#10232D] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#EC8866] lg:flex"
        >
          {t("Business Inquiry")} <ArrowUpRight size={15} />
        </Link>
        <button
          type="button"
          aria-label={open ? t("Close menu") : t("Open menu")}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
          className="rounded-lg p-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EC8866] lg:flex xl:hidden"
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <nav
          aria-label={t("Mobile navigation")}
          className="absolute left-0 top-20 h-[calc(100vh-6rem)] w-full overflow-y-auto rounded-b-xl border-x border-b border-[#FBF7F3]/12 bg-[#162E3A] px-6 py-8 shadow-2xl sm:top-24 sm:h-[calc(100vh-7rem)] xl:hidden"
        >
          {mobileLinks.map(([href, label]) => (
            <Link
              key={`${href}-${label}`}
              href={href}
              onClick={() => setOpen(false)}
              className="block border-b border-[#FBF7F3]/12 py-4 font-serif text-xl transition hover:text-[#F4A588]"
            >
              {label}
            </Link>
          ))}
          <div className="pt-6">
            <LanguageSelector />
          </div>
        </nav>
      )}
    </header>
  );
}
