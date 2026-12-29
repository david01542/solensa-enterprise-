import Image from "next/image";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";

type ClassName = { className?: string };

export function Container({ children, className = "" }: ClassName & { children: ReactNode }) {
  return <div className={`site-container ${className}`}>{children}</div>;
}

export function Section({ children, className = "", id }: ClassName & { children: ReactNode; id?: string }) {
  return <section id={id} className={`site-section ${className}`}>{children}</section>;
}

export function Eyebrow({ children, className = "" }: ClassName & { children: ReactNode }) {
  return <p className={`site-eyebrow ${className}`}>{children}</p>;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  className = "",
}: ClassName & { eyebrow?: ReactNode; title: ReactNode; description?: ReactNode }) {
  return (
    <div className={`home-section-heading ${className}`}>
      <div>
        {eyebrow ? <Eyebrow className="text-[var(--color-steel)]">{eyebrow}</Eyebrow> : null}
        <h2>{title}</h2>
      </div>
      {description ? <p>{description}</p> : null}
    </div>
  );
}

export function PrimaryButton({ href, children, className = "" }: ClassName & { href: string; children: ReactNode }) {
  return <Link href={href} className={`site-button-primary ${className}`}>{children}</Link>;
}

export function SecondaryButton({ href, children, className = "" }: ClassName & { href: string; children: ReactNode }) {
  return <Link href={href} className={`site-button-secondary ${className}`}>{children}</Link>;
}

export function IconButton({
  label,
  children,
  onClick,
  className = "",
}: ClassName & { label: string; children: ReactNode; onClick: () => void }) {
  return (
    <button type="button" aria-label={label} onClick={onClick} className={`site-icon-button ${className}`}>
      {children}
    </button>
  );
}

export function ImageFeature({
  src,
  alt,
  className = "",
  sizes = "(max-width: 760px) 100vw, 50vw",
}: ClassName & { src: string; alt: string; sizes?: string }) {
  return (
    <div className={`site-image-feature ${className}`}>
      <Image src={src} alt={alt} fill sizes={sizes} className="image-cover" />
    </div>
  );
}

export function BasicCard({
  children,
  className = "",
  style,
}: ClassName & { children: ReactNode; style?: CSSProperties }) {
  return <article className={`site-basic-card ${className}`} style={style}>{children}</article>;
}

export function ArrowLink({ href, children, className = "" }: ClassName & { href: string; children: ReactNode }) {
  return <Link href={href} className={`site-arrow-link ${className}`}>{children}<ArrowUpRight aria-hidden="true" size={16} /></Link>;
}
