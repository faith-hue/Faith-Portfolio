import React, { useState } from 'react';
import { GlowIcon, THEMES } from './GlowIcon';

/* ---------- small glowing icons for each tab (120 x 120 grid) ---------- */

const sparkleBody = (
  <path d="M60 10 C64 40 80 56 110 60 C80 64 64 80 60 110 C56 80 40 64 10 60 C40 56 56 40 60 10 Z" />
);

const monitorBody = (
  <path d="M26 20 H94 A12 12 0 0 1 106 32 V66 A12 12 0 0 1 94 78 H68 V92 H80 A6 6 0 0 1 86 98 A6 6 0 0 1 80 104 H40 A6 6 0 0 1 34 98 A6 6 0 0 1 40 92 H52 V78 H26 A12 12 0 0 1 14 66 V32 A12 12 0 0 1 26 20 Z" />
);
const monitorDetails = (
  <>
    <rect x="25" y="31" width="70" height="36" rx="6" fill="currentColor" opacity="0.55" />
    <rect x="34" y="42" width="30" height="5" rx="2.5" fill="currentColor" />
    <rect x="34" y="52" width="20" height="5" rx="2.5" fill="currentColor" />
  </>
);

const clipBody = (
  <path d="M36 22 H44 V17 A7 7 0 0 1 51 10 H69 A7 7 0 0 1 76 17 V22 H84 A12 12 0 0 1 96 34 V96 A12 12 0 0 1 84 108 H36 A12 12 0 0 1 24 96 V34 A12 12 0 0 1 36 22 Z" />
);
const clipDetails = (
  <>
    {[54, 70, 86].map((y, i) => (
      <g key={y}>
        <path
          d={`M36 ${y} l4.5 4.5 l8.5 -9.5`}
          fill="none"
          stroke="currentColor"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect x="58" y={y - 3} width={i === 2 ? 18 : 26} height="6" rx="3" fill="currentColor" />
      </g>
    ))}
  </>
);

/* ---------- content ---------- */

type Group = {
  label: string;
  title: string;
  blurb: string;
  skills: string[];
  icon: React.ReactNode;
};

const groups: Group[] = [

{
    label: 'Quality Assurance',
    title: 'Quality Assurance',
    blurb: 'How I make sure what ships actually works, from the first test case to the final retest.',
    skills: [
      'Manual Software Testing',
      'Functional Testing',
      'Regression Testing',
      'Integration Testing', 'Smoke Testing', 
      'Exploratory Testing',
      'Non-Functional Testing',
      'Performance Testing',
      'Cross-Browser Testing',
      'Bug Verification',
      'Defect Tracking',
      'Test Execution',
      'Jira', 'Postman', 'Playwright'
    ],
    icon: <GlowIcon body={clipBody} details={clipDetails} theme={THEMES.peach} />,
  },
  {
    label: 'Frontend & UI',
    title: 'Frontend & UI',
    blurb: 'Where designs become responsive, accessible, and polished interfaces in the browser.',
    skills: ['HTML', 'CSS', 'Tailwind CSS', 'React', 'TypeScript', 'Next.js', 'WordPress', 'Elementor', 'Figma', 'Adobe XD', 'Canva'],
    icon: <GlowIcon body={monitorBody} details={monitorDetails} theme={THEMES.violet} />,
  },

];

const serifItalic = 'italic font-normal [font-family:"Instrument_Serif",Georgia,serif]';

/* ---------- component ---------- */

export const SkillsTabs: React.FC = () => {
  const [active, setActive] = useState(0);
  const group = groups[active];

  // Left / Right arrow keys move between tabs
  const handleKeys = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight') setActive((active + 1) % groups.length);
    if (e.key === 'ArrowLeft') setActive((active - 1 + groups.length) % groups.length);
  };

  return (
    <div className="space-y-5">
      <style>{`
        @keyframes skillsIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
        .skills-in { animation: skillsIn 0.35s ease-out both; }
        @keyframes skillsFloat { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-5px); } }
        .skills-float { animation: skillsFloat 4s ease-in-out infinite; }
        @media (prefers-reduced-motion: reduce) { .skills-in, .skills-float { animation: none; } }
      `}</style>

      {/* Tabs */}
      <div role="tablist" aria-label="Skill categories" onKeyDown={handleKeys} className="flex flex-wrap gap-3">
        {groups.map((g, i) => (
          <button
            key={g.label}
            role="tab"
            id={`skills-tab-${i}`}
            aria-selected={active === i}
            aria-controls="skills-panel"
            tabIndex={active === i ? 0 : -1}
            onClick={() => setActive(i)}
            className={`px-6 py-2.5 rounded-full border text-sm font-outfit font-semibold tracking-wide cursor-pointer transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pink ${
              active === i
                ? 'border-[#E20098] bg-[#E20098] text-blush shadow-[0_0_22px_rgba(226,0,152,0.45)]'
                : 'border-white/25 text-blush bg-[#E20098]/10 hover:border-pink hover:text-blush hover:-translate-y-0.5 hover:shadow-[0_0_14px_rgba(168,85,247,0.45)]'
    
            }`}
          >
            {g.label}
          </button>
        ))}
      </div>

      {/* Panel (re-keyed so it fades in on every tab change) */}
      <div
        key={active}
        id="skills-panel"
        role="tabpanel"
        aria-labelledby={`skills-tab-${active}`}
        className="skills-in relative min-h-[260px] rounded-3xl border border-white/15 bg-gradient-to-br from-[#2a0624]/70 to-[#180313] p-6 sm:p-9"
      >
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-2">
            <h3 className={`text-lg lg:text-3xl text-blush ${serifItalic}`}>{group.title}</h3>
            <p className="max-w-xl text-sm sm:text-base font-outfit text-muted/90">{group.blurb}</p>
          </div>

          <div className="skills-float h-14 w-14 sm:h-20 sm:w-20 shrink-0" aria-hidden="true">
            {group.icon}
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          {group.skills.map((skill, i) => (
            <span
              key={skill}
              style={{ animationDelay: `${i * 40}ms` }}
              className="skills-in px-4 py-1.5 rounded-full border border-pink/30  text-sm font-outfit font-medium tracking-wide text-blush select-none cursor-default transition-all duration-200 hover:border-pink hover:text-blush hover:shadow-[0_0_14px_rgba(168,85,247,0.45)] hover:-translate-y-0.5"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};