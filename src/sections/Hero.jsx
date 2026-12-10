import { motion } from 'framer-motion';
import { ArrowDownRight, ArrowRight, Code2, Download, Sparkles } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { Button } from '../components/Button';
import { NeuralNetwork } from '../components/NeuralNetwork';
import { HERO_DATA } from '../data/portfolioData';
import heroImage from '../assets/profile.jpeg';

export function Hero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden px-6 pb-16 pt-28 md:px-12 md:pt-32">
      <div aria-hidden="true" className="portfolio-grid pointer-events-none absolute inset-0" />
      <div aria-hidden="true" className="pointer-events-none absolute -left-48 top-24 h-[32rem] w-[32rem] rounded-full bg-primary/15 blur-[140px]" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-52 bottom-0 h-[34rem] w-[34rem] rounded-full bg-secondary/10 blur-[150px]" />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="relative"
        >
          <div className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-secondary/20 bg-secondary/5 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.18em] text-secondary">
            <Sparkles className="h-3.5 w-3.5" />
            AI / ML <span className="text-muted">×</span> Software Engineering
          </div>

          <h1 className="max-w-3xl font-heading text-5xl font-bold leading-[1.04] tracking-tight text-text sm:text-6xl md:text-7xl">
            Snehal
            <span className="block bg-gradient-to-r from-primary via-highlight to-secondary bg-clip-text text-transparent">
              Patil<span className="text-secondary">.</span>
            </span>
          </h1>

          <h2 className="mt-7 max-w-2xl font-heading text-xl font-semibold leading-snug text-subheading sm:text-2xl">
            {HERO_DATA.title}
          </h2>

          <p className="mt-5 max-w-xl text-base leading-8 text-body sm:text-lg">
            {HERO_DATA.intro}
          </p>

          <div className="mt-9 flex flex-wrap gap-3">
            <Button
              size="lg"
              onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
              className="group"
            >
              Explore my work
              <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Button>

            <a href="/resume.pdf" download="Snehal_Patil_Resume.pdf">
              <Button variant="secondary" size="lg">
                <Download className="mr-2 h-5 w-5 text-secondary" />
                Resume
              </Button>
            </a>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-muted">
            <a href="https://github.com/snehal1931" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 transition-colors hover:text-secondary">
              <FaGithub className="h-4 w-4" />
              GitHub
            </a>
            <a href="https://www.linkedin.com/in/snehal-patil-762373376/" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 transition-colors hover:text-secondary">
              <FaLinkedin className="h-4 w-4" />
              LinkedIn
            </a>
            <a href="mailto:snehaldhanaji1996@gmail.com" className="inline-flex items-center gap-2 transition-colors hover:text-secondary">
              <span className="h-1.5 w-1.5 rounded-full bg-success shadow-[0_0_10px_rgba(52,211,153,0.8)]" />
              Open to thoughtful conversations
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 18 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="relative mx-auto w-full max-w-[500px]"
        >
          <div aria-hidden="true" className="absolute -inset-8 rounded-[2.5rem] bg-gradient-to-br from-primary/20 via-transparent to-secondary/20 blur-2xl" />
          <NeuralNetwork animated className="pointer-events-none absolute -right-20 top-10 z-0 hidden h-56 w-64 opacity-70 md:block" />

          <div className="relative z-10 overflow-hidden rounded-[2rem] border border-white/10 bg-card/75 p-3 shadow-2xl shadow-black/30 backdrop-blur-xl">
            <div className="flex items-center justify-between px-3 py-3">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-success shadow-[0_0_10px_rgba(52,211,153,0.8)]" />
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">Neural field / 01</span>
              </div>
              <span className="font-mono text-[10px] text-secondary">IDEA → MODEL → IMPACT</span>
            </div>

            <div className="relative overflow-hidden rounded-[1.4rem] border border-white/10">
              <img
                src={heroImage}
                alt="Snehal Patil"
                className="aspect-[17/20] w-full object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/5 to-transparent" />

              <div className="absolute left-4 top-4 flex items-center gap-2 rounded-full border border-white/15 bg-background/75 px-3 py-2 font-mono text-[10px] uppercase tracking-[0.16em] text-text backdrop-blur-md">
                <Code2 className="h-3.5 w-3.5 text-secondary" />
                Builder in progress
              </div>

              <motion.div
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute bottom-4 left-4 right-4 rounded-2xl border border-white/10 bg-background/80 p-4 backdrop-blur-xl sm:bottom-5 sm:left-5 sm:right-5"
              >
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-secondary">Curiosity → prototypes</p>
                    <p className="mt-1 text-sm font-medium text-text">Turning ideas into useful systems.</p>
                  </div>
                  <ArrowDownRight className="h-5 w-5 shrink-0 text-primary" />
                </div>
              </motion.div>
            </div>

            <div className="flex flex-wrap gap-2 px-2 pb-2 pt-3">
              {['Exploring deep learning', 'Exploring GenAI', 'Java / Spring'].map((item) => (
                <span key={item} className="rounded-full border border-border bg-background/70 px-3 py-1.5 font-mono text-[10px] text-body">
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div aria-hidden="true" className="absolute -right-3 top-24 h-12 w-12 rounded-2xl border border-secondary/30 bg-secondary/10 blur-[0.2px] sm:-right-6 sm:top-32" />
          <div aria-hidden="true" className="absolute -bottom-5 -left-4 h-10 w-10 rounded-full border border-primary/40 bg-primary/15 sm:-left-7" />
        </motion.div>
      </div>
    </section>
  );
}