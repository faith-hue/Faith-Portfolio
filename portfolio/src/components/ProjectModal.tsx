import React, { useEffect, useState } from 'react';

export interface ProjectItem {
  id: number;
  title: string;
  category: string [];
  description: string;
  imageUrl: string;
  carouselImages?: string[];
  status?: 'Deployed' | 'In Progress' | 'Completed' | 'Under Maintenance';
  tasks?: string[]; // "What I Did"
  tools?: string[]; // "Tools Used"
  projectUrl?: string; // shows a "View Project" button
  testPlanUrl?: string; // shows a "Test Plan" button
}

export const serifItalic = 'italic font-normal [font-family:"Instrument_Serif",Georgia,serif]';

/* ---------- shared status badge (used by cards and modal) ---------- */

const statusStyles: Record<NonNullable<ProjectItem['status']>, { pill: string; dot: string }> = {
  Deployed: { pill: 'border-emerald-400/30 text-emerald-300', dot: 'bg-emerald-400' },
  'Under Maintenance': { pill: 'border-sky-400/30 text-sky-300', dot: 'bg-sky-400' },
  'In Progress': { pill: 'border-amber-400/30 text-amber-300', dot: 'bg-amber-400' },
  Completed: { pill: 'border-[#E20098]/40 text-[#F5C6EA]', dot: 'bg-[#E20098]' },
};

// export const StatusBadge: React.FC<{ status: NonNullable<ProjectItem['status']> }> = ({ status }) => {
//   const s = statusStyles[status];
//   return (
//     <span
//       className={`inline-flex items-center gap-1.5 rounded-full border bg-[#180313]/70 px-2.5 py-0.5 text-[11px] font-montserrat font-semibold tracking-wide backdrop-blur-md ${s.pill}`}
//     >
//       <span className={`h-1.5 w-1.5 rounded-full ${s.dot}`} />
//       {status}
//     </span>
//   );
// };

const label = 'text-sm font-outfit font-semibold tracking-wide text-pink uppercase';

/* ---------- modal ---------- */

interface ProjectModalProps {
  project: ProjectItem;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = project.carouselImages || [project.imageUrl];
  const activeMediaUrl = slides[currentSlide];
  const isVideo = activeMediaUrl.endsWith('.mp4');

