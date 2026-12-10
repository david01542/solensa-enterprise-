"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { useSiteTranslation } from "@/components/localized-content";

export function BackToTop() {
  const { t } = useSiteTranslation();
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 700);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return visible ? (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label={t("Back to top")}
      className="fixed bottom-6 right-6 z-40 rounded-xl bg-[#162E3A] p-3 text-[#FBF7F3] shadow-[0_14px_30px_-8px_rgba(16,35,45,0.4)] transition duration-500 hover:bg-[#B94B2B] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#EC8866]"
    >
      <ArrowUp size={18} />
    </button>
  ) : null;
}
