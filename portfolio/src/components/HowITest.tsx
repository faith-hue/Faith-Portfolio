import React from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { GlowIcon, THEMES } from './GlowIcon';

/* ---------- the five icons (120 x 120 grid) ---------- */

// Analyze: document with text lines
const docBody = (
  <path d="M34 12 H68 L92 36 V100 A8 8 0 0 1 84 108 H34 A8 8 0 0 1 26 100 V20 A8 8 0 0 1 34 12 Z" />
);
const docDetails = (
  <>
    <path
      d="M68 14 V30 Q68 36 74 36 H90"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
    />
    <rect x="38" y="54" width="42" height="7" rx="3.5" fill="currentColor" />
    <rect x="38" y="70" width="42" height="7" rx="3.5" fill="currentColor" />
    <rect x="38" y="86" width="26" height="7" rx="3.5" fill="currentColor" />
  </>
);

// Plan: clipboard checklist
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
        <rect
          x="58"
          y={y - 3}
          width={i === 2 ? 18 : 26}
          height="6"
          rx="3"
          fill="currentColor"
        />
      </g>
    ))}
  </>
);

// Create: pencil
const pencilTransform = 'translate(60 60) rotate(45) scale(1.15) translate(-60 -62)';
const pencilBody = (
  <g transform={pencilTransform}>
    <path d="M46 30 A14 14 0 0 1 74 30 V82 L60 108 L46 82 Z" />
  </g>
);
const pencilDetails = (
  <g transform={pencilTransform}>
    <rect x="46" y="38" width="28" height="6" fill="currentColor" />
    <path d="M46 82 H74" stroke="currentColor" strokeWidth="2" fill="none" />
    <path d="M53 95 L60 108 L67 95 Z" fill="currentColor" />
  </g>
);

// Setup: desktop monitor
const monitorBody = (
  <path d="M26 20 H94 A12 12 0 0 1 106 32 V66 A12 12 0 0 1 94 78 H68 V92 H80 A6 6 0 0 1 86 98 A6 6 0 0 1 80 104 H40 A6 6 0 0 1 34 98 A6 6 0 0 1 40 92 H52 V78 H26 A12 12 0 0 1 14 66 V32 A12 12 0 0 1 26 20 Z" />
);
const monitorDetails = (
  <>
    <rect
      x="25"
      y="31"
      width="70"
      height="36"
      rx="6"
      fill="currentColor"
      opacity="0.55"
    />
    <rect x="34" y="42" width="30" height="5" rx="2.5" fill="currentColor" />
    <rect x="34" y="52" width="20" height="5" rx="2.5" fill="currentColor" />
  </>
);

// Execute: play button
const playBody = <circle cx="60" cy="60" r="46" />;
const playDetails = (
  <path
    d="M53 42 L80 60 L53 78 Z"
    fill="currentColor"
    stroke="currentColor"
    strokeWidth="7"
    strokeLinejoin="round"
  />
);

/* ---------- section ---------- */

type Step = {
  title: string;
  text: string;
  icon: React.ReactNode;
};

const steps: Step[] = [
  {
    title: 'Analyze',
    text: 'I study requirements, user flows, and design specs to spot risks and gaps early.',
    icon: <GlowIcon body={docBody} details={docDetails} theme={THEMES.pink} />,
  },
  {
    title: 'Plan',
    text: 'I define scope, test types, and priorities in a clear checklist before testing starts.',
    icon: <GlowIcon body={clipBody} details={clipDetails} theme={THEMES.violet} />,
  },
  {
    title: 'Create',
    text: 'I write test cases covering happy paths, edge cases, and negative scenarios.',
    icon: <GlowIcon body={pencilBody} details={pencilDetails} theme={THEMES.peach} />,
  },
  {
    title: 'Setup',
    text: 'I prepare devices, browsers, and test data so every run is repeatable.',
    icon: <GlowIcon body={monitorBody} details={monitorDetails} theme={THEMES.violet} />,
  },
  {
    title: 'Execute',
    text: 'I run the tests, log defects with clear steps, and verify fixes through retesting.',
    icon: <GlowIcon body={playBody} details={playDetails} theme={THEMES.pink} />,
  },
];

