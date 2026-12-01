import React, { useState } from 'react';
import { CertificationModal } from './CertificationModal';
import type { CertificationItem } from './CertificationModal';
import { useScrollReveal } from '../hooks/useScrollReveal';

// how many panels show at once; navigation appears when there are more certificates than this
const VISIBLE_PANELS = 4;

export const Certificates: React.FC = () => {
  const [selectedCert, setSelectedCert] = useState<CertificationItem | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [startIndex, setStartIndex] = useState(0);

  useScrollReveal();

  const certData: CertificationItem[] = [
    {
      id: 1,
      issuer: 'Pearson',
      title: 'IT Specialist - Database',
      date: 'December 2025',
      imageUrl: 'images/Database Certification_Del Rosario.png',
      description:
        'Demonstrated foundational knowledge of relational database design and querying using SQL-based systems such as MySQL, Microsoft SQL Server, and Oracle.',
      skills: ['Core Database Concepts', 'SQL', 'Database Administration', 'Data Manipulation'],
    },
    {
      id: 2,
      issuer: 'Microsoft',
      title: 'Software Testing Fundamentals and Methodologies',
      date: 'November 2026',
      imageUrl: 'images/Software Testing Fundamentals and Methodologies.jpg',
      description:
        'Learned the fundamentals of software testing, including test planning, execution, and analysis using various testing methodologies.',
      skills: [
        'Software Quality Assurance',
        'Acceptance Testing',
        'Behavior-Driven Development',
        'Functional Testing',
        'User Acceptance Testing (UAT)',
        'Test Planning',
      ],
    },
    {
      id: 3,
      issuer: 'Microsoft',
      title: 'Automation, Advanced Testing, and AI',
      date: 'November 2026',
      imageUrl: 'images/Automation, Advanced Testing, and AI.jpeg',
      description:
        'Explored advanced software testing techniques and the integration of AI in testing processes.',
      skills: [
        'Automated Testing',
        'API Testing',
        'Performance Testing',
        'Playwright',
        'Postman',
        'JMeter',
        'Zephyr',
        'AI in Testing',
      ],
    },
    {
      id: 4,
      issuer: 'IBM',
      title: 'Project Management Fundamentals',
      date: 'November 2026',
      imageUrl: 'images/Project Management Certification_Del Rosario.png',
      description:
        'Gained understanding of project management principles, including planning, execution, monitoring, and closure of projects.',
      skills: [
        'Project Management Life Cycle',
        'Project Management',
        'Stakeholder Management',
        'Agile Methodologies',
      ],
    },
  ];

  const hasNav = certData.length > VISIBLE_PANELS;
  const visibleCerts = certData.slice(startIndex, startIndex + VISIBLE_PANELS);

  // wraps around at both ends and slides the visible panels to keep the active one in view
  const goTo = (index: number) => {
    const next = (index + certData.length) % certData.length;
    setActiveIndex(next);
    setStartIndex((start) => {
      if (next < start) return next;
      if (next >= start + VISIBLE_PANELS) return next - VISIBLE_PANELS + 1;
      return start;
    });
  };

  const navBtn =
    'flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/20 text-white/70 transition-all duration-200 hover:border-[#E20098] hover:text-[#E20098] hover:shadow-[0_0_12px_rgba(226,0,152,0.45)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#E20098]';

  const serifItalic = 'italic font-normal [font-family:"Instrument_Serif",Georgia,serif]';

  return (
    <div className="w-full min-h-screen bg-[radial-gradient(ellipse_at_top,#180313_30%,#2a0624_70%)] text-white px-6 sm:px-12 lg:px-20 py-15 flex items-center relative">
      <div className="max-w-6xl mx-auto w-full space-y-12">
        {/* Section Heading */}
        <div className="space-y-2 reveal-element">
          <p className="text-blush text-lg lg:text-xl font-bricolage tracking-widest">
            Certificates <span className="font-bricolage font-bold text-pink">Earned</span>
          </p>
          <h2 className="text-2xl lg:text-4xl font-outfit font-bold max-w-xl text-blush tracking-tight">
            Credentials <span className="text-pink">I have</span>
          </h2>
          <p className="text-sm lg:text-lg font-outfit text-muted/90 tracking-wide">
            These credentials validate my expertise and dedication to delivering high-quality work in
            the field of software quality assurance.
          </p>
        </div>

        {/* Expanding carousel: stacked on phones, side by side from md up */}
        <div className="flex h-[760px] flex-col gap-3 pt-4 md:h-[580px] md:flex-row md:gap-4 reveal-element delay-150">
          {visibleCerts.map((cert, position) => {
            const index = startIndex + position;
            const isActive = index === activeIndex;

            return (
              <button
                key={cert.id}
                type="button"
                // mouse: hover expands. Touch: first tap expands. Clicking the open panel shows the certificate
                // onPointerEnter={(e) => {
                //   if (e.pointerType === 'mouse') setActiveIndex(index);
                // }}
                onFocus={(e) => {
                  if (e.currentTarget.matches(':focus-visible')) setActiveIndex(index);
                }}
                onClick={() => (isActive ? setSelectedCert(cert) : setActiveIndex(index))}
                aria-label={isActive ? `View certificate: ${cert.title}` : `Show ${cert.title}`}
                aria-expanded={isActive}
                className={`group relative min-h-0 min-w-0 basis-0 cursor-pointer select-none overflow-hidden rounded-3xl border bg-[#1C0716] text-left transition-[flex-grow,border-color,box-shadow] duration-500 ease-out hover:border-pink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E20098] motion-reduce:transition-none ${
                  isActive
                    ? 'grow-[5] border-[#E20098]/60 shadow-[0_0_36px_rgba(226,0,152,0.35)]'
                    : 'grow border-white/10'
                }`}
              >
                {isActive ? (
                  <span className="absolute inset-0 flex flex-col">
                    {/* certificate image, fading into the card body */}
                    <span className="relative block min-h-0 flex-1 overflow-hidden">
                      <img
                        src={cert.imageUrl}
                        alt=""
                        className="absolute inset-0 h-full w-full object-cover object-top"
                      />
                      <span
                        className="absolute inset-0"
                        style={{
                          background:
                            'linear-gradient(to top, #1C0716, rgba(28,7,22,0.7) 22%, rgba(28,7,22,0) 55%)',
                        }}
                      />
                    </span>

                    <span className="relative -mt-10 flex shrink-0 flex-col items-start px-5 pb-5 md:px-8 md:pb-7">
                      <span
                        className={`line-clamp-2 text-xl lg:text-3xl leading-snug text-blush ${serifItalic}`}
                      >
                        {cert.title}
                      </span>
                      <span className="mt-2 block text-xs font-outfit font-semibold uppercase tracking-widest text-pink">
                        {cert.issuer} · {cert.date}
                      </span>
                      <span className="mt-4 text-xs font-outfit text-blush inline-flex shrink-0 items-center gap-2 rounded-full border border-[#E20098] bg-[#E20098]/10 px-6 py-2.5 transition-all duration-200 hover:bg-[#E20098] hover:text-white hover:shadow-[0_0_20px_rgba(226,0,152,0.55)]">
                        View Certificate <span aria-hidden="true">→</span>
                      </span>

                      {/* skills pinned to the bottom */}
                      <span className="flex flex-wrap items-center gap-x-3 gap-y-1 pt-4 md:pt-8 text-xs font-outfit font-medium text-[#F5E1E6]/70 md:text-sm">
                        {cert.skills.slice(0, 3).map((skill, i) => (
                          <React.Fragment key={skill}>
                            {i > 0 && <span aria-hidden="true">•</span>}
                            <span>{skill}</span>
                          </React.Fragment>
                        ))}
                        {cert.skills.length > 3 && (
                          <span className="text-[#F5E1E6]/45">+{cert.skills.length - 3}</span>
                        )}
                      </span>
                    </span>
                  </span>
                ) : (
                  <>
                    <img
                      src={cert.imageUrl}
                      alt=""
                      className="absolute inset-0 h-full w-full object-cover object-center"
                    />
                    {/* shading so the issuer name stays readable on light certificates */}
                    <span
                      className="absolute inset-0"
                      style={{
                        background:
                          'linear-gradient(to top, #1C0716, rgba(28,7,22,0.65) 50%, rgba(28,7,22,0.35))',
                      }}
                    />
                    <span className="absolute inset-0 flex items-center justify-center text-base font-bold tracking-tight text-white md:items-end md:pb-7">
                      {cert.issuer}
                    </span>
                  </>
                )}
              </button>
            );
          })}
        </div>

        {/* Navigation */}
        {hasNav && (
          <div className="flex items-center justify-center gap-5">
            <button
              type="button"
              onClick={() => goTo(activeIndex - 1)}
              aria-label="Previous certificate"
              className={navBtn}
            >
              ←
            </button>
            <div className="flex flex-wrap justify-center gap-2">
              {certData.map((cert, index) => (
                <button
                  key={cert.id}
                  type="button"
                  onClick={() => goTo(index)}
                  aria-label={`Go to ${cert.title}`}
                  aria-current={index === activeIndex}
                  className={`h-2 cursor-pointer rounded-full transition-all duration-300 ${
                    index === activeIndex ? 'w-6 bg-pink' : 'w-2 bg-white/30 hover:bg-white/60'
                  }`}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={() => goTo(activeIndex + 1)}
              aria-label="Next certificate"
              className={navBtn}
            >
              →
            </button>
          </div>
        )}
      </div>

      {/* Conditionally mount the modal */}
      {selectedCert && (
        <CertificationModal cert={selectedCert} onClose={() => setSelectedCert(null)} />
      )}
    </div>
  );
};