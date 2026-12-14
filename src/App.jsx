import { Navbar } from './components/Navbar';
import { Hero } from './sections/Hero';
import { About } from './sections/About';
import { Skills } from './sections/Skills';
import { Projects } from './sections/Projects';
import { OpenSource } from './sections/OpenSource';
import { Achievements } from './sections/Achievements';
import { Contact } from './sections/Contact';
import { Footer } from './components/Footer';
import { Experience } from './sections/Experience';
import { Profiles } from './sections/Profiles';
import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';

function App() {
  const { scrollYProgress } = useScroll();
  const reduceMotion = useReducedMotion();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="app-shell relative min-h-screen">
      <a href="#main-content" className="skip-link">Skip to content</a>
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary via-secondary to-highlight origin-left z-[100]"
        style={{ scaleX: reduceMotion ? scrollYProgress : scaleX }}
      />

      <Navbar />

      <main id="main-content">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <OpenSource />
        <Achievements />
        <Profiles />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}

export default App;