const delays = ['', 'delay-75', 'delay-150', 'delay-300', 'delay-300'];
const tilts = [-4, 3, -3, 4, -3]; // resting angle of each card (deg)
const lifts = [0, 18, 4, 20, 0]; // staggered height on wide screens (px)

const serifItalic = 'italic font-normal [font-family:"Instrument_Serif",Georgia,serif]';

const StepCard: React.FC<{ step: Step; index: number }> = ({ step, index }) => (
  // outer wrapper handles scroll-reveal + stacking; inner card handles tilt and hover
  <div
    className={`step-wrap group relative mt-16 lg:-mx-3 hover:z-20 reveal-element ${delays[index]}`}
  >
    <div
      className="step-card relative rounded-3xl border border-white/10 bg-gradient-to-b from-[#2a1050] to-[#150829] px-5 pb-12 pt-24 text-center shadow-[0_20px_40px_rgba(0,0,0,0.4)]"
      style={
        {
          '--rot': `${tilts[index]}deg`,
          '--lift': `${lifts[index]}px`,
        } as React.CSSProperties
      }
    >
      {/* icon pops out of the top of the card and grows with it */}
      <div className="pointer-events-none absolute -top-14 left-1/2 h-32 w-32 -translate-x-1/2 transition-all duration-300 group-hover:scale-110 group-hover:[filter:drop-shadow(0_0_14px_rgba(255,120,220,0.7))]">
        <div
          className="icon-float h-full w-full"
          style={{ animationDelay: `${index * 0.4}s` }}
        >
          {step.icon}
        </div>
      </div>

      <span className="text-xs font-outfit font-light tracking-widest text-blush">
        {String(index + 1).padStart(2, '0')}
      </span>
      <h3 className={`text-lg lg:text-3xl ${serifItalic} text-blush`}>{step.title}</h3>
      <p className="mt-2 text-xs lg:text-sm font-outfit tracking-wide text-muted/90">
        {step.text}
      </p>
    </div>
  </div>
);

export const HowITest: React.FC = () => {
  useScrollReveal();

  return (
    <div className="w-full bg-[radial-gradient(ellipse_at_bottom,#6a0a58_0%,#2a0624_45%,#150310_100%)] text-white px-6 sm:px-12 lg:px-15 pt-15 pb-24 space-y-6">
      <style>{`
        @keyframes iconFloat {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-6px); }
        }
        .icon-float {
          animation: iconFloat 4s ease-in-out infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .icon-float { animation: none; }
        }

        /* Default (mobile/tablet): straight cards */
        .step-card {
          transform: none;
          transition: transform 0.35s cubic-bezier(0.2, 0.8, 0.2, 1), box-shadow 0.3s, border-color 0.3s;
          will-change: transform;
        }

        .step-wrap:hover .step-card {
          transform: rotate(0deg) translateY(-10px) scale(1.05);
          border-color: rgba(255, 255, 255, 0.25);
          box-shadow: 0 30px 60px rgba(226, 0, 152, 0.35);
        }

        /* Desktop (lg: 1024px+): apply tilt, vertical stagger, and 1.1 hover scale */
        @media (min-width: 1024px) {
          .step-card {
            transform: rotate(var(--rot)) translateY(var(--lift));
          }

          .step-wrap:hover .step-card {
            transform: rotate(0deg) translateY(-10px) scale(1.1);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .step-card { transition: none; }
        }
      `}</style>

      <div className="max-w-6xl mx-auto w-full space-y-10">
        <div className="space-y-2 reveal-element">
          <p className="text-blush text-lg lg:text-xl font-bricolage tracking-widest">
            Testing <span className="font-bricolage font-bold text-pink">Process</span>
          </p>
          <h2 className="text-2xl lg:text-4xl font-outfit font-bold max-w-xl text-blush tracking-tight">
            My Testing <span className="text-pink">Approach</span>
          </h2>
          <p className="text-sm lg:text-lg font-outfit text-muted/90 tracking-wide">
            I follow a structured testing process that ensures thorough coverage, early defect
            detection, and high-quality software delivery.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-x-5 lg:gap-x-0">
          {steps.map((step, i) => (
            <StepCard key={step.title} step={step} index={i} />
          ))}
        </div>
      </div>
    </div>
  );
};