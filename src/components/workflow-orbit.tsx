"use client";

import Image from "next/image";
import { useMemo, useState, type KeyboardEvent } from "react";
import type { divisions } from "@/lib/site";

type Division = (typeof divisions)[number];
type Selection = { kind: "division" | "stage"; index: number } | null;

const stages = [
  { number: "01", title: "Understand", detail: "Clarify the context, constraints and outcomes." },
  { number: "02", title: "Explore", detail: "Research the options and identify a considered direction." },
  { number: "03", title: "Engineer", detail: "Design and build a practical technical response." },
  { number: "04", title: "Improve", detail: "Learn from use and refine the capability over time." },
];

const divisionLabels: Record<string, string> = {
  "digital-transformation": "Digital & Marketing",
  "management-systems": "Enterprise Systems",
  "software-development": "Software",
  "website-development": "Websites",
  "mobile-application-development": "Mobile Apps",
  "artificial-intelligence": "AI Systems",
  "research-development": "R&D",
  "cloud-infrastructure": "Cloud & Integration",
};

function polar(radius: number, degrees: number) {
  const radians = (degrees * Math.PI) / 180;
  const stableCoordinate = (value: number) => Math.round(value * 1000) / 1000;
  return {
    x: stableCoordinate(400 + Math.cos(radians) * radius),
    y: stableCoordinate(400 + Math.sin(radians) * radius),
  };
}

function activateWithKeyboard(event: KeyboardEvent<SVGGElement>, action: () => void) {
  if (event.key === "Enter" || event.key === " ") {
    event.preventDefault();
    action();
  }
}

