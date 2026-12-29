export function IndustryVisual({ variant, label }: { variant: string; label: string }) {
  const nodePoints = variant === "field-notes"
    ? [[18, 54], [41, 30], [68, 62], [86, 28]]
    : variant === "boundaries"
      ? [[25, 50], [50, 50], [75, 50]]
      : [[23, 37], [48, 62], [77, 34]];

  return (
    <div className="industry-diagram relative grid aspect-[1.12] min-h-64 place-items-center overflow-hidden border border-[var(--solensa-platinum)]/20 bg-[linear-gradient(145deg,rgba(190,197,202,.1),rgba(9,11,13,.12)_56%,rgba(190,197,202,.06))]">
      <svg viewBox="0 0 100 100" role="img" aria-label={label} className="h-full w-full p-8 text-[var(--solensa-platinum)]">
        <circle cx="50" cy="50" r="36" fill="none" stroke="currentColor" strokeOpacity=".18" />
        <circle cx="50" cy="50" r="24" fill="none" stroke="currentColor" strokeOpacity=".26" strokeDasharray="1 3" />
        {nodePoints.slice(0, -1).map(([x, y], index) => {
          const [nextX, nextY] = nodePoints[index + 1];
          return <line key={`${x}-${y}`} x1={x} y1={y} x2={nextX} y2={nextY} stroke="currentColor" strokeOpacity=".42" strokeWidth=".5" />;
        })}
        {nodePoints.map(([cx, cy], index) => (
          <g key={`${cx}-${cy}`}>
            <circle cx={cx} cy={cy} r={index === Math.floor(nodePoints.length / 2) ? 5 : 3.4} fill="var(--solensa-obsidian)" stroke="currentColor" strokeWidth="1" />
            <circle cx={cx} cy={cy} r="1" fill="currentColor" />
          </g>
        ))}
        <circle cx="50" cy="50" r="2.3" fill="currentColor" />
      </svg>
      <span aria-hidden="true" className="absolute bottom-5 left-5 text-[9px] font-semibold uppercase tracking-[.18em] text-[var(--solensa-platinum)]/70">Solensa / Applied systems</span>
    </div>
  );
}
