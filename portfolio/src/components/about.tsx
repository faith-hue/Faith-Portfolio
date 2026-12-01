import React from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal'; // Import custom trigger hook
import { IdCard } from './IdCard'; // Import the ID card component
import { SkillsTabs } from './SkillsTabs'; // Import the SkillsTabs component

export const About: React.FC = () => {
  useScrollReveal(); // Initialize the intersection listener coordinates

  const tools = [
    'HTML', 'CSS', 'Tailwind CSS', 'React', 'TypeScript', 
    'Next.js', 'WordPress', 'Elementor', 'Canva', 'Figma', 'Adobe XD'
  ];

  const qaSkills = [
    'Manual Software Testing',
    'Functional Testing',
    'Regression Testing',
    'Integration Testing',
    'User Acceptance Testing (UAT)',
    'Non-Functional Testing',
    'Performance Testing',
    'Cross-Browser Testing',
    'Responsive Testing',
    'Bug Verification',
    'Defect Tracking',
    'Test Execution'
  ];

  const education = [
    {
      role: 'Bachelor of Science in Computer Science',
      institution: 'University of Makati',
      duration: 'Aug 2022 - Aug 2026',
      details: 'Specializing in Application Development. Actively working on academic research, software projects, and automated system optimizations.'
    }
  ];

  const experience = [
    {
      role: 'Software Developer Intern',
      institution: 'ORTADEL Technologies Corporation',
      duration: 'Feb 2026 – May 2026',
      details: 'Designed high-fidelity Figma prototypes for HRIS modules and collaborated with developers in Agile workflows to support efficient feature implementation and delivery. Conducted UI/functional validation against design specifications and investigated, documented, and resolved post-deployment defects to improve application quality and stability.'
    },
    {
      role: 'WordPress Website Developer',
      institution: 'University of Makati - Institute of Arts and Design (IAD)',
      duration: 'Aug 2025 - May 2026',
      details: 'Designed and developed a responsive WordPress website, enhancing usability, accessibility, and visual consistency across user-facing pages. Conducted website testing, maintenance, and iterative improvements based on stakeholder feedback, while preparing handover documentation to support knowledge transfer and ongoing website management.'
    }
  ];

      const serifItalic = 'italic font-normal [font-family:"Instrument_Serif",Georgia,serif]';

  return (
    <div className="w-full min-h-screen bg-[#180313] text-blush px-6 pb-16 sm:px-12 lg:px-20 flex items-center">
      <div className="max-w-6xl mx-auto w-full space-y-16">
        
        {/* Section Heading (Slides down immediately) */}
      {/* Section Heading + ID card */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center reveal-element">
        <div className="space-y-4 order-2 lg:order-1">
          <p className={` text-blush text-lg lg:text-xl lg:pt-15 font-bricolage tracking-widest`}>
            About <span className="font-bricolage font-bold text-pink">Me</span>
          </p>
          <h2 className={`text-blush text-xl lg:text-4xl ${serifItalic} max-w-xl tracking-tight`}>
             I'm a <span className="text-pink ">Software QA Professional</span> who shifts the question from "Does it work?" to "What if it doesn't?"
          </h2>
          <h3 className="text-muted/90 text-sm lg:text-lg leading-relaxed max-w-xl tracking-wide font-outfit font-100">
            Because quality assurance isn't just about finding bugs. It's about uncovering potential issues early, anticipating what could go wrong,
            and preventing defects before they ever reach the people who matter most: <span className="text-pink font-bold">the users.</span>
          </h3>
        </div>
        <div className="order-1 lg:order-2">
            <IdCard photoSrc="images/Faith2.JPG" />
        </div>
      </div>

        {/* Timelines Layout Grid (Slides down with a 150ms delay) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 border-t border-white/5 pt-12 reveal-element delay-150">
          
          {/* Work Experience Column */}
          <div className="space-y-8">
            <h3 className="text-xl lg:text-2xl font-bricolage font-bold tracking-tight text-pink">
              Experience
            </h3>
            <div className="relative border-l border-white/10 pl-6 space-y-8 ml-2">
              {experience.map((exp, idx) => (
                <div key={idx} className="relative group">
                  <div className="absolute -left-[31px] top-1.5 w-3 h-3 rounded-full bg-white/20 border border-[#1A102F] group-hover:bg-pink group-hover:scale-125 transition-all duration-200 shadow-[0_0_8px_rgba(168,85,247,0)] group-hover:shadow-[0_0_8px_rgba(168,85,247,0.6)]" />
                  
                  <div className="space-y-1.5 font-outfit">
                    <span className="text-xs font-semibold tracking-wider uppercase text-muted">
                      {exp.duration}
                    </span>
                    <h4 className="text-lg lg:text-xl font-outfit font-bold tracking-wider text-muted group-hover:text-pink transition-colors duration-200">
                      {exp.role}
                    </h4>
                    <p className="text-base lg:text-lg font-outfit font-medium text-muted tracking-wide">
                      {exp.institution}
                    </p>
                    <p className="text-sm lg:text-md text-muted/90 tracking-wide font-normal leading-relaxed pt-1">
                      {exp.details}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Education Column */}
          <div className="space-y-8 ">
            <h3 className="text-xl lg:text-2xl font-outfit font-bold tracking-tight text-pink">
              Education
            </h3>
            <div className="relative border-l border-white/10 pl-6 space-y-8 ml-2">
              {education.map((edu, idx) => (
                <div key={idx} className="relative group">
                  <div className="absolute -left-[31px] top-1.5 w-3 h-3 rounded-full bg-white/20 border border-[#1A102F] group-hover:bg-pink group-hover:scale-125 transition-all duration-200 shadow-[0_0_8px_rgba(168,85,247,0)] group-hover:shadow-[0_0_8px_rgba(168,85,247,0.6)]" />
                  
                  <div className="space-y-1.5">
                    <span className="text-xs font-outfit font-semibold tracking-wide uppercase text-muted">
                      {edu.duration}
                    </span>
                    <h4 className="text-lg lg:text-xl font-bold tracking-wider text-blush group-hover:text-pink transition-colors duration-200">
                      {edu.role}
                    </h4>
                    <p className="text-base lg:text-lg font-outfit font-medium text-muted">
                      {edu.institution}
                    </p>
                    <p className="text-sm lg:text-md text-muted/90 tracking-wide font-normal leading-relaxed pt-1">
                      {edu.details}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};