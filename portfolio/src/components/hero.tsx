import React, { useState } from 'react';
import { GlowIcon, THEMES } from './GlowIcon';
import { useScrollReveal } from '../hooks/useScrollReveal';

/* ---------- glowing floating shapes (same style as the How I Test icons) ---------- */

const heart = (
  <path d="M60 104 C20 74 10 52 10 38 C10 24 22 14 35 14 C46 14 55 20 60 29 C65 20 74 14 85 14 C98 14 110 24 110 38 C110 52 100 74 60 104 Z" />
);
const donut = (
  <path
    fillRule="evenodd"
    d="M14 60 a46 46 0 1 0 92 0 a46 46 0 1 0 -92 0 Z M40 60 a20 20 0 1 0 40 0 a20 20 0 1 0 -40 0 Z"
  />
);
const plus = (
  <path d="M48 16 H72 A8 8 0 0 1 80 24 V40 H96 A8 8 0 0 1 104 48 V72 A8 8 0 0 1 96 80 H80 V96 A8 8 0 0 1 72 104 H48 A8 8 0 0 1 40 96 V80 H24 A8 8 0 0 1 16 72 V48 A8 8 0 0 1 24 40 H40 V24 A8 8 0 0 1 48 16 Z" />
);
const blob = (
  <path d="M60 12 C84 10 108 28 106 56 C104 86 84 108 58 106 C30 104 12 84 14 58 C16 30 36 14 60 12 Z" />
);
const sparkle = (
  <path d="M60 10 C64 40 80 56 110 60 C80 64 64 80 60 110 C56 80 40 64 10 60 C40 56 56 40 60 10 Z" />
);

type Item = {
  body: React.ReactNode;
  theme: keyof typeof THEMES;
  x: string; // left position
  y: string; // top position
  size: number; // px on desktop (shrinks on small screens)
  depth: number; // mouse parallax strength in px
  dur: number; // float cycle in seconds
};

const shapes: Item[] = [
  { body: heart, theme: 'pink', x: '5%', y: '8%', size: 150, depth: 18, dur: 6 },
  { body: donut, theme: 'violet', x: '78%', y: '12%', size: 130, depth: 26, dur: 7 },
  { body: plus, theme: 'peach', x: '17%', y: '46%', size: 80, depth: 34, dur: 5 },
  { body: donut, theme: 'pink', x: '4%', y: '70%', size: 150, depth: 16, dur: 8 },
  { body: blob, theme: 'violet', x: '82%', y: '72%', size: 160, depth: 20, dur: 7 },
  { body: sparkle, theme: 'peach', x: '91%', y: '5%', size: 80, depth: 36, dur: 5 },
];

