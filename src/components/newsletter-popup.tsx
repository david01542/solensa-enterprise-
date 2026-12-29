"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import { supportedLocales, type LocaleCode } from "@/lib/international";
import { useSiteTranslation } from "@/components/localized-content";
import { TurnstileWidget } from "@/components/turnstile-widget";
import { callPublicFunction } from "@/lib/api-client";
import { clientNewsletterSchema } from "@/lib/validation";

const newsletterCopy: Record<
  LocaleCode,
  {
    title: string;
    description: string;
    email: string;
    placeholder: string;
    consent: string;
    submit: string;
    submitting: string;
    dismiss: string;
    close: string;
  }
> = {
  en: {
    title: "Stay in the loop",
    description: "Get occasional updates on technology, research, and Solensa capabilities.",
    email: "Email address",
    placeholder: "you@example.com",
    consent: "I consent to receive occasional updates from Solensa Enterprise.",
    submit: "Notify me",
    submitting: "Subscribing...",
    dismiss: "Not now",
    close: "Close newsletter",
  },
  zh: {
    title: "获取最新动态",
    description: "定期了解技术、研究和 Solensa 能力的最新消息。",
    email: "电子邮箱",
    placeholder: "you@example.com",
    consent: "我同意接收来自 Solensa Enterprise 的定期更新。",
    submit: "通知我",
    submitting: "正在订阅...",
    dismiss: "暂不",
    close: "关闭新闻邮件窗口",
  },
  es: {
    title: "Mantente al día",
    description: "Recibe novedades ocasionales sobre tecnología, investigación y las capacidades de Solensa.",
    email: "Correo electrónico",
    placeholder: "tu@ejemplo.com",
    consent: "Acepto recibir actualizaciones ocasionales de Solensa Enterprise.",
    submit: "Avisadme",
    submitting: "Suscribiendo...",
    dismiss: "Ahora no",
    close: "Cerrar el boletín",
  },
  fr: {
    title: "Restez informé",
    description: "Recevez ponctuellement des actualités sur la technologie, la recherche et les compétences de Solensa.",
    email: "Adresse e-mail",
    placeholder: "vous@exemple.com",
    consent: "J'accepte de recevoir des actualités occasionnelles de Solensa Enterprise.",
    submit: "Me tenir informé",
    submitting: "Inscription...",
    dismiss: "Pas maintenant",
    close: "Fermer la newsletter",
  },
  ar: {
    title: "ابقَ على اطلاع",
    description: "احصل على تحديثات دورية حول التقنية والأبحاث وقدرات Solensa.",
    email: "البريد الإلكتروني",
    placeholder: "you@example.com",
    consent: "أوافق على تلقي تحديثات دورية من Solensa Enterprise.",
    submit: "أخبرني",
    submitting: "جارٍ الاشتراك...",
    dismiss: "ليس الآن",
    close: "إغلاق النشرة البريدية",
  },
  de: {
    title: "Auf dem Laufenden bleiben",
    description: "Erhalten Sie gelegentliche Neuigkeiten zu Technologie, Forschung und den Kompetenzen von Solensa.",
    email: "E-Mail-Adresse",
    placeholder: "sie@beispiel.de",
    consent: "Ich stimme dem Erhalt gelegentlicher Updates von Solensa Enterprise zu.",
    submit: "Informieren Sie mich",
    submitting: "Wird gesendet...",
    dismiss: "Jetzt nicht",
    close: "Newsletter schließen",
  },
  ru: {
    title: "Будьте в курсе",
    description: "Получайте новости о технологиях, исследованиях и возможностях Solensa.",
    email: "Электронная почта",
    placeholder: "you@example.com",
    consent: "Я согласен получать периодические обновления от Solensa Enterprise.",
    submit: "Уведомить меня",
    submitting: "Подписка...",
    dismiss: "Не сейчас",
    close: "Закрыть окно рассылки",
  },
};

function getCookie(name: string) {
  const entry = document.cookie.split("; ").find((cookie) => cookie.startsWith(`${name}=`));
  return entry?.slice(name.length + 1) ?? null;
}

