/**
 * Abstract technical visual for the hero (used instead of a portrait until a
 * real photo is supplied). Pure SVG + CSS animation — no JS, no WebGL.
 */
export function HeroVisual() {
  const nodes = [
    { x: 200, y: 62, label: "PLATFORM" },
    { x: 330, y: 272, label: "AI · AGENTS" },
    { x: 70, y: 272, label: "EMBEDDED" },
  ];
  return (
    <div className="hud-corners relative aspect-square w-full max-w-[440px] rounded-2xl border border-line bg-bg-elev/60">
      <div aria-hidden className="bg-grid mask-radial absolute inset-0 rounded-2xl opacity-70" />
      <div aria-hidden className="absolute inset-x-6 top-6 h-12 overflow-hidden">
        <div className="h-px w-full bg-gradient-to-r from-transparent via-accent to-transparent opacity-60 animate-scan" />
      </div>
      <svg viewBox="0 0 400 400" className="relative h-full w-full" role="img" aria-label="Abstract diagram connecting platform engineering, AI and agentic systems, and embedded systems around a central core.">
        <defs>
          <radialGradient id="core" cx="50%" cy="50%" r="50%">
            <stop offset="0" stopColor="#43d9c8" stopOpacity="0.9" />
            <stop offset="0.6" stopColor="#43d9c8" stopOpacity="0.15" />
            <stop offset="1" stopColor="#43d9c8" stopOpacity="0" />
          </radialGradient>
        </defs>
        <g fill="none" stroke="rgba(220,235,240,0.12)">
          <circle cx="200" cy="200" r="150" />
          <circle cx="200" cy="200" r="110" strokeDasharray="2 6" />
          <circle cx="200" cy="200" r="70" />
        </g>
        <g style={{ transformOrigin: "200px 200px" }} className="motion-safe:animate-[spin_60s_linear_infinite]">
          <circle cx="200" cy="200" r="150" fill="none" stroke="#43d9c8" strokeOpacity="0.55" strokeWidth="1.5" strokeDasharray="40 900" />
          <circle cx="200" cy="200" r="110" fill="none" stroke="#43d9c8" strokeOpacity="0.35" strokeWidth="1" strokeDasharray="18 680" strokeDashoffset="200" />
        </g>
        {/* tick marks */}
        <g stroke="rgba(220,235,240,0.25)">
          {Array.from({ length: 36 }).map((_, i) => {
            const a = (i * Math.PI * 2) / 36;
            const r1 = 158;
            const r2 = i % 3 === 0 ? 168 : 163;
            return (
              <line
                key={i}
                x1={200 + r1 * Math.cos(a)}
                y1={200 + r1 * Math.sin(a)}
                x2={200 + r2 * Math.cos(a)}
                y2={200 + r2 * Math.sin(a)}
              />
            );
          })}
        </g>
        {/* links */}
        <g stroke="#43d9c8" strokeOpacity="0.5" strokeWidth="1" fill="none">
          {nodes.map((n) => (
            <line key={n.label} x1="200" y1="200" x2={n.x} y2={n.y} strokeDasharray="3 5" className="motion-safe:animate-dash" />
          ))}
          <path d="M200 62 L330 272 L70 272 Z" strokeOpacity="0.18" />
        </g>
        <circle cx="200" cy="200" r="46" fill="url(#core)" />
        <circle cx="200" cy="200" r="20" fill="#07090b" stroke="#43d9c8" strokeWidth="1.5" />
        <text x="200" y="204" textAnchor="middle" fontFamily="var(--font-jetbrains)" fontSize="10" fill="#e9eef0" letterSpacing="2">
          M.P
        </text>
        {nodes.map((n) => (
          <g key={n.label}>
            <circle cx={n.x} cy={n.y} r="9" fill="#07090b" stroke="#43d9c8" strokeWidth="1.5" />
            <circle cx={n.x} cy={n.y} r="3" fill="#43d9c8" />
            <text
              x={n.x}
              y={n.y < 200 ? n.y - 18 : n.y + 26}
              textAnchor="middle"
              fontFamily="var(--font-jetbrains)"
              fontSize="10"
              fill="#9aa5ad"
              letterSpacing="2"
            >
              {n.label}
            </text>
          </g>
        ))}
      </svg>
      <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-fg-subtle">
        <span>sys.core</span>
        <span>v2026.11</span>
      </div>
    </div>
  );
}