const FloatingShape: React.FC<Item & { index: number }> = ({
  body,
  theme,
  x,
  y,
  size,
  depth,
  dur,
  index,
}) => {
  const [pop, setPop] = useState(false);

  return (
    <div
      className="absolute"
      style={{ left: x, top: y, width: `min(${size}px, ${size / 8}vw)` }}
    >
      {/* scroll reveal scale/fade */}
      <div
        className="reveal-element reveal-scale"
        style={{ transitionDelay: `${120 + index * 90}ms` }}
      >
        {/* mouse parallax */}
        <div
          style={{
            transform: `translate3d(calc(var(--mx, 0) * ${depth}px), calc(var(--my, 0) * ${depth}px), 0)`,
            transition: 'transform 0.4s ease-out',
          }}
        >
          {/* idle float */}
          <div
            className="hero-float"
            style={{ animationDuration: `${dur}s`, animationDelay: `${index * -1.3}s` }}
          >
            {/* hover = grow + tilt + brighter glow, click = squish */}
            <div
              onClick={() => setPop(true)}
              onAnimationEnd={() => setPop(false)}
              className={`pointer-events-auto aspect-square w-full cursor-pointer transition-transform duration-300 hover:scale-125 hover:rotate-6 hover:[filter:drop-shadow(0_0_18px_rgba(255,120,220,0.8))] ${pop ? 'hero-pop' : ''}`}
            >
              <GlowIcon body={body} details={null} theme={THEMES[theme]} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ---------- Hero ---------- */

export const Hero: React.FC = () => {
  useScrollReveal();

  const handleViewProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleDownloadResume = () => {
    window.open('/Del Rosario, Faith Ysabelle_Resume.pdf', '_blank', 'noopener,noreferrer');
  };

  // Shapes drift toward the cursor (written straight to CSS variables, so no re-renders)
  const handleMove = (e: React.PointerEvent<HTMLElement>) => {
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--mx', String(((e.clientX - r.left) / r.width - 0.5) * 2));
    el.style.setProperty('--my', String(((e.clientY - r.top) / r.height - 0.5) * 2));
  };

  const handleLeave = (e: React.PointerEvent<HTMLElement>) => {
    e.currentTarget.style.setProperty('--mx', '0');
    e.currentTarget.style.setProperty('--my', '0');
  };

  const btn =
    'px-7 py-2.5 rounded-full border border-white/25 bg-[#E20098]/10 backdrop-blur text-xs sm:text-sm font-outfit font-medium tracking-wide text-blush cursor-pointer transition-all duration-200 ease-out hover:border-pink hover:text-blush hover:shadow-[0_0_20px_rgba(168,85,247,0.55)] hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A855F7]';

  const serifItalic = 'italic font-normal [font-family:"Instrument_Serif",Georgia,serif]';

  return (
    <section
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      className="relative w-full min-h-screen overflow-hidden text-[#F1DFDD] bg-[radial-gradient(ellipse_at_center,#4a0a3a_0%,#1a0415_65%,#0a020a_100%)]"
    >
      <style>{`
        @keyframes heroFloat {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-14px); }
        }
        @keyframes heroPop {
          0% { transform: scale(1); }
          40% { transform: scale(0.82); }
          70% { transform: scale(1.18); }
          100% { transform: scale(1); }
        }
        .hero-float {
          animation: heroFloat 6s ease-in-out infinite;
        }
        .hero-pop {
          animation: heroPop 0.45s ease-out;
        }
        @media (prefers-reduced-motion: reduce) {
          .hero-float, .hero-pop {
            animation: none;
          }
        }
      `}</style>

      {/* Glowing shapes (sit under the text, still receive hover/click) */}
      <div className="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
        {shapes.map((s, i) => (
          <FloatingShape key={i} index={i} {...s} />
        ))}
      </div>

      {/* Text layer: ignores the pointer so shapes underneath stay hoverable */}
      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center text-center px-6 pointer-events-none select-none">
        <div className="reveal-element">
          <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-[1.05] font-montserrat">
            What If Is Where
            <br />
            <span className="pointer-events-auto cursor-pointer transition-all duration-300 text-[#E20098] hover:text-[#E20098] hover:[text-shadow:0_0_30px_rgba(226,0,152,0.7)]">
              <span className={serifItalic}>Testing Begins. </span>
            </span>
          </h1>
        </div>

        <p className="mt-6 max-w-xl text-lg sm:text-lg md:text-lg font-bricolage font-bold tracking-wide text-[#F1DFDD] reveal-element delay-150">
          "Probably Works" Isn't Good Enough.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-4 pointer-events-auto reveal-element delay-250">
          <button onClick={handleViewProjects} className={`${btn} bg-pink`}>
            View Projects
          </button>
          <button onClick={handleDownloadResume} className={btn}>
            Download Resume
          </button>
        </div>

        <div className="mt-8 flex items-center gap-6 pointer-events-auto reveal-element delay-350">
          <a
            href="https://github.com/faith-hue"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white/60 hover:text-pink transition-all duration-200 hover:-translate-y-0.5"
            aria-label="GitHub Profile"
          >
            <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
              />
            </svg>
          </a>

          <a
            href="https://www.linkedin.com/in/faith-ysabelle-del-rosario/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white/60 hover:text-pink transition-all duration-200 hover:-translate-y-0.5"
            aria-label="LinkedIn Profile"
          >
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
            </svg>
          </a>

          <a
            href="mailto:faithysabelleee@gmail.com"
            className="text-white/60 hover:text-pink transition-all duration-200 hover:-translate-y-0.5"
            aria-label="Send Email"
          >
            <svg
              className="w-8 h-8"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3 8l7.89 5.26a2 2 0 002.22 0L22 8m-9 11h.01M21 16V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2h14a2 2 0 002-2z"
              />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
};