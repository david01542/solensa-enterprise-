import type { ProjectScenario } from "@/lib/project-scenarios";

export function ProjectScenarioDiagram({ scenario, compact = false }: { scenario: ProjectScenario; compact?: boolean }) {
  const base = scenario.diagram === "commerce"
    ? [[16, 28], [41, 28], [63, 62], [86, 62]]
    : scenario.diagram === "field"
      ? [[16, 62], [38, 36], [61, 63], [84, 32]]
      : scenario.diagram === "intelligence"
        ? [[18, 52], [38, 29], [62, 72], [82, 42]]
        : [[16, 42], [39, 42], [61, 42], [84, 42]];
  return (
    <div className={`relative grid ${compact ? "aspect-[1.4]" : "aspect-[1.5] min-h-48 sm:min-h-64"} place-items-center overflow-hidden border border-[var(--solensa-platinum)]/20 bg-[linear-gradient(145deg,rgba(190,197,202,.12),rgba(9,11,13,.08)_58%,rgba(190,197,202,.04))]`}>
      <svg viewBox="0 0 100 100" aria-hidden="true" className="h-full w-full p-6 text-[var(--solensa-platinum)]">
        <path d={base.map(([x, y], i) => `${i ? "L" : "M"}${x} ${y}`).join(" ")} fill="none" stroke="currentColor" strokeOpacity=".5" strokeWidth=".5" strokeDasharray={scenario.diagram === "intelligence" ? "1 2" : undefined} />
        {base.map(([cx, cy], index) => <g key={`${cx}-${cy}`}><circle cx={cx} cy={cy} r={index === 1 ? 8 : 5} fill="var(--solensa-obsidian)" stroke="currentColor" strokeOpacity=".85" strokeWidth="1"/><circle cx={cx} cy={cy} r="1.6" fill="currentColor" /></g>)}
        <circle cx="50" cy="50" r="32" fill="none" stroke="currentColor" strokeOpacity=".13" />
        <circle cx="50" cy="50" r="40" fill="none" stroke="currentColor" strokeOpacity=".08" />
      </svg>
      {!compact && <span className="absolute bottom-4 left-4 text-[9px] font-semibold uppercase tracking-[.16em] text-[var(--solensa-platinum)]/65">Illustrative systems diagram</span>}
    </div>
  );
}
