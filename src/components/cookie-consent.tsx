"use client";

import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import { supportedLocales, type LocaleCode } from "@/lib/international";
import { useSiteTranslation } from "@/components/localized-content";

type Preferences = { analytics: boolean; functional: boolean; marketing: boolean };
const defaults: Preferences = { analytics: false, functional: true, marketing: false };
const storageKey = "solensa-cookie-preferences";

const cookieCopy: Record<
  LocaleCode,
  {
    title: string;
    description: string;
    functional: string;
    analytics: string;
    marketing: string;
    reject: string;
    customize: string;
    hide: string;
    save: string;
    allow: string;
    saved: string;
    blocked: string;
    readError: string;
    close: string;
  }
> = {
  en: {
    title: "Cookie preferences",
    description:
      "Essential storage supports core website behavior. Optional analytics and marketing cookies are off unless you enable them.",
    functional: "Functional",
    analytics: "Analytics",
    marketing: "Marketing",
    reject: "Reject Non-Essential",
    customize: "Customize",
    hide: "Hide options",
    save: "Save Preferences",
    allow: "Allow All",
    saved: "Cookie preferences saved.",
    blocked: "Preferences applied for this visit, but your browser blocked saving them.",
    readError: "Could not read saved cookie preferences. Choose an option to continue.",
    close: "Close cookie preferences",
  },
  zh: {
    title: "Cookie 偏好设置",
    description: "必要存储支持网站核心功能。分析和营销 Cookie 默认关闭，除非您选择启用。",
    functional: "功能性",
    analytics: "分析",
    marketing: "营销",
    reject: "拒绝非必要 Cookie",
    customize: "自定义",
    hide: "隐藏选项",
    save: "保存偏好设置",
    allow: "全部允许",
    saved: "Cookie 偏好设置已保存。",
    blocked: "本次访问已应用偏好设置，但浏览器阻止了保存。",
    readError: "无法读取已保存的 Cookie 偏好设置。请选择一个选项。",
    close: "关闭 Cookie 偏好设置",
  },
  es: {
    title: "Preferencias de cookies",
    description:
      "El almacenamiento esencial permite las funciones básicas del sitio. Las cookies opcionales de análisis y marketing están desactivadas salvo que las habilites.",
    functional: "Funcionales",
    analytics: "Análisis",
    marketing: "Marketing",
    reject: "Rechazar las no esenciales",
    customize: "Personalizar",
    hide: "Ocultar opciones",
    save: "Guardar preferencias",
    allow: "Permitir todas",
    saved: "Preferencias de cookies guardadas.",
    blocked: "Preferencias aplicadas durante esta visita, pero el navegador impidió guardarlas.",
    readError: "No se pudieron leer las preferencias guardadas. Elige una opción para continuar.",
    close: "Cerrar preferencias de cookies",
  },
  fr: {
    title: "Préférences relatives aux cookies",
    description:
      "Le stockage essentiel permet les fonctions principales du site. Les cookies facultatifs d’analyse et de marketing sont désactivés sauf si vous les activez.",
    functional: "Fonctionnels",
    analytics: "Analyse",
    marketing: "Marketing",
    reject: "Refuser les cookies non essentiels",
    customize: "Personnaliser",
    hide: "Masquer les options",
    save: "Enregistrer les préférences",
    allow: "Tout autoriser",
    saved: "Préférences relatives aux cookies enregistrées.",
    blocked: "Préférences appliquées pour cette visite, mais le navigateur a bloqué leur enregistrement.",
    readError: "Impossible de lire les préférences enregistrées. Choisissez une option pour continuer.",
    close: "Fermer les préférences relatives aux cookies",
  },
  ar: {
    title: "تفضيلات ملفات تعريف الارتباط",
    description:
      "يتيح التخزين الأساسي وظائف الموقع الضرورية. تكون ملفات التحليلات والتسويق الاختيارية متوقفة ما لم تقم بتمكينها.",
    functional: "وظيفية",
    analytics: "تحليلات",
    marketing: "تسويق",
    reject: "رفض غير الضروري",
    customize: "تخصيص",
    hide: "إخفاء الخيارات",
    save: "حفظ التفضيلات",
    allow: "السماح بالكل",
    saved: "تم حفظ تفضيلات ملفات تعريف الارتباط.",
    blocked: "تم تطبيق التفضيلات لهذه الزيارة، لكن المتصفح منع حفظها.",
    readError: "تعذرت قراءة التفضيلات المحفوظة. اختر خيارًا للمتابعة.",
    close: "إغلاق تفضيلات ملفات تعريف الارتباط",
  },
  de: {
    title: "Cookie-Einstellungen",
    description:
      "Notwendiger Speicher unterstützt die grundlegenden Funktionen der Website. Optionale Analyse- und Marketing-Cookies sind deaktiviert, sofern Sie sie nicht aktivieren.",
    functional: "Funktional",
    analytics: "Analyse",
    marketing: "Marketing",
    reject: "Nicht notwendige ablehnen",
    customize: "Anpassen",
    hide: "Optionen ausblenden",
    save: "Einstellungen speichern",
    allow: "Alle zulassen",
    saved: "Cookie-Einstellungen gespeichert.",
    blocked: "Einstellungen gelten für diesen Besuch, aber Ihr Browser hat das Speichern verhindert.",
    readError: "Gespeicherte Cookie-Einstellungen konnten nicht gelesen werden. Wählen Sie eine Option, um fortzufahren.",
    close: "Cookie-Einstellungen schließen",
  },
  ru: {
    title: "Настройки файлов cookie",
    description:
      "Необходимое хранилище поддерживает основные функции сайта. Необязательные аналитические и маркетинговые cookie отключены, пока вы их не включите.",
    functional: "Функциональные",
    analytics: "Аналитика",
    marketing: "Маркетинг",
    reject: "Отклонить необязательные",
    customize: "Настроить",
    hide: "Скрыть параметры",
    save: "Сохранить настройки",
    allow: "Разрешить все",
    saved: "Настройки файлов cookie сохранены.",
    blocked: "Настройки применены для этого посещения, но браузер не разрешил их сохранить.",
    readError: "Не удалось прочитать сохранённые настройки cookie. Выберите вариант, чтобы продолжить.",
    close: "Закрыть настройки файлов cookie",
  },
};

