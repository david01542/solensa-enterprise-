"use client";

import { useRouter } from "next/navigation";
import { supportedLocales, type LocaleCode } from "@/lib/international";
import { useSiteTranslation } from "@/components/localized-content";

const languageNames: Record<LocaleCode, string> = {
  en: "English",
  zh: "中文",
  es: "Español",
  fr: "Français",
  ar: "العربية",
  de: "Deutsch",
  ru: "Русский",
};

export function LanguageSelector() {
  const router = useRouter();
  const { t, locale } = useSiteTranslation();

  function changeLanguage(nextLocale: string) {
    const targetLocale = supportedLocales.find((item) => item.code === nextLocale);
    if (!targetLocale) return;

    const segments = window.location.pathname.split("/").filter(Boolean);
    if (supportedLocales.some((item) => item.code === segments[0])) segments.shift();
    const path = segments.length ? `/${segments.join("/")}` : "";
    router.push(`/${targetLocale.code}${path}${window.location.search}${window.location.hash}`);
  }

  return (
    <label className="inline-flex items-center gap-2">
      <span className="sr-only">{t("Website language")}</span>
      <select
        aria-label={t("Website language")}
        value={locale}
        onChange={(event) => changeLanguage(event.target.value)}
        className="max-w-28 rounded-lg border border-[#FBF7F3]/20 bg-[#162E3A] px-2.5 py-2 text-xs text-[#FBF7F3] outline-none transition focus:border-[#EC8866]"
      >
        {supportedLocales.map((item) => (
          <option key={item.code} value={item.code} translate="no">
            {languageNames[item.code]}
          </option>
        ))}
      </select>
    </label>
  );
}