  const nextSlide = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  // Esc closes, arrow keys change slides, page behind stops scrolling
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') setCurrentSlide((p) => (p + 1) % slides.length);
      if (e.key === 'ArrowLeft') setCurrentSlide((p) => (p - 1 + slides.length) % slides.length);
    };
    window.addEventListener('keydown', onKey);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [onClose, slides.length]);

  const arrowBtn =
    'absolute top-1/2 z-20 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#180313]/80 text-white shadow-md cursor-pointer transition-all duration-200 hover:border-[#E20098] hover:text-[#E20098] hover:shadow-[0_0_16px_rgba(226,0,152,0.45)] opacity-90 md:opacity-0 md:group-hover/slider:opacity-100 focus-visible:opacity-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#A855F7]';

  return (
    <div
      className="modal-fade fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} details`}
    >
      <style>{`
        @keyframes modalFade { from { opacity: 0; } to { opacity: 1; } }
        @keyframes modalPop { from { opacity: 0; transform: translateY(16px) scale(0.97); } to { opacity: 1; transform: translateY(0) scale(1); } }
        .modal-fade { animation: modalFade 0.2s ease-out both; }
        .modal-pop { animation: modalPop 0.3s cubic-bezier(0.2, 0.8, 0.2, 1) both; }
        @media (prefers-reduced-motion: reduce) { .modal-fade, .modal-pop { animation: none; } }
      `}</style>

      <div
        className="modal-pop relative grid max-h-[90vh] w-full max-w-5xl grid-cols-1 overflow-y-auto rounded-3xl border border-white/10 bg-gradient-to-br from-[#2a0624] to-[#180313] shadow-[0_30px_80px_rgba(226,0,152,0.2)] md:grid-cols-[1.05fr_1fr] md:max-h-none md:overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute right-4 top-4 z-30 cursor-pointer rounded-full border border-white/10 bg-[#180313]/70 p-2 text-white/60 transition-all duration-200 hover:border-[#E20098]/60 hover:text-[#E20098] hover:shadow-[0_0_14px_rgba(226,0,152,0.4)]"
        >
          <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {/* Left: media */}
        <div className="group/slider relative flex min-h-[300px] w-full items-center justify-center border-b border-white/10 bg-black/50 p-4 md:min-h-[520px] md:border-b-0 md:border-r">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(226,0,152,0.12)_0%,transparent_70%)]" />

          {isVideo ? (
            <video
              key={activeMediaUrl}
              src={activeMediaUrl}
              className="relative z-10 max-h-full max-w-full select-none rounded-xl object-contain drop-shadow-[0_10px_20px_rgba(0,0,0,0.5)]"
              autoPlay
              loop
              muted
              controls
              playsInline
            />
          ) : (
            <img
              src={activeMediaUrl}
              alt={`${project.title} slide ${currentSlide + 1}`}
              className="relative z-10 max-h-full max-w-full select-none object-contain drop-shadow-[0_10px_20px_rgba(0,0,0,0.5)]"
            />
          )}

          {slides.length > 1 && (
            <>
              <span className="absolute left-4 top-4 z-20 rounded-full border border-white/10 bg-[#180313]/70 px-3 py-1 text-[11px] font-montserrat font-semibold tracking-widest text-[#F5E1E6]/80 backdrop-blur-md">
                {currentSlide + 1} / {slides.length}
              </span>

              <button onClick={prevSlide} aria-label="Previous slide" className={`${arrowBtn} left-3`}>
                ←
              </button>
              <button onClick={nextSlide} aria-label="Next slide" className={`${arrowBtn} right-3`}>
                →
              </button>

              <div className="absolute bottom-4 z-20 flex gap-1.5 rounded-full border border-white/10 bg-[#180313]/60 px-3 py-1.5 backdrop-blur-md">
                {slides.map((_, index) => (
                  <button
                    key={index}
                    onClick={(e) => {
                      e.stopPropagation();
                      setCurrentSlide(index);
                    }}
                    aria-label={`Go to slide ${index + 1}`}
                    className={`h-1.5 cursor-pointer rounded-full transition-all duration-300 ${
                      index === currentSlide
                        ? 'w-5 bg-[#E20098] shadow-[0_0_8px_rgba(226,0,152,0.8)]'
                        : 'w-1.5 bg-white/30 hover:bg-white/60'
                    }`}
                  />
                ))}
              </div>
            </>
          )}
        </div>

        {/* Right: title, description, tasks, links, tools */}
        <div className="space-y-6 overflow-y-auto p-8 md:max-h-[620px]">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2 pr-10">
              {project.category.map((category) => (
                <span
                  key={category}
                  className="rounded-full border border-[#E20098]/30 bg-[#E20098]/10 px-3 py-1 text-[10px] font-outfit font-semibold uppercase tracking-wide text-[#F5C6EA]"
                >
                  {category}
                </span>
              ))}
            </div>
            <h3 className={`text-lg lg:text-3xl text-blush ${serifItalic}`}>{project.title}</h3>
            <div className="h-px w-full bg-gradient-to-r from-[#E20098]/50 via-white/10 to-transparent" />
            <p className="text-sm font-outfit leading-relaxed text-muted/90">{project.description}</p>
          </div>

          {project.tasks && project.tasks.length > 0 && (
            <div className="space-y-2.5">
              <p className={label}>What I Did</p>
              <ul className="space-y-2">
                {project.tasks.map((task) => (
                  <li key={task} className="flex gap-2.5 text-sm font-outfit leading-relaxed text-muted/90">
                    <span className="mt-0.5 text-xs text-muted/90">●</span>
                    <span>{task}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {(project.projectUrl || project.testPlanUrl) && (
            <div className="flex flex-wrap gap-3">
              {project.projectUrl && (
                <a
                  href={project.projectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-[#E20098]/30 bg-[#E20098]/10 backdrop-blur px-6 py-2 text-xs font-montserrat font-semibold tracking-wide 'border-white/25 text-blush bg-[#E20098]/10 hover:border-pink hover:text-blush 
                  hover:-translate-y-0.5 hover:shadow-[0_0_14px_rgba(168,85,247,0.45)"
                >
                  View Live Project 
                </a>
              )}
              {project.testPlanUrl && (
                <a
                  href={project.testPlanUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-[#E20098]/30 bg-[#E20098]/10 backdrop-blur px-6 py-2 text-xs font-montserrat font-semibold tracking-wide 'border-white/25 text-blush bg-[#E20098]/10 hover:border-pink hover:text-blush hover:-translate-y-0.5 hover:shadow-[0_0_14px_rgba(168,85,247,0.45)"
                >
                  Test Plan ↗
                </a>
              )}
            </div>
          )}

          {project.tools && project.tools.length > 0 && (
            <div className="space-y-2.5">
              <p className={label}>Tools & Technologies Used</p>
              <div className="flex flex-wrap gap-2">
                
                {project.tools.map((tool) => (
                  <span
                    key={tool}
                    className="rounded-full border border-white/25 bg-[#E20098]/10 px-3 py-1 text-xs font-montserrat font-medium tracking-wide text-blush"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};