function readPreferences(): { preferences: Preferences | null; error: boolean } {
  const cookieValue = document.cookie
    .split("; ")
    .find((cookie) => cookie.startsWith(`${storageKey}=`))
    ?.slice(storageKey.length + 1);
  let saved: string | null = null;
  let storageError = false;
  if (cookieValue) {
    try {
      saved = decodeURIComponent(cookieValue);
    } catch {
      storageError = true;
    }
  }
  if (!saved) {
    try {
      saved = localStorage.getItem(storageKey);
    } catch {
      storageError = true;
    }
  }
  if (!saved) return { preferences: null, error: storageError };
  try {
    const value: unknown = JSON.parse(saved);
    if (typeof value !== "object" || value === null) return { preferences: null, error: true };
    const parsed = value as Partial<Preferences>;
    if (
      typeof parsed.analytics !== "boolean" ||
      typeof parsed.functional !== "boolean" ||
      typeof parsed.marketing !== "boolean"
    ) {
      return { preferences: null, error: true };
    }
    return {
      preferences: {
        analytics: parsed.analytics,
        functional: parsed.functional,
        marketing: parsed.marketing,
      },
      error: false,
    };
  } catch {
    return { preferences: null, error: true };
  }
}

export function CookieConsent() {
  const { locale } = useSiteTranslation();
  const localeInfo = supportedLocales.find((item) => item.code === locale);
  const copy = cookieCopy[locale];
  const [open, setOpen] = useState(false);
  const [custom, setCustom] = useState(false);
  const [status, setStatus] = useState<string | null>(null);
  const [preferences, setPreferences] = useState<Preferences>(defaults);
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const [introReady, setIntroReady] = useState(false);

  useEffect(() => {
    const sphere = document.querySelector<HTMLElement>(".home-hero-sphere");
    const revealConsent = () => setIntroReady(true);
    if (!sphere || sphere.dataset.introState === "complete") {
      const readyTimer = window.setTimeout(revealConsent, 0);
      return () => window.clearTimeout(readyTimer);
    }
    window.addEventListener("solensa:hero-intro-complete", revealConsent, { once: true });
    const fallback = window.setTimeout(revealConsent, 10000);
    return () => {
      window.removeEventListener("solensa:hero-intro-complete", revealConsent);
      window.clearTimeout(fallback);
    };
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      const saved = readPreferences();
      if (saved.preferences) {
        setPreferences(saved.preferences);
        setOpen(false);
      } else {
        setOpen(true);
        if (saved.error) setStatus(cookieCopy[locale].readError);
      }
    }, 0);
    return () => window.clearTimeout(timer);
  }, [locale]);

  useEffect(() => {
    const event = () => {
      setStatus(null);
      setOpen(true);
    };
    window.addEventListener("solensa-cookie-preferences", event);
    return () => window.removeEventListener("solensa-cookie-preferences", event);
  }, []);

  useEffect(() => {
    if (!open || !dialogRef.current) return;
    const dialog = dialogRef.current;
    const getFocusable = () =>
      Array.from(
        dialog.querySelectorAll<HTMLElement>(
          'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      );
    const focusable = getFocusable();
    focusable[0]?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        return;
      }
      if (event.key !== "Tab") return;
      const items = getFocusable();
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, custom]);

  const save = (next: Preferences) => {
    let persisted = false;
    const value = JSON.stringify(next);
    try {
      localStorage.setItem(storageKey, value);
      persisted = true;
    } catch {}
    try {
      document.cookie = `${storageKey}=${encodeURIComponent(value)}; Path=/; Max-Age=31536000; SameSite=Lax${window.location.protocol === "https:" ? "; Secure" : ""}`;
      persisted = true;
    } catch {}
    setPreferences(next);
    setOpen(false);
    setStatus(
      persisted
        ? "Cookie preferences saved"
        : "Preferences applied for this visit, but your browser blocked saving them.",
    );
    window.setTimeout(() => setStatus(null), 5000);
    window.dispatchEvent(new Event("solensa-newsletter-open"));
  };

  return (
    <>
      {open && introReady && (
        <div
          ref={dialogRef}
          dir={localeInfo?.dir}
          role="dialog"
          aria-modal="true"
          aria-label={copy.title}
          className="pointer-events-auto fixed bottom-0 left-0 z-[70] max-h-[calc(100dvh-1rem)] w-full max-w-xl overflow-y-auto rounded-t-xl border border-[var(--solensa-white)]/12 bg-[var(--solensa-obsidian)] p-6 text-[var(--solensa-white)] shadow-2xl md:bottom-6 md:left-6 md:rounded-xl"
        >
          <div className="flex items-start justify-between">
            <h2 className="font-serif text-3xl">{copy.title}</h2>
            <button
              type="button"
              aria-label={copy.close}
              onClick={() => setOpen(false)}
              className="rounded-lg p-1.5 transition hover:bg-[var(--solensa-white)]/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--solensa-platinum)]"
            >
              <X size={18} />
            </button>
          </div>
          <p className="mt-4 text-sm leading-7 text-[var(--solensa-white)]/72">{copy.description}</p>
          {custom && (
            <div className="mt-5 space-y-3">
              {(["analytics", "functional", "marketing"] as const).map((key) => (
                <label
                  key={key}
                  className="flex cursor-pointer items-center justify-between border-t border-[var(--solensa-white)]/12 py-3 text-sm"
                >
                  <span>{copy[key]}</span>
                  <input
                    type="checkbox"
                    checked={preferences[key]}
                    disabled={key === "functional"}
                    onChange={(e) => setPreferences({ ...preferences, [key]: e.target.checked })}
                  />
                </label>
              ))}
            </div>
          )}
          <div className="mt-6 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => save(defaults)}
              className="rounded-lg border border-[var(--solensa-white)]/25 px-4 py-3 text-xs transition hover:border-[var(--solensa-platinum)]"
            >
              {copy.reject}
            </button>
            <button
              type="button"
              onClick={() => setCustom(!custom)}
              aria-expanded={custom}
              className="rounded-lg border border-[var(--solensa-white)]/25 px-4 py-3 text-xs transition hover:border-[var(--solensa-platinum)]"
            >
              {custom ? copy.hide : copy.customize}
            </button>
            {custom && (
              <button
                type="button"
                onClick={() => save(preferences)}
                className="rounded-lg bg-[var(--solensa-platinum)] px-4 py-3 text-xs font-semibold text-[var(--solensa-obsidian)]"
              >
                {copy.save}
              </button>
            )}
            <button
              type="button"
              onClick={() => save({ analytics: true, functional: true, marketing: true })}
              className="cursor-pointer rounded-lg bg-[var(--solensa-white)] px-4 py-3 text-xs font-bold text-[var(--solensa-obsidian)] transition hover:bg-[var(--solensa-platinum)]"
            >
              {copy.allow}
            </button>
          </div>
        </div>
      )}
      {status && (
        <div
          role="status"
          className="pointer-events-none fixed bottom-6 left-1/2 z-[74] -translate-x-1/2 rounded-full bg-[var(--solensa-obsidian)] px-5 py-3 text-center text-sm text-[var(--solensa-white)] shadow-xl"
        >
          {status === "Cookie preferences saved"
            ? copy.saved
            : status.startsWith("Preferences applied")
              ? copy.blocked
              : copy.readError}
        </div>
      )}
    </>
  );
}
