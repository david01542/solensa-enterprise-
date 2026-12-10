"use client";

import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import { supportedLocales, type LocaleCode } from "@/lib/international";
import { useSiteTranslation } from "@/components/localized-content";

const newsletterCopy: Record<
  LocaleCode,
  {
    title: string;
    description: string;
    email: string;
    placeholder: string;
    submit: string;
    dismiss: string;
    notConnected: string;
    close: string;
  }
> = {
  en: {
    title: "Stay in the loop",
    description: "Get occasional updates on technology, research, and Solensa capabilities.",
    email: "Email address",
    placeholder: "you@example.com",
    submit: "Notify me",
    dismiss: "Not now",
    notConnected: "Newsletter sign-up is not connected yet. Your email was not sent or saved.",
    close: "Close newsletter",
  },
  zh: {
    title: "获取最新动态",
    description: "定期了解技术、研究和 Solensa 能力的最新消息。",
    email: "电子邮箱",
    placeholder: "you@example.com",
    submit: "通知我",
    dismiss: "暂不",
    notConnected: "新闻邮件订阅尚未接入。您的电子邮件不会被发送或保存。",
    close: "关闭新闻邮件窗口",
  },
  es: {
    title: "Mantente al día",
    description: "Recibe novedades ocasionales sobre tecnología, investigación y las capacidades de Solensa.",
    email: "Correo electrónico",
    placeholder: "tu@ejemplo.com",
    submit: "Avisadme",
    dismiss: "Ahora no",
    notConnected: "La suscripción al boletín aún no está conectada. Tu correo no se ha enviado ni guardado.",
    close: "Cerrar el boletín",
  },
  fr: {
    title: "Restez informé",
    description: "Recevez ponctuellement des actualités sur la technologie, la recherche et les compétences de Solensa.",
    email: "Adresse e-mail",
    placeholder: "vous@exemple.com",
    submit: "Me tenir informé",
    dismiss: "Pas maintenant",
    notConnected:
      "L’inscription à la newsletter n’est pas encore disponible. Votre adresse e-mail n’a pas été envoyée ni enregistrée.",
    close: "Fermer la newsletter",
  },
  ar: {
    title: "ابقَ على اطلاع",
    description: "احصل على تحديثات دورية حول التقنية والأبحاث وقدرات Solensa.",
    email: "البريد الإلكتروني",
    placeholder: "you@example.com",
    submit: "أخبرني",
    dismiss: "ليس الآن",
    notConnected: "الاشتراك في النشرة البريدية غير متاح بعد. لم يتم إرسال بريدك الإلكتروني أو حفظه.",
    close: "إغلاق النشرة البريدية",
  },
  de: {
    title: "Auf dem Laufenden bleiben",
    description: "Erhalten Sie gelegentliche Neuigkeiten zu Technologie, Forschung und den Kompetenzen von Solensa.",
    email: "E-Mail-Adresse",
    placeholder: "sie@beispiel.de",
    submit: "Informieren Sie mich",
    dismiss: "Jetzt nicht",
    notConnected:
      "Die Newsletter-Anmeldung ist noch nicht verfügbar. Ihre E-Mail-Adresse wurde weder gesendet noch gespeichert.",
    close: "Newsletter schließen",
  },
  ru: {
    title: "Будьте в курсе",
    description: "Получайте новости о технологиях, исследованиях и возможностях Solensa.",
    email: "Электронная почта",
    placeholder: "you@example.com",
    submit: "Уведомить меня",
    dismiss: "Не сейчас",
    notConnected: "Подписка на рассылку пока не подключена. Ваш адрес не был отправлен или сохранён.",
    close: "Закрыть окно рассылки",
  },
};

function getCookie(name: string) {
  const entry = document.cookie.split("; ").find((cookie) => cookie.startsWith(`${name}=`));
  return entry?.slice(name.length + 1) ?? null;
}

export function NewsletterPopup() {
  const { locale } = useSiteTranslation();
  const localeInfo = supportedLocales.find((item) => item.code === locale);
  const copy = newsletterCopy[locale];
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");
  const dialogRef = useRef<HTMLElement | null>(null);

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

  if (!open) return null;

  return (
    <aside
      ref={dialogRef}
      dir={localeInfo?.dir}
      role="dialog"
      aria-modal="true"
      aria-label={copy.title}
      className="fixed inset-0 z-[75] flex items-end justify-center bg-[#10232D]/55 p-4 backdrop-blur-xs sm:items-center"
    >
      <div className="relative w-full max-w-lg rounded-xl border border-[#162E3A]/10 bg-[#FBF7F3] p-7 text-[#162E3A] shadow-2xl sm:p-10">
        <button
          type="button"
          onClick={dismiss}
          aria-label={copy.close}
          className="absolute right-5 top-5 rounded-lg p-2 transition hover:bg-[#162E3A]/8 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B94B2B]"
        >
          <X size={20} />
        </button>
        <p className="eyebrow text-[#B94B2B]">Solensa Enterprise</p>
        <h2 className="mt-5 max-w-sm font-serif text-4xl">{copy.title}</h2>
        <p className="mt-4 leading-7 text-[#162E3A]/72">{copy.description}</p>
        <label className="mt-7 block text-xs font-semibold" htmlFor="newsletter-email">
          {copy.email}
        </label>
        <input
          id="newsletter-email"
          type="email"
          autoComplete="email"
          placeholder={copy.placeholder}
          className="mt-2 w-full rounded-lg border border-[#162E3A]/25 bg-transparent px-4 py-3 text-sm outline-none transition focus:border-[#B94B2B]"
        />
        <button
          type="button"
          onClick={() => setMessage(copy.notConnected)}
          className="mt-4 w-full rounded-lg bg-[#162E3A] px-5 py-4 text-sm font-semibold text-[#FBF7F3] transition hover:bg-[#B94B2B]"
        >
          {copy.submit}
        </button>
        {message && (
          <p role="status" className="mt-4 text-sm text-[#B94B2B]">
            {message}
          </p>
        )}
        <button
          type="button"
          onClick={dismiss}
          className="mt-5 w-full py-2 text-sm text-[#162E3A]/70 underline underline-offset-4"
        >
          {copy.dismiss}
        </button>
      </div>
    </aside>
  );
}
