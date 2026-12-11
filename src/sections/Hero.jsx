import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowDown,
  ArrowRight,
  Code2,
  Download,
  ExternalLink,
  Sparkles
} from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { NeuralNetwork } from '../components/NeuralNetwork';
import { MagneticLink } from '../components/MagneticLink';
import { AnimatedCount } from '../components/AnimatedCount';
import { HERO_DATA, CODING_PROFILE_URL } from '../data/portfolioData';
import heroImage from '../assets/profile.jpeg';

const socialLinks = [
  { label: 'GitHub', href: 'https://github.com/snehal1931', icon: FaGithub },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/snehal-patil-762373376/', icon: FaLinkedin }
];

export function Hero() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="home" className="hero-section relative isolate overflow-hidden px-6 pb-20 pt-32 md:px-12 md:pb-24 md:pt-40">
      <div aria-hidden="true" className="portfolio-grid pointer-events-none absolute inset-0" />
      <div aria-hidden="true" className="hero-glow hero-glow-one" />
      <div aria-hidden="true" className="hero-glow hero-glow-two" />
      <NeuralNetwork animated className="hero-neural pointer-events-none absolute right-[4%] top-32 hidden h-64 w-80 opacity-40 lg:block" />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(260px,0.65fr)] lg:gap-16">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65 }}
        >
          <div className="availability-pill mb-7">
            <span className="availability-dot" />
            Open to paid internship opportunities
          </div>

          <p className="mb-3 font-heading text-sm font-medium uppercase tracking-[0.12em] text-body">
            Snehal Patil <span className="text-secondary">·</span> B.Tech AIML
          </p>

          <p className="mb-4 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-secondary">
            <Sparkles className="h-4 w-4" />
            AI / ML · Java backend · Software
          </p>

          <h1 className="max-w-4xl font-heading text-[clamp(2.45rem,7vw,5.75rem)] font-semibold leading-[1.04] tracking-[-0.055em] text-text">
            Building{' '}
            <span className="gradient-type">Intelligent Systems.</span>
            <br className="hidden sm:block" /> Engineering{' '}
            <span className="gradient-type gradient-type-alt">Reliable Software.</span>
          </h1>

          <p className="mt-6 font-heading text-base font-medium text-subheading sm:text-lg">
            AI/ML Engineer <span className="text-secondary">·</span> Java Backend Developer{' '}
            <span className="text-secondary">·</span> Software Developer
          </p>
          <p className="mt-4 max-w-2xl text-base leading-7 text-body">
            {HERO_DATA.intro}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <MagneticLink href="#projects" className="action-button action-button-primary">
              View projects <ArrowRight className="h-4 w-4" />
            </MagneticLink>
            <MagneticLink href="/resume.pdf" download="Snehal_Patil_Resume.pdf" className="action-button action-button-secondary">
              <Download className="h-4 w-4" /> Download resume
            </MagneticLink>
            <MagneticLink href={CODING_PROFILE_URL} target="_blank" rel="noreferrer" className="action-button action-button-secondary">
              <Code2 className="h-4 w-4" /> View coding profile
            </MagneticLink>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
            {socialLinks.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                className="social-link"
              >
                <Icon className="h-4 w-4" />
                {label}
                <ExternalLink aria-hidden="true" className="h-3 w-3 opacity-50" />
              </a>
            ))}
          </div>
        </motion.div>

        <motion.aside
          initial={reduceMotion ? false : { opacity: 0, scale: 0.96, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="hero-profile-panel relative mx-auto w-full max-w-sm lg:ml-auto"
          aria-label="Profile and coding milestone"
        >
          <div className="hero-profile-topline">
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">Builder profile / 01</span>
            <span className="flex items-center gap-2 text-xs text-body">
              <span className="availability-dot" /> Available
            </span>
          </div>
          <div className="flex items-center gap-5 py-7">
            <motion.div
              animate={reduceMotion ? undefined : { y: [0, -4, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              className="profile-frame"
            >
              <img src={heroImage} alt="Snehal Patil" className="h-full w-full rounded-full object-cover object-top" />
            </motion.div>
            <div className="min-w-0">
              <p className="font-heading text-2xl font-semibold text-text">Snehal Patil</p>
              <p className="mt-1 text-sm leading-6 text-body">Third-year B.Tech AIML<br />Walchand College of Engineering</p>
              <a href={CODING_PROFILE_URL} target="_blank" rel="noreferrer" className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-secondary hover:text-text">
                Coding profile <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>
          <div className="hero-stat-row">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">DSA practice</p>
              <p className="mt-1 font-heading text-3xl font-semibold text-text"><AnimatedCount value={500} suffix="+" /></p>
            </div>
            <div className="hero-stat-divider" />
            <div className="max-w-[155px]">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">Current focus</p>
              <p className="mt-1 text-sm leading-5 text-subheading">Intelligent systems<br />Reliable backend software</p>
            </div>
          </div>
          <div className="mt-5 flex flex-wrap gap-2">
            {['Java', 'Spring Boot', 'Machine Learning', 'Python'].map((tech) => (
              <span key={tech} className="tech-chip">{tech}</span>
            ))}
          </div>
        </motion.aside>
      </div>

      <a href="#about" className="hero-scroll-hint" aria-label="Scroll to about section">
        <ArrowDown className="h-4 w-4" /> Scroll to explore
      </a>
    </section>
  );
}
