import React from 'react';
import { SkillsTabs } from './SkillsTabs';
import { useScrollReveal } from '../hooks/useScrollReveal';

export const Skills: React.FC = () => {
  useScrollReveal();

  return (
    <div className="w-full bg-[#180313] text-white px-6 sm:px-12 lg:px-20 py-15">
      <div className="max-w-6xl mx-auto w-full space-y-8">
        <div className="space-y-2 reveal-element">
          <p className="text-blush text-lg lg:text-xl font-bricolage tracking-widest">
            Skills And <span className="font-bricolage font-bold text-pink">Tools</span>
          </p>
          <h2 className="text-2xl lg:text-4xl font-outfit font-bold max-w-xl text-blush tracking-tight">
            My Technical Skills <span className="text-pink">& Tools</span>
          </h2>
          <p className="text-sm lg:text-lg font-outfit text-muted/90 tracking-wide">
            Software QA is my focus, but I also have a strong foundation in UI/UX design and
            frontend development.
          </p>
        </div>

        <div className="reveal-element delay-150">
          <SkillsTabs />
        </div>
      </div>
    </div>
  );
};