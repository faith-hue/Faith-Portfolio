import React, { useId } from 'react';

/* ---------- glow icon renderer ----------
   Matches the glowing heart reference: a bright pink-to-lilac centre that blurs
   softly into a dusty purple rim, a pale pink lip on the edge, and a soft outer halo.
   Pure SVG, so no WebGL and no lag. */

export type Theme = { stops: [string, string, string]; glow: string };

export const THEMES: Record<'pink' | 'violet' | 'peach', Theme> = {
  pink: { stops: ['#ff8fd3', '#f7b9f4', '#d4a9ff'], glow: '#ff5fc8' },
  violet: { stops: ['#b79bff', '#c9b8ff', '#e3d0ff'], glow: '#8a63ff' },
  peach: { stops: ['#ff9fa8', '#ffbfd0', '#f0b6ff'], glow: '#ff7a90' },
};

export const GlowIcon: React.FC<{ body: React.ReactNode; details: React.ReactNode; theme: Theme }> = ({
  body,
  details,
  theme,
}) => {
  const id = useId().replace(/:/g, '');
  const b = `${id}b`;
  const d = `${id}d`;
  const m = `${id}m`;
  const g = `${id}g`;

  return (
    <svg viewBox="0 0 120 120" className="h-full w-full overflow-visible" aria-hidden="true">
      <defs>
        <g id={b}>{body}</g>
        <g id={d}>{details}</g>
        <linearGradient id={g} gradientUnits="userSpaceOnUse" x1="0" y1="10" x2="0" y2="110">
          <stop offset="0" stopColor={theme.stops[0]} />
          <stop offset="0.5" stopColor={theme.stops[1]} />
          <stop offset="1" stopColor={theme.stops[2]} />
        </linearGradient>
        <mask id={m}>
          <use href={`#${b}`} fill="#fff" />
        </mask>
        <filter id={`${id}f1`} x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="5" />
        </filter>
        <filter id={`${id}f2`} x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="6" />
        </filter>
        <filter id={`${id}f3`}>
          <feGaussianBlur stdDeviation="0.7" />
        </filter>
      </defs>

      {/* outer halo */}
      <use href={`#${b}`} fill={theme.glow} opacity="0.65" filter={`url(#${id}f1)`} />
      {/* dusty purple rim */}
      <use href={`#${b}`} fill="#9c6fb8" />
      {/* bright centre, blurred inward so it melts into the rim */}
      <g mask={`url(#${m})`}>
        <use
          href={`#${b}`}
          fill={`url(#${g})`}
          transform="translate(60 60) scale(0.82) translate(-60 -60)"
          filter={`url(#${id}f2)`}
        />
      </g>
      {/* pale pink lip */}
      <use href={`#${b}`} fill="none" stroke="#ffc2e6" strokeOpacity="0.7" strokeWidth="2" strokeLinejoin="round" />
      {/* recessed details */}
      <use href={`#${d}`} color="#6b3f99" opacity="0.5" filter={`url(#${id}f3)`} />
    </svg>
  );
};