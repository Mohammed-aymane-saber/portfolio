import { motion, MotionConfig, useScroll, useSpring } from 'framer-motion';
import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import Header from './components/Header';
import Hero from './components/Hero';
import ShellTerminal from './components/ShellTerminal';
import About from './components/About';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Certifications from './components/Certifications';
import Projects from './components/Projects';
import HowIBuild from './components/HowIBuild';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  const { i18n } = useTranslation();
  const isProjectsPage = window.location.pathname.replace(/\/+$/, '') === '/projects';
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    document.documentElement.lang = i18n.language.startsWith('fr') ? 'fr' : 'en';
  }, [i18n.language]);

  return (
    <MotionConfig reducedMotion="user">
    <div className="portfolio-shell min-h-screen">
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-primary-500 origin-left z-[60]"
        style={{ scaleX }}
      />
      <Header />
      <main>
        {isProjectsPage ? <Projects showAll /> : <>
          <Hero />
          <ShellTerminal />
          <About />
          <Experience />
          <Skills />
          <Certifications />
          <Projects />
          <HowIBuild />
          <Contact />
        </>}
      </main>
      <Footer />
    </div>
    </MotionConfig>
  );
}

export default App;
