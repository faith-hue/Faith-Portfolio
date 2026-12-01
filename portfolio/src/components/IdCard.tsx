import React from 'react';

type IdCardProps = {
  photoSrc: string;
  name?: string;
};

export const IdCard: React.FC<IdCardProps> = ({ photoSrc, name = 'Faith' }) => (
  <div className="relative mx-auto w-[240px] sm:w-[280px] select-none">
    <style>{`
      @keyframes idSwing { 0%,100% { transform: rotate(-2deg); } 50% { transform: rotate(2deg); } }
      @keyframes idSwingHover { 0%,100% { transform: rotate(-7deg); } 50% { transform: rotate(7deg); } }
      .id-swing { transform-origin: top center; animation: idSwing 5s ease-in-out infinite; }
      .id-swing:hover { animation: idSwingHover 1.6s ease-in-out infinite; }
      @media (prefers-reduced-motion: reduce) { .id-swing, .id-swing:hover { animation: none; } }
    `}</style>

    <div className="id-swing flex flex-col items-center cursor-pointer">
      {/* Lanyard strap */}
      <div className="h-28 w-7 bg-gradient-to-b from-[#1C0417] to-[#E1C8DC] shadow-md" />

      {/* Metal clip */}
      <div className="relative z-10 -mb-4 flex h-10 w-8 items-center justify-center rounded-md border border-gray-500 bg-gradient-to-b from-gray-100 to-gray-400 shadow">
        <div className="h-2.5 w-2.5 rounded-full bg-[#2a0a22] border border-gray-500" />
      </div>

      {/* Clear plastic badge holder */}
      <div className="relative w-full rounded-2xl border border-white/40 bg-white/15 p-3 pt-6 backdrop-blur-sm shadow-[0_24px_50px_rgba(0,0,0,0.55)]">
        {/* Slot */}
        <div className="mx-auto mb-3 h-2 w-16 rounded-full border border-white/30 bg-black/40" />

        {/* Photo */}
        <img
          src={photoSrc}
          alt={`${name}'s portrait`}
          className="aspect-[4/5] w-full rounded-lg border-4 border-white/90 object-cover"
        />

        {/* Plastic glare */}
        <div className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-br from-white/35 via-transparent to-transparent" />

        {/* "Hello my name is" sticker */}
        <div className="absolute -bottom-5 -right-5 w-28 rotate-6 overflow-hidden rounded-md bg-white shadow-lg">
          <div className="bg-[#E20098] py-1 text-center text-[10px] font-black tracking-widest text-white">
            HELLO
          </div>
          <div className="pt-1 text-center text-[9px] uppercase tracking-wide text-[#E20098]">
            My Name Is
          </div>
          <div className="px-2 pb-2 text-center text-lg font-bold text-black">{name}</div>
        </div>
      </div>
    </div>
  </div>
);
