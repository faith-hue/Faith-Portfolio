import React from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';

/* =========================================================
   EDIT HERE: text, links and gradient
   ========================================================= */

const content = {
  eyebrow: 'Open to opportunities',
  // each line is a list of parts; `accent: true` makes a part italic and colored
  headline: [
    [{ text: 'Building' }],
    [{ text: 'quality', accent: true }, { text: ' into' }],
    [{ text: 'every detail.', accent: true }],
  ] as { text: string; accent?: boolean }[][],
  logo: (
    <img
      src="images/Logo1.png"
      alt="Faith Ysabelle Del Rosario"
      className="h-10 w-10 shrink-0 object-contain"
    />
  ),
};

type IconName = 'code' | 'work' | 'design' | 'mail';

// replace the placeholder values with your own
const links: { label: string; text: string; href: string; icon: IconName }[] = [
  {
    label: 'LinkedIn',
    text: 'linkedin.com/in/faith-ysabelle-del-rosario',
    href: 'https://www.linkedin.com/in/faith-ysabelle-del-rosario/',
    icon: 'work',
  },
  {
    label: 'GitHub',
    text: 'github.com/faith-hue',
    href: 'https://github.com/faith-hue',
    icon: 'code',
  },
  {
    label: 'Email',
    text: 'faithysabelleee@gmail.com',
    href: 'mailto:faithysabelleee@gmail.com',
    icon: 'mail',
  },
];

const linkDelays = ['delay-75', 'delay-150', 'delay-300'];

const theme = {
  background: '#12020E',
  accent: '#E20098', // eyebrow, italic words, card labels
  speed: 1, // 2 = twice as fast, 0.5 = half speed
  grain: 0, // 0 turns the noise texture off
  // moving color blobs: position and size are percentages of the section
  blobs: [
    { color: '#0a020a', x: -10, y: -25, size: 65, seconds: 18 },
    { color: '#E20098', x: 30, y: 15, size: 50, seconds: 14 },
    { color: '#8E1450', x: 60, y: 55, size: 60, seconds: 20 },
    { color: '#F5A6DC', x: 80, y: 45, size: 35, seconds: 16 },
  ],
};

/* ========================================================= */

const iconPaths: Record<IconName, React.ReactNode> = {
  code: <path d="m8 7-5 5 5 5M16 7l5 5-5 5" />,
  work: (
    <>
      <rect x="3" y="7" width="18" height="13" rx="2" />
      <path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18" />
    </>
  ),
  design: <path d="m4 20 4-1L19 8a2.1 2.1 0 0 0-3-3L5 16l-1 4ZM14 7l3 3" />,
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </>
  ),
};

const Icon: React.FC<{ children: React.ReactNode; className?: string }> = ({
  children,
  className = 'h-5 w-5',
}) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    {children}
  </svg>
);