export function WorkflowOrbit({ items }: { items: Division[] }) {
  const [selection, setSelection] = useState<Selection>(null);
  const nodes = useMemo(() => items.map((item, index) => ({
    item,
    label: divisionLabels[item.slug] ?? item.title,
    angle: -90 + (360 / items.length) * index,
    point: polar(284, -90 + (360 / items.length) * index),
    labelPoint: polar(333, -90 + (360 / items.length) * index),
  })), [items]);

  const selectedDivision = selection?.kind === "division" ? nodes[selection.index]?.item : undefined;
  const selectedStage = selection?.kind === "stage" ? stages[selection.index] : undefined;
  const statusTitle = selectedDivision?.title ?? selectedStage?.title ?? "Solensa Core";
  const statusDetail = selectedDivision?.description ?? selectedStage?.detail ?? "Connecting business, technology and engineering across 8 divisions.";

  return <figure className="workflow-orbit" aria-label="Solensa's connected engineering workflow">
    <div className="workflow-orbit-stage">
      <svg className="workflow-orbit-svg" viewBox="0 0 800 800" role="group" aria-label="Interactive orbital workflow diagram">
        <defs>
          <radialGradient id="workflow-core-glow"><stop offset="0" stopColor="#d9e0e3" stopOpacity=".14"/><stop offset="1" stopColor="#080a0c" stopOpacity="0"/></radialGradient>
          <linearGradient id="workflow-core-metal" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#d8dee1"/><stop offset=".48" stopColor="#616c72"/><stop offset="1" stopColor="#edf1f2"/></linearGradient>
          {nodes.map((node, index) => {
            const stagePoint = polar(185, -135 + (index % stages.length) * 90);
            return <path key={`path-${index}`} id={`workflow-route-${index}`} d={`M400 400 L${stagePoint.x} ${stagePoint.y} L${node.point.x} ${node.point.y}`} />;
          })}
        </defs>

        <g className="workflow-ticks" aria-hidden="true">{Array.from({ length: 72 }, (_, index) => {
          const angle = index * 5 - 90;
          const start = polar(index % 6 === 0 ? 363 : 368, angle);
          const end = polar(376, angle);
          return <line key={index} x1={start.x} y1={start.y} x2={end.x} y2={end.y} />;
        })}</g>

        <circle className="workflow-ring workflow-ring-outer" cx="400" cy="400" r="284" />
        <circle className="workflow-ring workflow-ring-mid" cx="400" cy="400" r="205" />
        <circle className="workflow-ring workflow-ring-dashed" cx="400" cy="400" r="229" />
        <circle className="workflow-ring workflow-ring-core" cx="400" cy="400" r="125" />
        <circle className="workflow-core-glow" cx="400" cy="400" r="165" fill="url(#workflow-core-glow)" />

        {nodes.map((node, index) => {
          const stagePoint = polar(185, -135 + (index % stages.length) * 90);
          const labelWidth = Math.max(86, node.label.length * 7.1 + 27);
          const left = node.labelPoint.x - labelWidth / 2;
          const top = node.labelPoint.y - 17;
          const selected = selection?.kind === "division" && selection.index === index;
          const action = () => setSelection({ kind: "division", index });
          return <g key={node.item.slug} className={`workflow-division${selected ? " is-active" : ""}`} role="button" tabIndex={0} aria-label={`${node.item.title}: ${node.item.description}`} aria-pressed={selected} onClick={action} onFocus={action} onKeyDown={(event) => activateWithKeyboard(event, action)}>
            <path className="workflow-spoke" d={`M${stagePoint.x} ${stagePoint.y} L${node.point.x} ${node.point.y}`} />
            <line className="workflow-label-stem" x1={node.point.x} y1={node.point.y} x2={node.labelPoint.x} y2={node.labelPoint.y} />
            <circle className="workflow-node-halo" cx={node.point.x} cy={node.point.y} r="9" />
            <circle className="workflow-node-point" cx={node.point.x} cy={node.point.y} r="4.5" />
            <rect className="workflow-label-hit" x={left} y={top} width={labelWidth} height="34" rx="17" />
            <circle className="workflow-label-dot" cx={left + 15} cy={node.labelPoint.y} r="3.5" />
            <text className="workflow-label-text" x={left + 26} y={node.labelPoint.y + 4}>{node.label}</text>
          </g>;
        })}

        {stages.map((stage, index) => {
          const angle = -135 + index * 90;
          const point = polar(185, angle);
          const selected = selection?.kind === "stage" && selection.index === index;
          const action = () => setSelection({ kind: "stage", index });
          return <g key={stage.number} className={`workflow-stage-node${selected ? " is-active" : ""}`} role="button" tabIndex={0} aria-label={`${stage.title}: ${stage.detail}`} aria-pressed={selected} onClick={action} onFocus={action} onKeyDown={(event) => activateWithKeyboard(event, action)}>
            <circle className="workflow-stage-orbit" cx={point.x} cy={point.y} r="12" />
            <circle className="workflow-stage-dot" cx={point.x} cy={point.y} r="4" />
            <text className="workflow-stage-label" x={point.x} y={point.y + (point.y < 400 ? -22 : 29)} textAnchor="middle">{stage.title}</text>
          </g>;
        })}

        {nodes.map((node, index) => <circle key={`packet-${index}`} className="workflow-packet" r={index % 3 === 0 ? 3.4 : 2.6}>
          <animateMotion dur={`${7 + (index % 4)}s`} begin={`${index * 0.65}s`} repeatCount="indefinite"><mpath href={`#workflow-route-${index}`} /></animateMotion>
        </circle>)}

        <circle className="workflow-core-disc" cx="400" cy="400" r="107" />
        <circle className="workflow-core-inner" cx="400" cy="400" r="91" />
        <foreignObject x="302" y="302" width="196" height="196" className="workflow-core-foreign">
          <div className="workflow-core-brand">
            <Image src="/images/solensa/solensa-mark-transparent.webp" alt="Solensa emblem" width={128} height={128} loading="lazy" />
            <span>Solensa Core</span>
          </div>
        </foreignObject>
      </svg>
    </div>
    <figcaption className="workflow-orbit-status" aria-live="polite">
      <span className="workflow-status-label">Active Node:</span>
      <strong>{statusTitle}</strong>
      <span className="workflow-status-detail">— {statusDetail}</span>
    </figcaption>
  </figure>;
}
