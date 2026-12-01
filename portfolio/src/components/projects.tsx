import React, { useEffect, useRef, useState } from 'react';
import { ProjectModal, serifItalic, type ProjectItem } from './ProjectModal';
import { useScrollReveal } from '../hooks/useScrollReveal';

/*
  Each project can have:
    tasks        -> "What I Did" list in the modal
    tools        -> "Tools Used" chips (first 3 also show on the card)
    projectUrl   -> optional "View Project" button in the modal
    testPlanUrl  -> optional "Test Plan" button in the modal (e.g. '/docs/my-test-plan.pdf')
*/
const projectData: ProjectItem[] = [
  {
    id: 1,
    title: 'Institute of Arts and Design Website',
    category: ['Web Development', 'UI/UX Design'],
    description:
      'A website that showcases the creative works and academic offerings of the Institute of Arts and Design, providing an engaging platform for students, faculty, and visitors to explore the vibrant world of art and design education.',
    imageUrl: 'images/iad.png',
    carouselImages: ['videos/iad_preview.mp4'],
    status: 'Under Maintenance',
    tasks: [
      'Designed and built a responsive WordPress website',
      'Improved usability, accessibility, and visual consistency across pages',
      'Prepared handover documentation for ongoing site management',
    ],
    tools: ['WordPress', 'Figma'],
  },
  {
    id: 2,
    title: 'UMak Educational Foundation Website',
    category: ['Web Development', 'UI/UX Design'],
    description:
      "A website to showcase the educational initiatives and community outreach programs of the UMak Educational Foundation, providing a platform for stakeholders to engage with the organization's mission and impact.",
    imageUrl: 'images/umedfi.png',
    projectUrl: 'https://umedfi.org/',
    tasks: [
      'Designed the website layout and visuals using Figma',
      'Developed and deployed the live site in WordPress',
    ],
    tools: ['WordPress', 'Figma', 'Adobe Illustrator'],
  },
  {
    id: 3,
    title: 'HeronWellnest',
    category: ['Software Quality Assurance', 'Frontend Development'],
    description:
      'A gamified student mental well-being web-application designed to provide a supportive and accessible platform for students to manage their mental health, offering resources, self-assessment tools, and connections to counseling services in a user-friendly interface.',
    imageUrl: 'images/heronwellnest.png',
    carouselImages: [
      'images/loginheron.png',
      'images/herondashboard.png',
      'images/boey.png',
      'images/flipandfeel.png',
      'images/flipandfeelq.png',
      'images/mindmirror.png',
    ],
    status: 'Completed',
    // testPlanUrl: '/docs/heronwellnest-test-plan.pdf',
    tasks: [
      'Participated in UI/UX design and frontend development of Admin Panel',
      'Created QA documentation, including test plans, 60+ test cases, execution records, and defect reports.',
      'Performed functional, performance, and compatibility testing using JMeter and BrowserStack, achieving 0% error rates across 30–100 concurrent users.',
      'Documented and verified defects, conducted regression testing, and collaborated with developers to validate fixes.',
    ],
    tools: ['JMeter', 'BrowserStack', 'React', 'TypeScript', 'Tailwind CSS'],
  },
  {
    id: 4,
    title: 'JotterPal',
    category: ['Software Quality Assurance', 'UI/UX Design', 'Frontend Development'],
    description:
      'A task and note management application to help users capture and organize their tasks, thoughts, and ideas in a simple and intuitive way.',
    imageUrl: 'images/jotterpal.png',
    carouselImages: [
      'images/Slide 1.png',
      'images/Slide 2.png',
      'images/Slide 3.png',
      'images/Create Account Screen 1.png',
      'images/Login Screen.png',
      'images/Home.png',
      'images/Tasks Screen(On-going).png',
      'images/Create Task Screen.png',
      'images/Folder List (Create Folder).png',
      'images/Add Image.png',
      'images/Profile (1).png',
      'images/Notification.png',
    ],
    status: 'Completed',
    tasks: [
      'Designed the app screens and user flows using Figma', // TODO: confirm
      'Developed task, note, and folder management features', // TODO: confirm
      'Prepared SDLC/STLC documentation, including software requirements, workflow diagrams, and test artifacts.',
      'Designed and executed 40+ manual functional test cases and conducted smoke and regression testing to identify defects and validate application functionality.',
    ],
    tools: ['Figma', 'Kotlin', 'Android Studio'],
  },
  {
    id: 5,
    title: 'Bookify',
    category: ['Frontend Development', 'Software Quality Assurance'],
    description:
      'A desktop application to help users manage their book collections, track reading progress, and discover new books based on their interests.',
    imageUrl: 'images/Bookify.png',
    carouselImages: [
      'images/Log in.png',
      'images/Dashboard.png',
      'images/Books.png',
      'images/Student Borrowers.png',
      'images/Teacher Borrowers.png',
      'images/Issue Book.png',
    ],
    status: 'Completed',
    tasks: [
      'Developed a desktop application using C# and Visual Studio while executing functional test cases to improve application reliability before deployment.', // TODO: confirm
      'Executed functional test cases, documented defects and testing results, and tracked project milestones, improving software quality before deployment.', // TODO: confirm
    ],
    tools: ['Figma', 'C#', 'Visual Studio'], // TODO: confirm
  },
];

const lifts = [0, 24, 0, 24, 0]; // staggered height on wide screens (px)

