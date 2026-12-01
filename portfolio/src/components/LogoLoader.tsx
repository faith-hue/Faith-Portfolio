import React, { useEffect, useState } from 'react';

interface LogoLoaderProps {
  isLoading: boolean;
  label?: string;
  onComplete?: () => void;
}

export const LogoLoader: React.FC<LogoLoaderProps> = ({
  isLoading,
  label = 'Wait a sec',
  onComplete,
}) => {
  const [shouldRender, setShouldRender] = useState(isLoading);
  const [animationKey, setAnimationKey] = useState(0);

  useEffect(() => {
    if (isLoading) {
      setShouldRender(true);
    } else {
      const timer = setTimeout(() => {
        setShouldRender(false);
        onComplete?.();
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [isLoading, onComplete]);

  useEffect(() => {
    if (!isLoading) return;
    const loopInterval = setInterval(() => {
      setAnimationKey((prev) => prev + 1);
    }, 2800);
    return () => clearInterval(loopInterval);
  }, [isLoading]);

  if (!shouldRender) return null;

  return (
   <div
        role="status"
        aria-live="polite"
        className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#12020E] transition-opacity duration-500 ${
            isLoading ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
>
      <style>{`
        @keyframes drawStroke {
          0% { stroke-dashoffset: 1000; }
          100% { stroke-dashoffset: 0; }
        }
        @keyframes popStar {
          0% { transform: scale(0) rotate(-30deg); opacity: 0; }
          70% { transform: scale(1.15) rotate(5deg); opacity: 1; }
          100% { transform: scale(1) rotate(0deg); opacity: 1; }
        }
        @keyframes pulseGlow {
          0%, 100% { opacity: 0.35; transform: scale(0.98); }
          50% { opacity: 0.7; transform: scale(1.03); }
        }
      `}</style>

      <div className="relative flex items-center justify-center">
        {/* Ambient pink backlight */}
        <div className="absolute h-64 w-64 rounded-full bg-[#310927] blur-3xl animate-[pulseGlow_2.4s_ease-in-out_infinite]" />

        {/* Circular Logo Badge */}
        <div className="relative flex h-56 w-56 items-center justify-center rounded-full bg-[#310927] shadow-[0_0_50px_rgba(226,0,152,0.25)] ">
          <svg
            key={animationKey}
            viewBox="0 0 400 400"
            className="h-48 w-48 overflow-visible"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <filter id="starShadow" x="-20%" y="-20%" width="140%" height="140%">
                <feDropShadow
                  dx="2"
                  dy="3"
                  stdDeviation="3"
                  floodColor="#1a0313"
                  floodOpacity="0.65"
                />
              </filter>
            </defs>

            {/* 1. Cursive 'F' Stem & Curl */}
            <path
              d="M 192 92 C 175 140, 152 215, 134 252 C 122 275, 92 268, 96 244 C 99 227, 118 228, 122 240"
              stroke="#E20098"
              strokeWidth="28"
              strokeLinecap="round"
              strokeLinejoin="round"
              pathLength={1000}
              strokeDasharray="1000"
              strokeDashoffset="1000"
              className="animate-[drawStroke_0.8s_cubic-bezier(0.65,0,0.35,1)_forwards]"
            />

            {/* 2. Cursive 'F' Top Curve */}
            <path
              d="M 96 168 C 72 142, 88 86, 155 86 C 208 86, 252 84, 282 78"
              stroke="#E20098"
              strokeWidth="28"
              strokeLinecap="round"
              strokeLinejoin="round"
              pathLength={1000}
              strokeDasharray="1000"
              strokeDashoffset="1000"
              className="animate-[drawStroke_0.65s_cubic-bezier(0.65,0,0.35,1)_0.35s_forwards]"
            />

            {/* 3. Cursive 'F' Crossbar */}
            <path
              d="M 126 178 L 195 174"
              stroke="#E20098"
              strokeWidth="26"
              strokeLinecap="round"
              pathLength={1000}
              strokeDasharray="1000"
              strokeDashoffset="1000"
              className="animate-[drawStroke_0.4s_cubic-bezier(0.65,0,0.35,1)_0.7s_forwards]"
            />

            {/* 4. Cursive 'y' Loop & Tail */}
            <path
              d="M 218 192 C 204 185, 206 146, 238 146 C 266 146, 266 184, 262 214 C 258 242, 272 256, 292 252 C 314 247, 326 212, 330 162 L 314 276 C 304 334, 250 348, 212 316 L 194 296"
              stroke="#E20098"
              strokeWidth="27"
              strokeLinecap="round"
              strokeLinejoin="round"
              pathLength={1000}
              strokeDasharray="1000"
              strokeDashoffset="1000"
              className="animate-[drawStroke_1.1s_cubic-bezier(0.65,0,0.35,1)_0.85s_forwards]"
            />

            {/* 5. Four-Point Star */}
            <g
              style={{ transformOrigin: '188px 282px' }}
              className="opacity-0 animate-[popStar_0.45s_cubic-bezier(0.34,1.56,0.64,1)_1.75s_forwards]"
              filter="url(#starShadow)"
            >
              <path
                d="M 192 246 L 201 273 L 228 282 L 201 291 L 192 318 L 183 291 L 156 282 L 183 273 Z"
                fill="#E20098"
              />
            </g>
          </svg>
        </div>
      </div>

      {label && (
        <div className="mt-8 flex items-center gap-1.5 text-sm font-medium font-outfit tracking-wide text-pink ">
          <span>{label}</span>
          <span className="inline-flex gap-1">
            <span className="h-1 w-1 rounded-full bg-pink animate-bounce [animation-delay:-0.3s]" />
            <span className="h-1 w-1 rounded-full bg-pink animate-bounce [animation-delay:-0.15s]" />
            <span className="h-1 w-1 rounded-full bg-pink animate-bounce" />
          </span>
        </div>
      )}
    </div>
  );
};