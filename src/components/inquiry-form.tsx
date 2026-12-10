"use client";

import { useState } from "react";
import { useSiteTranslation } from "@/components/localized-content";

export function InquiryForm({ careers = false }: { careers?: boolean }) {
  const { t } = useSiteTranslation();
  const [status, setStatus] = useState<"idle" | "error">("idle");

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("error");
  }

  const labelClass = "text-xs font-semibold uppercase tracking-[.12em] text-[#B94B2B]";
  const inputClass =
    "mt-3 w-full border-b border-[#162E3A]/25 bg-transparent py-3 text-sm font-normal normal-case text-[#162E3A] outline-none transition focus:border-[#B94B2B]";

  return (
    <form onSubmit={submit} className="grid gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className={labelClass}>
          {t("Name")}
          <input required name="name" className={inputClass} placeholder={t("Your full name")} />
        </label>
        <label className={labelClass}>
          {t("Email")}
          <input
            required
            type="email"
            name="email"
            className={inputClass}
            placeholder={t("you@company.com")}
          />
        </label>
      </div>
      {careers ? (
        <>
          <label className={labelClass}>
            {t("Position of interest")}
            <input
              required
              name="position"
              className={inputClass}
              placeholder={t("Role or discipline")}
            />
          </label>
          <label className={labelClass}>
            {t("Experience")}
            <textarea
              required
              name="experience"
              rows={4}
              className={`${inputClass} resize-none`}
              placeholder={t("Briefly summarize your experience")}
            />
          </label>
          <label className={labelClass}>
            {t("LinkedIn URL")}
            <input
              type="url"
              name="linkedin"
              className={inputClass}
              placeholder="https://linkedin.com/in/..."
            />
          </label>
          <label className={labelClass}>
            {t("CV")}
            <input
              required
              type="file"
              name="cv"
              accept=".pdf,.doc,.docx"
              className="mt-3 block w-full text-sm font-normal normal-case text-[#162E3A]"
            />
          </label>
        </>
      ) : (
        <>
          <div className="grid gap-5 sm:grid-cols-2">
            <label className={labelClass}>
              {t("Company name")}
              <input
                name="company"
                autoComplete="organization"
                className={inputClass}
                placeholder={t("Company name")}
              />
            </label>
            <label className={labelClass}>
              {t("Phone number")}
              <input
                type="tel"
                name="phone"
                autoComplete="tel"
                className={inputClass}
                placeholder={t("Phone number")}
              />
            </label>
          </div>
          <label className={labelClass}>
            {t("Inquiry type")}
            <select required name="type" className={inputClass}>
              <option value="">{t("Select an inquiry type")}</option>
              <option>{t("General inquiry")}</option>
              <option>{t("Enterprise partnership")}</option>
              <option>{t("Technology development")}</option>
              <option>{t("Research collaboration")}</option>
              <option>{t("Business proposal")}</option>
              <option>{t("Careers inquiry")}</option>
            </select>
          </label>
          <label className={labelClass}>
            {t("Message")}
            <textarea
              required
              name="message"
              rows={5}
              className={`${inputClass} resize-none`}
              placeholder={t("Tell us about your inquiry")}
            />
          </label>
        </>
      )}
      <button
        type="submit"
        className="mt-4 w-fit rounded-xl bg-[#162E3A] px-7 py-4 text-sm font-semibold text-[#FBF7F3] transition duration-400 hover:bg-[#B94B2B] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#162E3A]"
      >
        {t("Submit inquiry")}
      </button>
      {status === "error" && (
        <p role="alert" className="border-l-2 border-[#B94B2B] pl-4 text-sm text-[#B94B2B]">
          {t("Online inquiry submission is not available on this static site.")}
        </p>
      )}
    </form>
  );
}
