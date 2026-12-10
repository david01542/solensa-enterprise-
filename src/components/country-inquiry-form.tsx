"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  getMarket,
  getMarketServices,
  markets,
  type Market,
  type ServiceCategory,
} from "@/lib/international";
import { useMarket } from "@/components/market-provider";
import { useSiteTranslation } from "@/components/localized-content";

type Props = {
  market: Market;
  categories: ServiceCategory[];
};

export function CountryInquiryForm({ market, categories }: Props) {
  const { t } = useSiteTranslation();
  const router = useRouter();
  const { selectMarket } = useMarket();
  const [countrySlug, setCountrySlug] = useState(market.slug);
  const [categoryId, setCategoryId] = useState(categories[0]?.id ?? "");
  const [serviceId, setServiceId] = useState(categories[0]?.services[0]?.id ?? "");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const selectedMarket = getMarket(countrySlug) ?? market;
  const availableCategories = useMemo(
    () => (countrySlug === market.slug ? categories : getMarketServices(selectedMarket)),
    [categories, countrySlug, market.slug, selectedMarket],
  );
  const selectedCategory = availableCategories.find((category) => category.id === categoryId);
  const availableServices = selectedCategory?.services ?? [];

  function changeCountry(slug: string) {
    const nextMarket = getMarket(slug);
    if (!nextMarket) return;
    const nextCategories = getMarketServices(nextMarket);
    setCountrySlug(nextMarket.slug);
    setCategoryId(nextCategories[0]?.id ?? "");
    setServiceId(nextCategories[0]?.services[0]?.id ?? "");
    selectMarket(nextMarket.slug);
    router.push(`/locations/${nextMarket.slug}`);
  }

  function changeCategory(id: string) {
    const category = availableCategories.find((item) => item.id === id);
    setCategoryId(id);
    setServiceId(category?.services[0]?.id ?? "");
  }

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");
    setErrorMessage("");
    const formData = new FormData(event.currentTarget);
    void formData;
    setStatus("error");
    setErrorMessage("Online inquiry submission is not available on this static site.");
  }

  const fieldClass =
    "mt-2 w-full rounded-lg border border-[#FBF7F3]/20 bg-[#10232D] px-4 py-3 text-sm text-[#FBF7F3] outline-none transition focus:border-[#EC8866]";
  const labelClass = "block text-xs font-semibold uppercase tracking-[.12em] text-[#F4A588]";

  return (
    <form onSubmit={submit} className="grid gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className={labelClass}>
          {t("Full name")}
          <input required name="name" autoComplete="name" className={fieldClass} />
        </label>
        <label className={labelClass}>
          {t("Business email")}
          <input required type="email" name="email" autoComplete="email" className={fieldClass} />
        </label>
      </div>
      <label className={labelClass}>
        {t("Company name")}
        <input name="company" autoComplete="organization" className={fieldClass} />
      </label>
      <label className={labelClass}>
        {t("Country or region")}
        <select
          name="country"
          value={countrySlug}
          onChange={(event) => changeCountry(event.target.value)}
          className={fieldClass}
        >
          {markets.map((item) => (
            <option key={item.slug} value={item.slug}>
              {t(item.name)}
            </option>
          ))}
        </select>
      </label>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className={labelClass}>
          {t("Service category")}
          <select
            required
            name="category"
            value={categoryId}
            onChange={(event) => changeCategory(event.target.value)}
            className={fieldClass}
          >
            {availableCategories.map((category) => (
              <option key={category.id} value={category.id}>
                {t(category.title)}
              </option>
            ))}
          </select>
        </label>
        <label className={labelClass}>
          {t("Specific service")}
          <select
            required
            name="service"
            value={serviceId}
            onChange={(event) => setServiceId(event.target.value)}
            className={fieldClass}
          >
            {availableServices.map((service) => (
              <option key={service.id} value={service.id}>
                {t(service.title)}
              </option>
            ))}
          </select>
        </label>
      </div>
      <label className={labelClass}>
        {t("Project description")}
        <textarea required name="projectDescription" rows={4} className={fieldClass} />
      </label>
      <label className={labelClass}>
        {t("Additional requirements")}
        <textarea name="requirements" rows={3} className={fieldClass} />
      </label>
      <button
        type="submit"
        disabled={status === "submitting"}
        className="mt-2 w-fit rounded-xl bg-[#EC8866] px-7 py-4 text-sm font-semibold text-[#10232D] transition hover:bg-[#FBF7F3] disabled:opacity-60"
      >
        {status === "submitting" ? t("Submitting…") : t("Submit inquiry")}
      </button>
      {status === "success" && (
        <p role="status" className="text-sm text-[#F9C6AB]">
          {t("Thank you. Your inquiry has been received.")}
        </p>
      )}
      {status === "error" && (
        <p role="alert" className="text-sm text-[#F9C6AB]">
          {t(errorMessage)}
        </p>
      )}
    </form>
  );
}
