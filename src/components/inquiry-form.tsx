"use client";

import { useCallback, useRef, useState } from "react";
import { TurnstileWidget } from "@/components/turnstile-widget";
import { useSiteTranslation } from "@/components/localized-content";
import { callPublicFunction, callPublicMultipartFunction } from "@/lib/api-client";
import {
  clientApplicationSchema,
  clientInquirySchema,
  validateClientCvFile,
} from "@/lib/validation";

type SubmitResponse = {
  ok: boolean;
  referenceCode?: string;
  emailStatus?: "sent" | "failed" | "skipped";
  visitorConfirmationSent?: boolean;
};

export function InquiryForm({ careers = false }: { careers?: boolean }) {
  const { t } = useSiteTranslation();
  const formRef = useRef<HTMLFormElement | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successInfo, setSuccessInfo] = useState<{
    referenceCode: string;
    emailStatus?: string;
  } | null>(null);
  const [turnstileToken, setTurnstileToken] = useState("");
  const [turnstileReset, setTurnstileReset] = useState(0);

  const handleTokenChange = useCallback((token: string) => {
    setTurnstileToken(token);
  }, []);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting) return;

    setErrorMessage("");
    setSuccessInfo(null);

    const formEl = event.currentTarget;
    const raw = new FormData(formEl);
    const honeypot = String(raw.get("website") ?? "");

    if (careers) {
      const payload = {
        name: String(raw.get("name") ?? ""),
        email: String(raw.get("email") ?? ""),
        position: String(raw.get("position") ?? ""),
        experience: String(raw.get("experience") ?? ""),
        linkedin: String(raw.get("linkedin") ?? ""),
      };

      const parsed = clientApplicationSchema.safeParse(payload);
      if (!parsed.success) {
        const firstIssue = parsed.error.issues[0]?.message || "Please review your application.";
        setErrorMessage(t(firstIssue));
        return;
      }

      const cvEntry = raw.get("cv");
      const cvFile = cvEntry instanceof File && cvEntry.size > 0 ? cvEntry : null;
      const cvError = validateClientCvFile(cvFile);
      if (cvError || !cvFile) {
        setErrorMessage(t(cvError || "Please attach your CV (PDF, DOC, or DOCX)."));
        return;
      }

      setSubmitting(true);
      const multipart = new FormData();
      multipart.set("name", parsed.data.name);
      multipart.set("email", parsed.data.email);
      multipart.set("position", parsed.data.position);
      multipart.set("experience", parsed.data.experience);
      if (parsed.data.linkedin) multipart.set("linkedin", parsed.data.linkedin);
      multipart.set("cv", cvFile);
      multipart.set("website", honeypot);
      if (turnstileToken) multipart.set("turnstileToken", turnstileToken);

      const result = await callPublicMultipartFunction<SubmitResponse>(
        "submit-application",
        multipart,
      );
      setSubmitting(false);
      setTurnstileReset((n) => n + 1);

      if (!result.ok || !result.data?.referenceCode) {
        setErrorMessage(t(result.error || "Could not submit your application."));
        return;
      }

      setSuccessInfo({
        referenceCode: result.data.referenceCode,
        emailStatus: result.data.emailStatus,
      });
      formRef.current?.reset();
      return;
    }

    const payload = {
      name: String(raw.get("name") ?? ""),
      email: String(raw.get("email") ?? ""),
      company: String(raw.get("company") ?? ""),
      phone: String(raw.get("phone") ?? ""),
      type: String(raw.get("type") ?? ""),
      message: String(raw.get("message") ?? ""),
    };

    const parsed = clientInquirySchema.safeParse(payload);
    if (!parsed.success) {
      const firstIssue = parsed.error.issues[0]?.message || "Please review your inquiry fields.";
      setErrorMessage(t(firstIssue));
      return;
    }

    setSubmitting(true);
    const result = await callPublicFunction<SubmitResponse>("submit-inquiry", {
      inquiryKind: "general",
      ...parsed.data,
      website: honeypot,
      turnstileToken,
    });
    setSubmitting(false);
    setTurnstileReset((n) => n + 1);

    if (!result.ok || !result.data?.referenceCode) {
      setErrorMessage(t(result.error || "Could not submit your inquiry."));
      return;
    }

    setSuccessInfo({
      referenceCode: result.data.referenceCode,
      emailStatus: result.data.emailStatus,
    });
    formRef.current?.reset();
  }

  const labelClass = "text-xs font-semibold uppercase tracking-[.12em] text-[#B94B2B]";
  const inputClass =
    "mt-3 w-full border-b border-[#162E3A]/25 bg-transparent py-3 text-sm font-normal normal-case text-[#162E3A] outline-none transition focus:border-[#B94B2B]";

  return (
    <form ref={formRef} onSubmit={submit} className="grid gap-5">
      <div aria-hidden="true" className="hidden">
        <label>
          Website
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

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
            <span className="mt-1.5 block text-[11px] font-normal normal-case text-[#162E3A]/65">
              {t("Accepted formats: PDF, DOC, DOCX up to 5 MB.")}
            </span>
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

      <TurnstileWidget theme="light" onTokenChange={handleTokenChange} resetSignal={turnstileReset} />

      <button
        type="submit"
        disabled={submitting}
        className="mt-2 w-fit rounded-xl bg-[#162E3A] px-7 py-4 text-sm font-semibold text-[#FBF7F3] transition duration-400 hover:bg-[#B94B2B] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#162E3A] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {submitting ? t("Submitting…") : t("Submit inquiry")}
      </button>

      {successInfo && (
        <p role="status" className="border-l-2 border-[#162E3A] pl-4 text-sm text-[#162E3A]">
          {careers
            ? `${t("Your application has been saved under reference")} ${successInfo.referenceCode}.`
            : `${t("Your inquiry has been saved under reference")} ${successInfo.referenceCode}.`}
          {successInfo.emailStatus === "failed" &&
            ` ${t("Automated email notification could not be sent, but your submission is safely recorded.")}`}
        </p>
      )}
      {errorMessage && (
        <p role="alert" className="border-l-2 border-[#B94B2B] pl-4 text-sm text-[#B94B2B]">
          {errorMessage}
        </p>
      )}
    </form>
  );
}
