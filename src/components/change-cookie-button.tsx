"use client";

import { useSiteTranslation } from "@/components/localized-content";

export function ChangeCookieButton(){
  const { t } = useSiteTranslation();
  return <button onClick={()=>window.dispatchEvent(new Event("solensa-cookie-preferences"))} className="bg-[#17171D] px-6 py-4 text-sm font-semibold text-[#F7F5EF]">{t("Change Cookie Preferences")}</button>;
}
