"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Globe } from "lucide-react";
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

export function LanguageSelector({ variant = "select" }: { variant?: "select" | "icon" }) {
  const router = useRouter();
  const { t, locale } = useSiteTranslation();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  function changeLanguage(nextLocale: string) {
    const targetLocale = supportedLocales.find((item) => item.code === nextLocale);
    if (!targetLocale) return;

    const segments = window.location.pathname.split("/").filter(Boolean);
    if (supportedLocales.some((item) => item.code === segments[0])) segments.shift();
    const path = segments.length ? `/${segments.join("/")}` : "";
    router.push(`/${targetLocale.code}${path}${window.location.search}${window.location.hash}`);
  }

  useEffect(() => {
    if (!menuOpen || variant !== "icon") return;
    const onPointerDown = (event: PointerEvent) => {
      if (event.target instanceof Node && !menuRef.current?.contains(event.target)) setMenuOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setMenuOpen(false);
      triggerRef.current?.focus();
    };
    document.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen, variant]);

  if (variant === "icon") {
    return (
      <div ref={menuRef} className="language-menu-root">
        <button
          ref={triggerRef}
          type="button"
          className="language-icon-control"
          aria-label={t("Website language")}
          aria-haspopup="menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <Globe size={20} strokeWidth={1.8} aria-hidden="true" />
        </button>
        {menuOpen && (
          <div role="menu" aria-label={t("Choose website language")} className="language-icon-menu">
            {supportedLocales.map((item) => (
              <button
                key={item.code}
                type="button"
                role="menuitem"
                aria-current={locale === item.code ? "true" : undefined}
                onClick={() => { setMenuOpen(false); changeLanguage(item.code); }}
              >
                <span>{languageNames[item.code]}</span><small>{item.code.toUpperCase()}</small>
              </button>
            ))}
          </div>
        )}
      </div>
    );
  }

  return (
    <label className="inline-flex items-center gap-2">
      <span className="sr-only">{t("Website language")}</span>
      <select
        aria-label={t("Website language")}
        value={locale}
        onChange={(event) => changeLanguage(event.target.value)}
        className="max-w-28 rounded-lg border border-[var(--solensa-white)]/20 bg-[var(--solensa-obsidian)] px-2.5 py-2 text-xs text-[var(--solensa-white)] outline-none transition focus:border-[var(--solensa-platinum)]"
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
