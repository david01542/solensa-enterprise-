export function SolensaVisualField({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_72%_38%,rgb(190_197_202_/_13%),transparent_50%),linear-gradient(135deg,var(--solensa-graphite),var(--solensa-obsidian)_70%)]" />
      <svg
        viewBox="0 0 900 720"
        preserveAspectRatio="xMidYMid slice"
        className="absolute -right-[18%] -top-[28%] h-[150%] w-[82%] text-[var(--solensa-platinum)] opacity-35"
      >
        <circle cx="590" cy="350" r="105" fill="none" stroke="currentColor" strokeOpacity=".3" />
        <circle cx="590" cy="350" r="175" fill="none" stroke="currentColor" strokeOpacity=".23" />
        <circle cx="590" cy="350" r="250" fill="none" stroke="currentColor" strokeOpacity=".16" />
        <path d="M340 350h500M590 100v500M413 173l354 354M767 173 413 527" stroke="currentColor" strokeOpacity=".17" />
        <circle cx="590" cy="350" r="6" fill="currentColor" />
        <circle cx="340" cy="350" r="4" fill="currentColor" fillOpacity=".7" />
        <circle cx="840" cy="350" r="4" fill="currentColor" fillOpacity=".7" />
        <circle cx="590" cy="100" r="4" fill="currentColor" fillOpacity=".7" />
        <circle cx="590" cy="600" r="4" fill="currentColor" fillOpacity=".7" />
      </svg>
      <div className="absolute inset-0 bg-gradient-to-r from-[var(--solensa-obsidian)] via-[var(--solensa-obsidian)]/85 to-transparent" />
    </div>
  );
}
