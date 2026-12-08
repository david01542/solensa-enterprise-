"use client";

import { useState } from "react";
import { useSiteTranslation } from "@/components/localized-content";

export function InquiryForm({ careers = false }: { careers?: boolean }) {
  const { t } = useSiteTranslation();
  const [sent, setSent] = useState(false);
  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSent(true);
  }
  return (
    <form onSubmit={submit} className="grid gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="text-xs font-semibold uppercase tracking-[.12em] text-[#5424BB]">{t("Name")}<input required name="name" className="mt-3 w-full border-b border-[#17171D]/25 bg-transparent py-3 text-sm font-normal normal-case outline-none focus:border-[#17171D]" placeholder={t("Your full name")}/></label>
        <label className="text-xs font-semibold uppercase tracking-[.12em] text-[#5424BB]">{t("Email")}<input required type="email" name="email" className="mt-3 w-full border-b border-[#17171D]/25 bg-transparent py-3 text-sm font-normal normal-case outline-none focus:border-[#17171D]" placeholder={t("you@company.com")}/></label>
      </div>
      {careers ? (
        <>
          <label className="text-xs font-semibold uppercase tracking-[.12em] text-[#5424BB]">{t("Position of interest")}<input required name="position" className="mt-3 w-full border-b border-[#17171D]/25 bg-transparent py-3 text-sm font-normal normal-case outline-none" placeholder={t("Role or discipline")}/></label>
          <label className="text-xs font-semibold uppercase tracking-[.12em] text-[#5424BB]">{t("Experience")}<textarea required name="experience" rows={4} className="mt-3 w-full resize-none border-b border-[#17171D]/25 bg-transparent py-3 text-sm font-normal normal-case outline-none" placeholder={t("Briefly summarize your experience")}/></label>
          <label className="text-xs font-semibold uppercase tracking-[.12em] text-[#5424BB]">{t("LinkedIn URL")}<input type="url" name="linkedin" className="mt-3 w-full border-b border-[#17171D]/25 bg-transparent py-3 text-sm font-normal normal-case outline-none" placeholder="https://linkedin.com/in/..."/></label>
          <label className="text-xs font-semibold uppercase tracking-[.12em] text-[#5424BB]">{t("CV")}<input required type="file" name="cv" accept=".pdf,.doc,.docx" className="mt-3 block w-full text-sm font-normal normal-case"/></label>
        </>
      ) : (
        <>
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="text-xs font-semibold uppercase tracking-[.12em] text-[#5424BB]">{t("Company name")}<input name="company" autoComplete="organization" className="mt-3 w-full border-b border-[#17171D]/25 bg-transparent py-3 text-sm font-normal normal-case outline-none focus:border-[#17171D]" placeholder={t("Company name")}/></label>
            <label className="text-xs font-semibold uppercase tracking-[.12em] text-[#5424BB]">{t("Phone number")}<input type="tel" name="phone" autoComplete="tel" className="mt-3 w-full border-b border-[#17171D]/25 bg-transparent py-3 text-sm font-normal normal-case outline-none focus:border-[#17171D]" placeholder={t("Phone number")}/></label>
          </div>
          <label className="text-xs font-semibold uppercase tracking-[.12em] text-[#5424BB]">{t("Inquiry type")}<select required name="type" className="mt-3 w-full border-b border-[#17171D]/25 bg-transparent py-3 text-sm font-normal normal-case outline-none"><option value="">{t("Select an inquiry type")}</option><option>{t("General inquiry")}</option><option>{t("Enterprise partnership")}</option><option>{t("Technology development")}</option><option>{t("Research collaboration")}</option><option>{t("Business proposal")}</option><option>{t("Careers inquiry")}</option></select></label>
          <label className="text-xs font-semibold uppercase tracking-[.12em] text-[#5424BB]">{t("Message")}<textarea required name="message" rows={5} className="mt-3 w-full resize-none border-b border-[#17171D]/25 bg-transparent py-3 text-sm font-normal normal-case outline-none" placeholder={t("Tell us about your inquiry")}/></label>
        </>
      )}
      <button type="submit" className="mt-4 w-fit bg-[#17171D] px-7 py-4 text-sm font-semibold text-[#F5F2E9]">{t("Submit inquiry")}</button>
      {sent && <p role="status" className="border-l-2 border-[#6D42B8] pl-4 text-sm text-[#5424BB]">{t("Thank you. Your inquiry has been prepared for submission.")}</p>}
    </form>
  );
}
