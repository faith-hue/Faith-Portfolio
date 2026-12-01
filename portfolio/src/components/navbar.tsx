import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';

const navLinks = ['Home', 'About', 'Skills', 'Testing', 'Projects', 'Certificates', 'Contact'];

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeTab, setActiveTab] = useState('Home');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [indicator, setIndicator] = useState({ left: 0, width: 0, ready: false });

  // Ignore observer updates while a clicked link is still scrolling
  const isClickScrolling = useRef(false);
  const linkRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  // Slide the highlight pill under the active link
  const updateIndicator = () => {
    const el = linkRefs.current[activeTab];
    if (el) setIndicator({ left: el.offsetLeft, width: el.offsetWidth, ready: true });
  };

  useLayoutEffect(() => {
    updateIndicator();
  }, [activeTab]);

  useEffect(() => {
    window.addEventListener('resize', updateIndicator);
    document.fonts?.ready.then(updateIndicator);
    return () => window.removeEventListener('resize', updateIndicator);
  }, [activeTab]);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);

    const observer = new IntersectionObserver(
      (entries) => {
        if (isClickScrolling.current) return;
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const match = navLinks.find((link) => link.toLowerCase() === entry.target.id);
            if (match) setActiveTab(match);
          }
        });
      },
      { root: null, rootMargin: '-30% 0px -60% 0px', threshold: 0 }
    );

    navLinks.forEach((link) => {
      const element = document.getElementById(link.toLowerCase());
      if (element) observer.observe(element);
    });

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('keydown', onKey);
      observer.disconnect();
    };
  }, []);

  const handleNavClick = (link: string) => {
    setActiveTab(link);
    setIsMenuOpen(false);

    const targetSection = document.getElementById(link.toLowerCase());
    if (targetSection) {
      isClickScrolling.current = true;
      targetSection.scrollIntoView({ behavior: 'smooth' });
      setTimeout(() => {
        isClickScrolling.current = false;
      }, 800);
    }
  };

  // Frosted glass that gets darker once you scroll so it stays readable
  const glass = `border border-white/15 backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.25)] transition-colors duration-300 ${
    isScrolled || isMenuOpen ? 'bg-[#180313]/70' : 'bg-white/10'
  }`;

  return (
    <nav className="nav-drop pointer-events-none fixed inset-x-0 top-0 z-50 px-6 pt-5 sm:px-12 xl:px-20">
      <style>{`
        @keyframes navDrop { from { opacity: 0; transform: translateY(-24px); } to { opacity: 1; transform: translateY(0); } }
        .nav-drop { animation: navDrop 0.6s cubic-bezier(0.2, 0.8, 0.2, 1) both; }
        @media (prefers-reduced-motion: reduce) { .nav-drop { animation: none; } }
      `}</style>

      <div className="relative mx-auto flex max-w-6xl items-center justify-between xl:justify-center">
        {/* Desktop: single combined pill with logo + links + sliding highlight */}
        <div className={`pointer-events-auto hidden items-center rounded-full p-1.5 xl:flex ${glass}`}>
          <button
            type="button"
            onClick={() => handleNavClick('Home')}
            className="flex shrink-0 cursor-pointer select-none items-center gap-2 rounded-full py-2 pl-4 pr-3 text-base font-outfit font-medium tracking-tight hover:bg-white/5"
            aria-label="Go to home"
          >
            <img
              src="images/Logo1.png"
              alt=""
              aria-hidden="true"
              className="h-10 w-10 shrink-0 object-contain"
            />
          </button>

          <span aria-hidden="true" className="mx-1 h-5 w-px bg-white/15" />

          <ul className="relative flex items-center gap-1 px-0.5">
            <span
              aria-hidden="true"
              className="absolute bottom-0 top-0 rounded-full bg-[#E20098] shadow-[0_0_22px_rgba(226,0,152,0.55)]"
              style={{
                left: indicator.left,
                width: indicator.width,
                opacity: indicator.ready ? 1 : 0,
                transition: indicator.ready
                  ? 'left 0.35s cubic-bezier(0.2, 0.8, 0.2, 1), width 0.35s cubic-bezier(0.2, 0.8, 0.2, 1)'
                  : 'none',
              }}
            />
            {navLinks.map((link) => (
              <li key={link}>
                <button
                  type="button"
                  ref={(el) => {
                    linkRefs.current[link] = el;
                  }}
                  onClick={() => handleNavClick(link)}
                  className={`relative z-10 cursor-pointer rounded-full px-4 py-2 text-sm font-outfit font-medium tracking-wide transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#A855F7] ${
                    activeTab === link ? 'text-white' : 'text-[#F5E1E6]/70 hover:text-white'
                  }`}
                >
                  {link}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Mobile / tablet (< xl): logo chip + menu button */}
        <button
          type="button"
          onClick={() => handleNavClick('Home')}
          className={`pointer-events-auto flex shrink-0 cursor-pointer select-none items-center gap-2 rounded-full px-4 py-2.5 text-lg font-outfit font-medium tracking-tight xl:hidden ${glass}`}
          aria-label="Go to home"
        >
          <img
            src="images/Logo1.png"
            alt=""
            aria-hidden="true"
            className="h-6 w-6 shrink-0 object-contain"
          />
        </button>

        <button
          type="button"
          onClick={() => setIsMenuOpen((prev) => !prev)}
          className={`pointer-events-auto flex h-11 w-11 cursor-pointer items-center justify-center rounded-full text-[#F5E1E6] hover:text-[#E20098] xl:hidden ${glass}`}
          aria-label="Toggle menu"
          aria-expanded={isMenuOpen}
        >
          <svg className="h-5 w-5" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" stroke="currentColor" viewBox="0 0 24 24">
            {isMenuOpen ? <path d="M6 18L18 6M6 6l12 12" /> : <path d="M4 6h16M4 12h16M4 18h16" />}
          </svg>
        </button>

        {/* Mobile / tablet (< xl): dropdown */}
        <div
          className={`absolute right-0 top-full mt-3 w-64 overflow-hidden rounded-3xl transition-all duration-300 ease-out xl:hidden ${glass} ${
            isMenuOpen ? 'pointer-events-auto max-h-[460px] opacity-100' : 'pointer-events-none max-h-0 opacity-0'
          }`}
        >
          <ul className="space-y-1 p-2">
            {navLinks.map((link) => (
              <li key={link}>
                <button
                  type="button"
                  onClick={() => handleNavClick(link)}
                  className={`w-full cursor-pointer rounded-full px-4 py-2.5 text-left text-base font-outfit font-medium tracking-wide transition-all duration-200 ${
                    activeTab === link
                      ? 'bg-[#E20098] text-white shadow-[0_0_18px_rgba(226,0,152,0.45)]'
                      : 'text-[#F5E1E6]/80 hover:bg-white/10'
                  }`}
                >
                  {link}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  );
};