export function NewsletterPopup() {
  const { locale, t } = useSiteTranslation();
  const localeInfo = supportedLocales.find((item) => item.code === locale);
  const copy = newsletterCopy[locale];
  const [open, setOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [consentGiven, setConsentGiven] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [turnstileToken, setTurnstileToken] = useState("");
  const [turnstileReset, setTurnstileReset] = useState(0);
  const websiteRef = useRef<HTMLInputElement | null>(null);
  const dialogRef = useRef<HTMLDivElement | null>(null);

  const handleTokenChange = useCallback((token: string) => {
    setTurnstileToken(token);
  }, []);

  useEffect(() => {
    const show = () => {
      if (getCookie("solensa-newsletter-dismissed") !== "1") setOpen(true);
    };
    const onConsentSaved = () => show();
    window.addEventListener("solensa-newsletter-open", onConsentSaved);

    if (getCookie("solensa-newsletter-prompt") === "1") {
      document.cookie = "solensa-newsletter-prompt=; Path=/; Max-Age=0; SameSite=Lax";
      show();
    }

    return () => window.removeEventListener("solensa-newsletter-open", onConsentSaved);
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
        document.cookie = `solensa-newsletter-dismissed=1; Path=/; Max-Age=31536000; SameSite=Lax${window.location.protocol === "https:" ? "; Secure" : ""}`;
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
  }, [open]);

  function dismiss() {
    document.cookie = `solensa-newsletter-dismissed=1; Path=/; Max-Age=31536000; SameSite=Lax${window.location.protocol === "https:" ? "; Secure" : ""}`;
    setOpen(false);
  }

  async function handleSubscribe(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting) return;
    setStatusMessage("");
    setErrorMessage("");

    const parsed = clientNewsletterSchema.safeParse({ email, consentGiven });
    if (!parsed.success) {
      setErrorMessage(t(parsed.error.issues[0]?.message || "Please enter a valid email and confirm consent."));
      return;
    }

    setSubmitting(true);
    const result = await callPublicFunction<{ ok: boolean; alreadySubscribed?: boolean; message?: string }>(
      "newsletter-subscribe",
      {
        email: parsed.data.email,
        consentGiven: true,
        consentSource: "modal",
        website: websiteRef.current?.value || "",
        turnstileToken,
      },
    );
    setSubmitting(false);
    setTurnstileReset((n) => n + 1);

    if (!result.ok) {
      setErrorMessage(t(result.error || "Could not process your subscription."));
      return;
    }

    setStatusMessage(
      t(
        result.data?.message ||
          (result.data?.alreadySubscribed
            ? "This email address is already subscribed to Solensa Enterprise updates."
            : "Subscription confirmed."),
      ),
    );
    setEmail("");
  }

  if (!open) return null;

  return (
    <div
      ref={dialogRef}
      dir={localeInfo?.dir}
      role="dialog"
      aria-modal="true"
      aria-label={copy.title}
      className="fixed inset-0 z-[75] flex items-end justify-center bg-[var(--solensa-obsidian)]/55 p-4 backdrop-blur-xs sm:items-center"
    >
      <div className="relative w-full max-w-lg rounded-xl border border-[var(--solensa-obsidian)]/10 bg-[var(--solensa-white)] p-7 text-[var(--solensa-obsidian)] shadow-2xl sm:p-10">
        <button
          type="button"
          onClick={dismiss}
          aria-label={copy.close}
          className="absolute right-5 top-5 rounded-lg p-2 transition hover:bg-[var(--solensa-obsidian)]/8 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--solensa-gunmetal)]"
        >
          <X size={20} />
        </button>
        <p className="eyebrow text-[var(--solensa-gunmetal)]">Solensa Enterprise</p>
        <h2 className="mt-5 max-w-sm font-serif text-4xl">{copy.title}</h2>
        <p className="mt-4 leading-7 text-[var(--solensa-obsidian)]/72">{copy.description}</p>
        <form onSubmit={handleSubscribe} className="mt-6 space-y-4">
          <div aria-hidden="true" className="hidden">
            <input ref={websiteRef} type="text" name="website" tabIndex={-1} autoComplete="off" />
          </div>
          <div>
            <label className="block text-xs font-semibold" htmlFor="newsletter-email">
              {copy.email}
            </label>
            <input
              id="newsletter-email"
              required
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={copy.placeholder}
              className="mt-2 w-full rounded-lg border border-[var(--solensa-obsidian)]/25 bg-transparent px-4 py-3 text-sm outline-none transition focus:border-[var(--solensa-gunmetal)]"
            />
          </div>
          <label className="flex cursor-pointer items-start gap-2.5 text-xs leading-5 text-[var(--solensa-obsidian)]/78">
            <input
              type="checkbox"
              checked={consentGiven}
              onChange={(e) => setConsentGiven(e.target.checked)}
              className="mt-0.5"
            />
            <span>{copy.consent}</span>
          </label>
          <TurnstileWidget theme="light" onTokenChange={handleTokenChange} resetSignal={turnstileReset} />
          <button
            type="submit"
            disabled={submitting}
            className="site-form-submit w-full rounded-lg px-5 py-4 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-60"
          >
            {submitting ? copy.submitting : copy.submit}
          </button>
        </form>
        {statusMessage && (
          <p role="status" className="mt-4 text-sm text-[var(--solensa-obsidian)]">
            {statusMessage}
          </p>
        )}
        {errorMessage && (
          <p role="alert" className="mt-4 text-sm text-[var(--solensa-gunmetal)]">
            {errorMessage}
          </p>
        )}
        <button
          type="button"
          onClick={dismiss}
          className="mt-5 w-full py-2 text-sm text-[var(--solensa-obsidian)]/70 underline underline-offset-4"
        >
          {copy.dismiss}
        </button>
      </div>
    </div>
  );
}
