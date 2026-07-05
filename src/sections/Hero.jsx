import { motion } from 'framer-motion';
import { Download, ArrowRight } from 'lucide-react';
import { Button } from '../components/Button';
import { HERO_DATA } from '../data/portfolioData';
import heroImage from '../assets/profile.jpeg';

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Abstract Background Visualization */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[128px] mix-blend-screen" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/20 rounded-full blur-[128px] mix-blend-screen" />
      </div>

      <div className="max-w-[1440px] mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center z-10 w-full">
        
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex flex-col gap-6"
        >
          <div>
            <motion.h1 
              className="text-5xl md:text-7xl font-heading font-bold tracking-tight text-text mb-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
            >
              {HERO_DATA.name}.
            </motion.h1>
            <motion.h2 
              className="text-2xl md:text-3xl font-heading text-transparent bg-clip-text bg-gradient-to-r from-primary via-secondary to-highlight font-semibold"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
            >
              {HERO_DATA.title}
            </motion.h2>
          </div>
          
          <motion.p 
            className="text-lg md:text-xl text-muted max-w-lg leading-relaxed"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            {HERO_DATA.intro}
          </motion.p>

          <motion.div 
            className="flex flex-wrap items-center gap-4 mt-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
          >
            <Button size="lg" onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}>
              View Projects
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
            <Button variant="secondary" size="lg">
              <Download className="w-5 h-5 mr-2" />
              Resume
            </Button>
            <Button variant="ghost" size="lg" onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}>
              Contact Me
            </Button>
          </motion.div>
        </motion.div>

        {/* Right Content - Profile Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{
            opacity: 1,
            scale: 1,
            y: [0, -10, 0]
          }}
          transition={{
            opacity: { duration: 1, delay: 0.2 },
            scale: { duration: 1, delay: 0.2 },
            y: {
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut"
            }
          }}
          className="hidden lg:flex justify-center items-center relative h-[500px]"
        >
          {/* Glow */}
          <div className="absolute w-96 h-96 rounded-full bg-gradient-to-r from-primary/30 via-secondary/20 to-highlight/20 blur-3xl"></div>

          {/* Purple Glow */}
          <div className="absolute w-[430px] h-[430px] rounded-full bg-primary/20 blur-[100px]" />

          {/* Rotating Gradient Ring */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{
              duration: 18,
              repeat: Infinity,
              ease: "linear"
            }}
            className="absolute w-[410px] h-[410px] rounded-full p-[3px] bg-gradient-to-r from-violet-500 via-blue-500 to-purple-500"
          >
            <div className="w-full h-full rounded-full bg-[#060816]" />
          </motion.div>

          {/* Second Ring */}
          <motion.div
            animate={{ rotate: -360 }}
            transition={{
              duration: 25,
              repeat: Infinity,
              ease: "linear"
            }}
            className="absolute w-[445px] h-[445px] rounded-full border border-primary/20"
          />

          {/* Profile Image */}
          <motion.img
            src={heroImage}
            alt="Snehal Patil"
            whileHover={{
              scale: 1.05,
              rotate: 2
            }}
            transition={{
              duration: 0.3
            }}
            className="relative w-[360px] h-[360px] rounded-full object-cover border-[5px] border-white/10 shadow-[0_0_70px_rgba(99,102,241,0.45)]"
          />

        </motion.div>

      </div>
    </section>
  );
}
