"use client";

import { cloneElement, createContext, isValidElement, useCallback, useContext, useEffect, useMemo, useSyncExternalStore, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { getLocaleFromPath, translateText, type TranslationCatalog } from "@/lib/localization";
import { siteTranslations } from "@/lib/translations";

const translatedAttributes = new Set(["alt", "aria-label", "placeholder", "title"]);
const translatedComponentProps = new Set(["backLabel", "description", "eyebrow", "imageAlt", "title"]);
const translatedDataProps = new Set([
  "article",
  "articles",
  "categories",
  "category",
  "content",
  "division",
  "industries",
  "item",
  "leaders",
  "market",
  "markets",
  "related",
  "services",
  "technologies",
  "technology",
]);
const protectedDataKeys = new Set([
  "href",
  "id",
  "image",
  "initials",
  "isoCode",
  "name",
  "number",
  "slug",
  "src",
  "url",
  "divisionSlug",
]);
type LocalizedValue = { source: string; output: string };
const localizedTextValues = new WeakMap<Node, LocalizedValue>();
const localizedAttributeValues = new WeakMap<Element, Map<string, LocalizedValue>>();
const subscribeToLocaleChanges = () => () => {};
const getServerLocale = () => "en" as const;

function localizeDomElement(element: Element, locale: ReturnType<typeof getLocaleFromPath>, translations: TranslationCatalog) {
  if (element.closest('[translate="no"]')) return;
  let localizedAttributes = localizedAttributeValues.get(element);
  if (!localizedAttributes) {
    localizedAttributes = new Map();
    localizedAttributeValues.set(element, localizedAttributes);
  }
  for (const attribute of translatedAttributes) {
    const value = element.getAttribute(attribute);
    if (!value) continue;
    const previous = localizedAttributes.get(attribute);
    const source = previous?.output === value ? previous.source : value;
    const translated = translateText(locale, source, translations);
    localizedAttributes.set(attribute, { source, output: translated });
    if (translated !== value) element.setAttribute(attribute, translated);
  }
}

function localizeDomNode(node: Node, locale: ReturnType<typeof getLocaleFromPath>, translations: TranslationCatalog) {
  const element = node.nodeType === Node.ELEMENT_NODE
    ? node as Element
    : node.parentElement;
  if (element?.closest('[translate="no"]')) return;

  if (node.nodeType === Node.TEXT_NODE) {
    const text = node.nodeValue ?? "";
    const previous = localizedTextValues.get(node);
    const source = previous?.output === text ? previous.source : text;
    const leadingLength = source.length - source.trimStart().length;
    const trailingLength = source.length - source.trimEnd().length;
    const content = source.slice(leadingLength, source.length - trailingLength);
    if (!content) return;
    const translated = translateText(locale, content, translations);
    const output = `${source.slice(0, leadingLength)}${translated}${source.slice(source.length - trailingLength)}`;
    localizedTextValues.set(node, { source, output });
    if (output !== text) node.nodeValue = output;
    return;
  }

  if (node.nodeType !== Node.ELEMENT_NODE && node.nodeType !== Node.DOCUMENT_FRAGMENT_NODE) return;
  if (node.nodeType === Node.ELEMENT_NODE) {
    const element = node as Element;
    if (["SCRIPT", "STYLE", "NOSCRIPT"].includes(element.tagName)) return;
    localizeDomElement(element, locale, translations);
  }
  for (const child of Array.from(node.childNodes)) localizeDomNode(child, locale, translations);
}

function localizeData(value: unknown, locale: ReturnType<typeof getLocaleFromPath>, translations: TranslationCatalog): unknown {
  if (typeof value === "string") return translateText(locale, value, translations);
  if (Array.isArray(value)) return value.map((item) => localizeData(item, locale, translations));
  if (value && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value).map(([key, item]) => [
        key,
        protectedDataKeys.has(key) ? item : localizeData(item, locale, translations),
      ]),
    );
  }
  return value;
}

function localizeNode(node: ReactNode, locale: ReturnType<typeof getLocaleFromPath>, translations: TranslationCatalog): ReactNode {
  if (typeof node === "string") return translateText(locale, node, translations);
  if (Array.isArray(node)) {
    return node.map((child, index) => {
      const localizedChild = localizeNode(child, locale, translations);
      if (!isValidElement(localizedChild) || localizedChild.key !== null) return localizedChild;
      return cloneElement(localizedChild, { key: `localized-child-${index}` });
    });
  }
  if (!isValidElement(node)) return node;

  const props = node.props as Record<string, unknown>;
  if (typeof node.type === "string" && ["script", "style"].includes(node.type)) return node;
  if (props.translate === "no") return node;

  const localizedProps: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(props)) {
    if (key === "children") {
      localizedProps.children = localizeNode(value as ReactNode, locale, translations);
    } else if (translatedAttributes.has(key) && typeof value === "string") {
      localizedProps[key] = translateText(locale, value, translations);
    } else if (typeof node.type !== "string" && translatedComponentProps.has(key) && typeof value === "string") {
      localizedProps[key] = translateText(locale, value, translations);
    } else if (translatedDataProps.has(key)) {
      localizedProps[key] = localizeData(value, locale, translations);
    } else {
      localizedProps[key] = value;
    }
  }
  return cloneElement(node, localizedProps);
}

type TranslationContextValue = {
  locale: ReturnType<typeof getLocaleFromPath>;
  t: (text: string) => string;
  translateData: <T>(value: T) => T;
};

const TranslationContext = createContext<TranslationContextValue | null>(null);

export function LocalizedContent({
  children,
}: {
  children: ReactNode;
}) {
  const pathname = usePathname() ?? "/";
  const locale = useSyncExternalStore(
    subscribeToLocaleChanges,
    () => getLocaleFromPath(pathname),
    getServerLocale,
  );
  const translations = siteTranslations;
  const t = useCallback((text: string) => translateText(locale, text, translations), [locale, translations]);
  const translateData = useCallback(
    <T,>(value: T) => localizeData(value, locale, translations) as T,
    [locale, translations],
  );
  const contextValue = useMemo(
    () => ({ locale, t, translateData }),
    [locale, t, translateData],
  );

  useEffect(() => {
    localizeDomNode(document.body, locale, translations);
    if (locale === "en") return;
    const observer = new MutationObserver((records) => {
      for (const record of records) {
        if (record.type === "characterData") {
          localizeDomNode(record.target, locale, translations);
        } else if (record.type === "attributes") {
          localizeDomElement(record.target as Element, locale, translations);
        } else {
          for (const node of Array.from(record.addedNodes)) localizeDomNode(node, locale, translations);
        }
      }
    });
    observer.observe(document.body, {
      attributes: true,
      attributeFilter: [...translatedAttributes],
      characterData: true,
      childList: true,
      subtree: true,
    });
    return () => observer.disconnect();
  }, [locale, translations]);

  return (
    <TranslationContext.Provider value={contextValue}>
      {localizeNode(children, locale, translations)}
    </TranslationContext.Provider>
  );
}

export function useSiteTranslation() {
  const contextValue = useContext(TranslationContext);
  if (!contextValue) throw new Error("useSiteTranslation must be used within LocalizedContent");
  return contextValue;
}
