"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { useSiteTranslation } from "@/components/localized-content";

export function BackToTop() {
  const { t } = useSiteTranslation();
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    let isVisible = false;
    const onScroll = () => {
      const nextVisible = window.scrollY > 700;
      if (nextVisible === isVisible) return;
      isVisible = nextVisible;
      setVisible(nextVisible);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return visible ? (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label={t("Back to top")}
      className="fixed bottom-6 right-6 z-40 rounded-xl bg-[var(--solensa-obsidian)] p-3 text-[var(--solensa-white)] shadow-[0_14px_30px_-8px_rgba(16,35,45,0.4)] transition duration-500 hover:bg-[var(--solensa-gunmetal)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--solensa-platinum)]"
    >
      <ArrowUp size={18} />
    </button>
  ) : null;
}
