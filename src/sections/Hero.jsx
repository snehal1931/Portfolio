import { motion } from 'framer-motion';
import { Download, ArrowRight, Mail } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { Button } from '../components/Button';
import { HERO_DATA } from '../data/portfolioData';
import heroImage from '../assets/profile.jpeg';

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[140px]" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/20 rounded-full blur-[140px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.h1
            className="text-5xl md:text-7xl font-bold mb-5 text-text"
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            {HERO_DATA.name}.
          </motion.h1>

          <motion.h2
            className="text-2xl md:text-3xl font-semibold bg-gradient-to-r from-primary via-secondary to-highlight bg-clip-text text-transparent mb-6"
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
          >
            {HERO_DATA.title}
          </motion.h2>

          <motion.p
            className="text-lg leading-8 text-body max-w-xl"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.45 }}
          >
            {HERO_DATA.intro}
          </motion.p>

          <motion.div
            className="flex flex-wrap gap-4 mt-10"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            <Button
              size="lg"
              onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
            >
              View Projects
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>

            <a href="/resume.pdf" download="Snehal_Patil_Resume.pdf">
              <Button variant="secondary" size="lg">
                <Download className="mr-2 w-5 h-5 text-body" />
                Resume
              </Button>
            </a>

            <Button
              variant="ghost"
              size="lg"
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Contact Me
            </Button>
          </motion.div>

          <div className="mt-8 flex flex-wrap items-center gap-4 text-sm text-body">
            <a href="https://github.com/snehal1931" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 hover:text-primary transition-colors">
              <FaGithub className="w-4 h-4" />
              GitHub
            </a>
            <a href="https://www.linkedin.com/in/snehal-patil-762373376/" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 hover:text-primary transition-colors">
              <FaLinkedin className="w-4 h-4" />
              LinkedIn
            </a>
            <a href="mailto:snehaldhanaji1996@gmail.com" className="inline-flex items-center gap-2 hover:text-primary transition-colors">
              <Mail className="w-4 h-4" />
              Email
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{
            opacity: 1,
            scale: 1,
            y: [0, -10, 0]
          }}
          transition={{
            opacity: { duration: 0.8 },
            scale: { duration: 0.8 },
            y: {
              duration: 4,
              repeat: Infinity,
              ease: 'easeInOut'
            }
          }}
          className="hidden lg:flex justify-center items-center relative h-[520px]"
        >
          <div className="absolute w-[430px] h-[430px] rounded-full bg-primary/20 blur-[100px]" />

          <motion.div
            animate={{ rotate: 360 }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: 'linear'
            }}
            className="absolute w-[420px] h-[420px] rounded-full bg-gradient-to-r from-primary via-secondary to-highlight p-[3px]"
          >
            <div className="w-full h-full rounded-full bg-background" />
          </motion.div>

          <motion.div
            animate={{ rotate: -360 }}
            transition={{
              duration: 30,
              repeat: Infinity,
              ease: 'linear'
            }}
            className="absolute w-[455px] h-[455px] rounded-full border border-primary/20"
          />

          <motion.img
            src={heroImage}
            alt="Snehal Patil"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.3 }}
            className="relative w-[360px] h-[360px] rounded-full object-cover border-[5px] border-border shadow-[0_0_80px_rgba(79,70,229,0.45)]"
          />
        </motion.div>
      </div>
    </section>
  );
}