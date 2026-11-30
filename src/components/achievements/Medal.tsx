import type { MedalTier } from "@/types";

const tones: Record<MedalTier, { a: string; b: string; label: string }> = {
  gold: { a: "#f3d48a", b: "#b9862f", label: "Gold" },
  silver: { a: "#e8eef2", b: "#8d99a3", label: "Silver" },
  bronze: { a: "#e6ab7f", b: "#94603a", label: "Bronze" },
};

/** Restrained medal illustration (original SVG — not an award photograph). */
export function Medal({ tier, size = 56 }: { tier: MedalTier; size?: number }) {
  const t = tones[tier];
  const id = `medal-${tier}`;
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" role="img" aria-label={`${t.label} medal`}>
      <defs>
        <linearGradient id={`${id}-g`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={t.a} />
          <stop offset="1" stopColor={t.b} />
        </linearGradient>
      </defs>
      <path d="M20 2h8l6 18h-8z" fill="#1d6f68" />
      <path d="M44 2h-8l-6 18h8z" fill="#2aa596" />
      <circle cx="32" cy="40" r="20" fill={`url(#${id}-g)`} />
      <circle cx="32" cy="40" r="15" fill="none" stroke="rgba(0,0,0,0.25)" strokeWidth="1.5" />
      <path
        d="M32 30l3 6.3 6.9.9-5 4.8 1.2 6.8L32 45.6l-6.1 3.2 1.2-6.8-5-4.8 6.9-.9z"
        fill="rgba(255,255,255,0.55)"
      />
    </svg>
  );
}

export const medalLabel = (tier: MedalTier) => tones[tier].label;
