"use client";

import { useSiteTranslation } from "@/components/localized-content";

export function ChangeCookieButton() {
  const { t } = useSiteTranslation();
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event("solensa-cookie-preferences"))}
      className="rounded-xl bg-[#162E3A] px-6 py-4 text-sm font-semibold text-[#FBF7F3] transition hover:bg-[#B94B2B]"
    >
      {t("Change Cookie Preferences")}
    </button>
  );
}
