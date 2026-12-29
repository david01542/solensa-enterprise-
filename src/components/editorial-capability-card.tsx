"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Atom,
  BrainCircuit,
  Building2,
  Cloud,
  Code2,
  Compass,
  Globe,
  RotateCcw,
  Smartphone,
  type LucideIcon,
} from "lucide-react";
import {
  CAPABILITY_CARD_THEMES,
  DIVISION_EDITORIAL_COPY,
} from "@/lib/editorial-cards";
import { useSiteTranslation } from "@/components/localized-content";

export const DIVISION_ICONS: Record<string, LucideIcon> = {
  "digital-transformation": Compass,
  "management-systems": Building2,
  "software-development": Code2,
  "website-development": Globe,
  "mobile-application-development": Smartphone,
  "artificial-intelligence": BrainCircuit,
  "research-development": Atom,
  "cloud-infrastructure": Cloud,
};

type EditorialCapabilityCardProps = {
  variant?: "flip" | "editorial";
  index: number;
  total?: number;
  slug?: string;
  categoryLabel: string;
  cardName?: string;
  hookLine?: string;
  title: string;
  description: string;
  technologies?: string[];
  href: string;
  ctaLabel?: string;
};

export function EditorialCapabilityCard({
  variant = "editorial",
  index,
  total,
  slug,
  categoryLabel,
  cardName,
  hookLine,
  title,
  description,
  technologies = [],
  href,
  ctaLabel = "Explore this capability",
}: EditorialCapabilityCardProps) {
  const { t } = useSiteTranslation();
  const [flipped, setFlipped] = useState(false);

  const theme = CAPABILITY_CARD_THEMES[index % CAPABILITY_CARD_THEMES.length];
  const meta = slug ? DIVISION_EDITORIAL_COPY[slug] : undefined;
  const Icon = (slug ? DIVISION_ICONS[slug] : undefined) ?? Code2;
  const numberLabel = String(index + 1).padStart(2, "0");
  const totalLabel = total ? String(total).padStart(2, "0") : null;
  const resolvedHook = hookLine ?? meta?.hook ?? title;
  const resolvedName = cardName ?? meta?.label ?? title;
  const resolvedTechs = (technologies.length > 0 ? technologies : meta?.technologies ?? []).slice(0, 4);

  if (variant === "editorial") {
    const useBackPalette = index % 2 === 0;
    const bg = useBackPalette ? theme.backBg : theme.frontBg;
    const ink = useBackPalette ? theme.backInk : theme.frontInk;
    const muted = useBackPalette ? theme.backMuted : theme.frontMuted;
    const accent = useBackPalette ? theme.backAccent : theme.frontAccent;
    const divider = useBackPalette ? theme.backDivider : theme.frontDivider;

    return (
      <Link
        href={href}
        style={{ backgroundColor: bg, color: ink }}
        className="editorial-card-shadow group flex min-h-[320px] flex-col justify-between rounded-xl border border-[var(--solensa-obsidian)]/8 p-8 hover:-translate-y-1.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--solensa-obsidian)]"
      >
        <div>
          <p className="eyebrow" style={{ color: accent }}>
            {numberLabel} / {t(categoryLabel)}
          </p>
          <h2 className="mt-6 font-serif text-3xl leading-[1.12] tracking-[-0.02em]" style={{ color: ink }}>
            {t(title)}
          </h2>
          <p className="mt-4 text-sm leading-7" style={{ color: muted }}>
            {t(description)}
          </p>
        </div>
        <div className="mt-8">
          <div className="h-px w-full" style={{ backgroundColor: divider }} />
          <div className="mt-5 flex items-center justify-between gap-4 text-xs font-semibold tracking-[0.04em]" style={{ color: ink }}>
            <span>{t(ctaLabel)}</span>
            <ArrowUpRight
              aria-hidden="true"
              size={17}
              className="shrink-0 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1 group-hover:-translate-y-1"
              style={{ color: accent }}
            />
          </div>
        </div>
      </Link>
    );
  }

  return (
    <article
      className="capability-flip-scene h-[420px] sm:h-[416px]"
      data-flipped={flipped ? "true" : "false"}
      onClick={(event) => {
        if ((event.target as HTMLElement).closest("a, button")) return;
        setFlipped((current) => !current);
      }}
    >
      <div className="capability-flip-card">
        {/* FRONT FACE: Index + Logo/Icon + Hook-up Line + Thin Divider + Card Name + Arrow */}
        <div
          style={{ backgroundColor: theme.frontBg, color: theme.frontInk }}
          className="capability-flip-face absolute inset-0 flex flex-col justify-between rounded-xl border border-[var(--solensa-obsidian)]/8 p-7 sm:p-8"
        >
          <div className="flex items-center justify-between gap-4">
            <span
              className="text-[11px] font-semibold tracking-[0.16em]"
              style={{ color: theme.frontMuted }}
            >
              {totalLabel ? `${numberLabel} / ${totalLabel}` : numberLabel}
            </span>
            <span
              aria-hidden="true"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg"
              style={{ color: theme.frontAccent, backgroundColor: "rgba(48, 55, 61, 0.06)" }}
            >
              <Icon size={20} strokeWidth={1.7} />
            </span>
          </div>

          <div className="my-auto py-4">
            <h3
              className="font-serif text-[27px] leading-[1.14] tracking-[-0.02em] sm:text-[31px]"
              style={{ color: theme.frontInk }}
            >
              {t(resolvedHook)}
            </h3>
          </div>

          <div>
            <div className="h-px w-full" style={{ backgroundColor: theme.frontDivider }} />
            <div className="mt-4 flex items-center justify-between gap-4">
              <span
                className="text-[11px] font-bold uppercase tracking-[0.15em]"
                style={{ color: theme.frontMuted }}
              >
                {t(resolvedName)}
              </span>
              <ArrowUpRight aria-hidden="true" size={16} style={{ color: theme.frontAccent }} />
            </div>
          </div>
        </div>

        {/* BACK FACE: Category label + Heading + Description + Technologies used + Explore link */}
        <div
          style={{ backgroundColor: theme.backBg, color: theme.backInk }}
          className="capability-flip-face capability-flip-back absolute inset-0 flex flex-col justify-between rounded-xl border border-[var(--solensa-obsidian)]/12 p-7 sm:p-8"
        >
          <div>
            <div className="flex items-center justify-between gap-3">
              <p className="eyebrow" style={{ color: theme.backAccent }}>
                {numberLabel} / {t(categoryLabel)}
              </p>
              <button
                type="button"
                aria-label={t("Show card front")}
                onClick={(event) => {
                  event.stopPropagation();
                  setFlipped(false);
                }}
                className="inline-flex h-7 w-7 items-center justify-center rounded-md opacity-75 transition hover:opacity-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current lg:hidden"
                style={{ color: theme.backInk }}
              >
                <RotateCcw size={14} aria-hidden="true" />
              </button>
            </div>

            <h3
              className="mt-4 font-serif text-2xl leading-[1.15] tracking-[-0.02em] sm:text-[26px]"
              style={{ color: theme.backInk }}
            >
              {t(title)}
            </h3>
            <p className="mt-2.5 line-clamp-3 text-sm leading-6" style={{ color: theme.backMuted }}>
              {t(description)}
            </p>

            {resolvedTechs.length > 0 && (
              <div className="mt-4">
                <p
                  className="text-[10px] font-bold uppercase tracking-[0.16em]"
                  style={{ color: theme.backAccent }}
                >
                  {t("Technologies we use")}
                </p>
                <ul className="mt-2 flex flex-wrap gap-1.5">
                  {resolvedTechs.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-md px-2.5 py-1 text-[11px] font-medium"
                      style={{ backgroundColor: theme.backPillBg, color: theme.backPillText }}
                    >
                      {t(tech)}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <div className="pt-3">
            <div className="h-px w-full" style={{ backgroundColor: theme.backDivider }} />
            <Link
              href={href}
              className="group/link mt-4 flex items-center justify-between gap-4 rounded-md py-1 text-xs font-semibold tracking-[0.04em] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current"
              style={{ color: theme.backInk }}
            >
              <span>{t(ctaLabel)}</span>
              <ArrowUpRight
                aria-hidden="true"
                size={17}
                className="shrink-0 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/link:translate-x-1 group-hover/link:-translate-y-1"
                style={{ color: theme.backAccent }}
              />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
