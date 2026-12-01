import { useEffect, useState } from 'react';
import { Navbar } from './components/navbar';
import { Hero } from './components/hero';
import { About } from './components/about';
import { Projects } from './components/projects';
import { Footer } from './components/Footer';
import { Certificates } from './components/certificates';
import { HowITest } from './components/HowITest';
import { Skills } from './components/Skills';
import { Contact } from './components/Contact';
import { LogoLoader } from './components/LogoLoader';

function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // 2.4s allows the full F -> y -> star drawing animation to complete cleanly
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2400);

    return () => clearTimeout(timer);
  }, []);

  // Prevent background scrolling while the loading screen is active
  useEffect(() => {
    document.body.style.overflow = isLoading ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isLoading]);

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-[#1A102F] text-white selection:bg-[#E20098] selection:text-white">
      <LogoLoader isLoading={isLoading} />

      <Navbar />

      <section id="home" className="w-full">
        <Hero />
      </section>

      <section id="about">
        <About />
      </section>

      <section id="skills">
        <Skills />
      </section>

      <section id="testing">
        <HowITest />
      </section>

      <section id="projects">
        <Projects />
      </section>

      <section id="certificates">
        <Certificates />
      </section>

      <section id="contact">
        <Contact />
      </section>

      {/* <Footer /> */}
    </div>
  );
}

export default App;