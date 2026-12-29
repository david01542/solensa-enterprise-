import Link from "next/link";
import {
  BrainCircuit,
  Cloud,
  Code2,
  Cpu,
  Database,
  Layers3,
  Network,
  Search,
  ShieldCheck,
  Workflow,
  type LucideIcon,
} from "lucide-react";

const iconForTechnology = (technology: string): LucideIcon => {
  const value = technology.toLowerCase();
  if (/cloud|infrastructure/.test(value)) return Cloud;
  if (/data|database|analytics/.test(value)) return Database;
  if (/ai|intelligence|machine learning/.test(value)) return BrainCircuit;
  if (/automation|workflow/.test(value)) return Workflow;
  if (/security|secure/.test(value)) return ShieldCheck;
  if (/search|seo/.test(value)) return Search;
  if (/software|application|development|architecture/.test(value)) return Code2;
  if (/integration|network|systems/.test(value)) return Network;
  if (/platform|enterprise/.test(value)) return Layers3;
  return Cpu;
};

export function TechnologyStrip({ technologies }: { technologies: string[] }) {
  return (
    <div className="service-technology-strip" aria-label="Related technology areas">
      {technologies.map((technology, index) => {
        const Icon = iconForTechnology(technology);
        return (
          <Link
            key={`${technology}-${index}`}
            href="/technology"
            className="service-technology-card"
            style={{ "--technology-index": index } as React.CSSProperties}
          >
            <span className="service-technology-icon" aria-hidden="true"><Icon size={19} strokeWidth={1.6} /></span>
            <span className="service-technology-name">{technology}</span>
            <span className="service-technology-index" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
          </Link>
        );
      })}
    </div>
  );
}