const noise = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`;

// open web links in a new tab, but not mailto links
const externalProps = (href: string) =>
  href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {};

export const Contact: React.FC = () => {
  useScrollReveal();

  return (
    <section
      id="contact"
      className="relative isolate flex min-h-screen w-full flex-col overflow-hidden px-6 pt-24 text-white sm:px-12 lg:px-20"
      style={{ backgroundColor: theme.background }}
    >
      <style>{`
        @keyframes blobDrift {
          0%   { transform: translate(0, 0) scale(1); }
          33%  { transform: translate(30%, 18%) scale(1.2); }
          66%  { transform: translate(-20%, 28%) scale(0.85); }
          100% { transform: translate(15%, -22%) scale(1.1); }
        }
        .contact-blob { animation: blobDrift ease-in-out infinite alternate; will-change: transform; }
        @media (prefers-reduced-motion: reduce) { .contact-blob { animation: none; } }
      `}</style>

      {/* Moving gradient */}
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        {theme.blobs.map((blob, i) => (
          <div
            key={i}
            className="contact-blob absolute aspect-square rounded-full"
            style={{
              left: `${blob.x}%`,
              top: `${blob.y}%`,
              width: `${blob.size}%`,
              minWidth: 320,
              background: `radial-gradient(circle, ${blob.color} 0%, transparent 68%)`,
              animationDuration: `${blob.seconds / theme.speed}s`,
              animationDelay: `${-i * 3}s`,
            }}
          />
        ))}
        <div
          className="absolute inset-0 mix-blend-overlay"
          style={{ backgroundImage: noise, opacity: theme.grain }}
        />
      </div>

      {/* Contact section */}
      <div className="mx-auto grid w-full max-w-7xl flex-1 items-center gap-12 pb-16 lg:grid-cols-2">
        <div className="reveal-element">
          <p
            className="text-xs font-outfit font-bold uppercase tracking-[0.35em] sm:text-sm"
            style={{ color: theme.accent }}
          >
            {content.eyebrow}
          </p>
          <h2 className="mt-6 text-4xl font-outfit font-bold leading-[1.05] tracking-tight sm:text-7xl xl:text-8xl">
            {content.headline.map((line, i) => (
              <span key={i} className="block">
                {line.map((part, j) =>
                  part.accent ? (
                    <em key={j} className="font-serif font-normal" style={{ color: theme.accent }}>
                      {part.text}
                    </em>
                  ) : (
                    <React.Fragment key={j}>{part.text}</React.Fragment>
                  )
                )}
              </span>
            ))}
          </h2>
        </div>

        <ul className="w-full max-w-2xl space-y-4 lg:justify-self-end">
          {links.map((link, i) => (
            <li key={link.label} className={`reveal-element ${linkDelays[i] ?? 'delay-150'}`}>
              <a
                href={link.href}
                {...externalProps(link.href)}
                className="group flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/5 px-6 py-5 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-[#E20098]/70 hover:bg-white/10 hover:shadow-[0_12px_30px_rgba(226,0,152,0.3)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#E20098] sm:px-8 sm:py-6"
              >
                <span className="min-w-0">
                  <span
                    className="block text-xs font-outfit font-medium uppercase tracking-widest"
                    style={{ color: theme.accent }}
                  >
                    {link.label}
                  </span>
                  <span className="mt-1 block break-words text-base font-outfit font-medium sm:text-xl">
                    {link.text}
                  </span>
                </span>
                <span className="shrink-0 text-muted/90 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-white">
                  <Icon>
                    <path d="M7 17 17 7M8 7h9v9" />
                  </Icon>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>

      {/* Footer */}
      <footer className="mx-auto grid w-full max-w-7xl items-center justify-items-center gap-6 border-t border-white/15 py-10 sm:grid-cols-3 reveal-element delay-300">
        <span className="text-lg font-outfit font-bold sm:justify-self-start">
          {content.logo}
        </span>

        <nav className="flex items-center gap-6" aria-label="Social links">
          <a
            href="https://github.com/faith-hue"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white/60 transition-all duration-200 hover:-translate-y-0.5 hover:text-[#FF5CC0]"
            aria-label="GitHub Profile"
          >
            <svg className="h-7 w-7" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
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
            className="text-white/60 transition-all duration-200 hover:-translate-y-0.5 hover:text-[#FF5CC0]"
            aria-label="LinkedIn Profile"
          >
            <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
            </svg>
          </a>

          <a
            href="mailto:faithysabelleee@gmail.com"
            className="text-white/60 transition-all duration-200 hover:-translate-y-0.5 hover:text-[#FF5CC0]"
            aria-label="Send Email"
          >
            <svg
              className="h-7 w-7"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3 8l7.89 5.26a2 2 0 002.22 0L22 8m-9 11h.01M21 16V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2h14a2 2 0 002-2z"
              />
            </svg>
          </a>
        </nav>

        <div className="flex items-center gap-5 sm:justify-self-end">
          <span className="text-xs font-outfit font-semibold tracking-[0.25em] text-white/50">
            © {new Date().getFullYear()}
          </span>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Back to top"
            className="flex h-12 w-12 cursor-pointer items-center justify-center rounded-full bg-[#E20098] text-white transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_0_22px_rgba(226,0,152,0.7)]"
          >
            <Icon>
              <path d="M12 19V5M6 11l6-6 6 6" />
            </Icon>
          </button>
        </div>
      </footer>
    </section>
  );
};