export const Projects: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useScrollReveal();

  // Cards reveal when entering the viewport and reset when scrolled out (up or down)
  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;

    const cards = Array.from(grid.querySelectorAll<HTMLElement>('.proj-wrap'));
    if (!cards.length) return;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const el = entry.target as HTMLElement;
          const idx = Number(el.dataset.index ?? 0);
          if (entry.isIntersecting) {
            el.style.transitionDelay = `${idx * 130}ms`;
            el.classList.add('proj-in');
          } else {
            el.style.transitionDelay = '0ms';
            el.classList.remove('proj-in');
          }
        });
      },
      {
        root: null,
        rootMargin: '-8% 0px -8% 0px',
        threshold: 0.05,
      }
    );

    cards.forEach((card) => io.observe(card));
    return () => io.disconnect();
  }, []);

  return (
    <div className="relative flex w-full min-h-screen items-center bg-[radial-gradient(ellipse_at_top,#2a0624_0%,#180313_70%)] px-6 sm:px-12 lg:px-15 py-15 text-white">
      <style>{`
        /* bidirectional scroll reveal */
        .proj-wrap {
          opacity: 0;
          transform: translateY(60px) scale(0.94);
          transition: opacity 0.7s cubic-bezier(0.2, 0.8, 0.2, 1),
                      transform 0.85s cubic-bezier(0.2, 0.8, 0.2, 1);
          will-change: transform, opacity;
        }
        .proj-wrap.proj-in {
          opacity: 1;
          transform: none;
        }

        /* tilt + hover (same behaviour as the How I Test cards) */
        .proj-card {
          transform: rotate(var(--rot));
          transition: transform 0.35s cubic-bezier(0.2, 0.8, 0.2, 1),
                      box-shadow 0.3s,
                      border-color 0.3s;
          will-change: transform;
        }
        @media (min-width: 1024px) {
          .proj-card {
            transform: rotate(var(--rot)) translateY(var(--lift));
          }
        }
        .proj-wrap:hover .proj-card,
        .proj-wrap:focus-within .proj-card {
          transform: rotate(0deg) translateY(-10px) scale(1.06);
          border-color: rgba(226, 0, 152, 0.55);
          box-shadow: 0 30px 60px rgba(226, 0, 152, 0.35);
        }

        @media (prefers-reduced-motion: reduce) {
          .proj-wrap {
            opacity: 1;
            transform: none;
            transition: none;
          }
          .proj-card {
            transition: none;
          }
        }
      `}</style>

      <div className="mx-auto w-full max-w-6xl space-y-14">
        {/* Section heading */}
        <div className="space-y-2 reveal-element">
          <p className="text-blush text-lg lg:text-xl font-bricolage tracking-widest">
            Projects and <span className="font-bricolage font-bold text-pink">Tasks</span>
          </p>
          <h2 className="text-2xl lg:text-4xl font-outfit font-bold max-w-xl text-blush tracking-tight">
            Selected <span className="text-pink">Works</span>
          </h2>
          <p className="text-sm lg:text-lg font-outfit text-muted/90 tracking-wide">
            A showcase of my work, highlighting my skills and expertise in Quality Assurance,
            UI/UX Design, and Frontend Development.
          </p>
        </div>

        {/* Cards (flex so a short last row stays centered) */}
        <div
          ref={gridRef}
          className="flex flex-wrap justify-center gap-x-6 gap-y-10 pb-6 lg:gap-x-8"
        >
          {projectData.map((project, i) => (
            <div
              key={project.id}
              data-index={i}
              className="proj-wrap group relative w-full hover:z-20 focus-within:z-20 md:w-[calc((100%-1.5rem)/2)] lg:w-[calc((100%-4rem)/3)]"
            >
              <article
                className="proj-card flex min-h-[540px] flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#1a0615] shadow-[0_20px_50px_rgba(0,0,0,0.45)]"
                style={{ '--lift': `${lifts[i] ?? 0}px` } as React.CSSProperties}
              >
                {/* Image that fades into the card */}
                <div className="relative h-[300px] w-full overflow-hidden text-md lg:text-3xl">
                  <img
                    src={project.imageUrl}
                    alt={project.title}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background:
                        'linear-gradient(to bottom, rgba(0,0,0,0.4) 0%, rgba(0,0,0,0) 35%, #1a0615 100%)',
                    }}
                  />
                </div>

                {/* Content */}
                <div className="relative -mt-6 flex flex-1 flex-col px-6 pb-6">
                  <h3 className={`text-lg lg:text-3xl text-blush ${serifItalic}`}>
                    {project.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-xs lg:text-sm font-outfit tracking-wide text-muted/90">
                    {project.description}
                  </p>

                  <button
                    onClick={() => setSelectedProject(project)}
                    className="mt-5 cursor-pointer self-start rounded-full border border-white/25 bg-[#E20098]/10 backdrop-blur px-5 py-2 text-xs lg:text-sm font-outfit font-medium tracking-wide text-blush transition-all duration-200 hover:border-pink hover:text-blush hover:-translate-y-0.5 hover:shadow-[0_0_14px_rgba(168,85,247,0.45)]"
                  >
                    View Project →
                  </button>

                  {/* Footer row: tools */}
                  <div className="mt-auto flex flex-wrap items-center justify-between gap-x-4 gap-y-2 pt-6">
                    {project.tools && (
                      <span className="flex flex-wrap items-center justify-end gap-x-2 text-xs font-outfit text-muted/90">
                        {project.tools.slice(0, 3).map((tool, idx) => (
                          <React.Fragment key={tool}>
                            {idx > 0 && <span className="text-muted/90"> • </span>}
                            {tool}
                          </React.Fragment>
                        ))}
                      </span>
                    )}
                  </div>
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>

      {selectedProject && (
        <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      )}
    </div>
  );
};