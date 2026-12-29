"use client";

import { useSiteTranslation } from "@/components/localized-content";

export function ChangeCookieButton() {
  const { t } = useSiteTranslation();
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event("solensa-cookie-preferences"))}
      className="rounded-xl bg-[var(--solensa-obsidian)] px-6 py-4 text-sm font-semibold text-[var(--solensa-white)] transition hover:bg-[var(--solensa-gunmetal)]"
    >
      {t("Change Cookie Preferences")}
    </button>
  );
}
