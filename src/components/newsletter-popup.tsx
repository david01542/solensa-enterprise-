"use client";

import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { supportedLocales, type LocaleCode } from "@/lib/international";
import { useSiteTranslation } from "@/components/localized-content";

const newsletterCopy: Record<LocaleCode, {
  title: string;
  description: string;
  email: string;
  placeholder: string;
  submit: string;
  dismiss: string;
  notConnected: string;
  close: string;
}> = {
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
    notConnected: "L’inscription à la newsletter n’est pas encore disponible. Votre adresse e-mail n’a pas été envoyée ni enregistrée.",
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
    notConnected: "Die Newsletter-Anmeldung ist noch nicht verfügbar. Ihre E-Mail-Adresse wurde weder gesendet noch gespeichert.",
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

  function dismiss() {
    document.cookie = `solensa-newsletter-dismissed=1; Path=/; Max-Age=31536000; SameSite=Lax${window.location.protocol === "https:" ? "; Secure" : ""}`;
    setOpen(false);
  }

  if (!open) return null;

  return (
    <aside
      dir={localeInfo?.dir}
      role="dialog"
      aria-modal="true"
      aria-label={copy.title}
      className="fixed inset-0 z-[75] flex items-end justify-center bg-black/55 p-4 sm:items-center"
    >
      <div className="relative w-full max-w-lg bg-[#F7F5EF] p-7 text-[#17171D] shadow-2xl sm:p-10">
        <button type="button" onClick={dismiss} aria-label={copy.close} className="absolute right-5 top-5 p-2">
          <X size={20} />
        </button>
        <p className="eyebrow text-[#6D42B8]">Solensa Enterprise</p>
        <h2 className="mt-5 max-w-sm font-serif text-4xl">{copy.title}</h2>
        <p className="mt-4 leading-7 text-[#252722]/70">{copy.description}</p>
        <label className="mt-7 block text-xs font-semibold" htmlFor="newsletter-email">{copy.email}</label>
        <input
          id="newsletter-email"
          type="email"
          autoComplete="email"
          placeholder={copy.placeholder}
          className="mt-2 w-full border border-[#17171D]/25 bg-transparent px-4 py-3 text-sm outline-none focus:border-[#6D42B8]"
        />
        <button type="button" onClick={() => setMessage(copy.notConnected)} className="mt-4 w-full bg-[#17171D] px-5 py-4 text-sm font-semibold text-[#F7F5EF]">
          {copy.submit}
        </button>
        {message && <p role="status" className="mt-4 text-sm text-[#5424BB]">{message}</p>}
        <button type="button" onClick={dismiss} className="mt-5 w-full py-2 text-sm text-[#252722]/65 underline underline-offset-4">
          {copy.dismiss}
        </button>
      </div>
    </aside>
  );
}
