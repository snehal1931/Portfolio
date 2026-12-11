import { Section } from '../components/Section';
import { Card } from '../components/Card';
import { ABOUT_DATA } from '../data/portfolioData';
import { motion, useReducedMotion } from 'framer-motion';

export function About() {
  const reduceMotion = useReducedMotion();

  return (
    <Section
      id="about"
      title="About Me"
      description="An AI/ML student, explorer, and builder focused on continuous learning."
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">

        {/* About Content */}
        <div className="space-y-6 text-body text-lg leading-relaxed">
          <p>{ABOUT_DATA.intro}</p>

          <p>{ABOUT_DATA.objective}</p>

          <div className="pt-6">
            <h3 className="text-xl font-heading font-semibold text-text mb-4">
              What I Explore
            </h3>

            <div className="flex flex-wrap gap-3">
              {ABOUT_DATA.highlights.map((highlight, index) => (
                <motion.span
                  key={index}
                  initial={reduceMotion ? false : { opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: reduceMotion ? 0 : index * 0.05, duration: reduceMotion ? 0 : 0.3 }}
                  className="px-4 py-2 rounded-full bg-background border border-border shadow-sm text-sm font-medium text-text hover:border-primary/50 hover:bg-primary/10 transition-colors"
                >
                  {highlight}
                </motion.span>
              ))}
            </div>
          </div>
        </div>

        {/* Highlights */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

          <Card className="flex flex-col justify-between h-full bg-gradient-to-br from-card to-card border-t-primary/20">
            <h4 className="text-3xl font-heading font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary to-highlight mb-2">
              Explorer
            </h4>

            <p className="text-body font-medium">
              Exploring AI, machine learning, data, and emerging technologies
              through projects and hands-on learning.
            </p>
          </Card>

          <Card className="flex flex-col justify-between h-full bg-gradient-to-br from-card to-card border-t-secondary/20">
            <h4 className="text-3xl font-heading font-bold text-transparent bg-clip-text bg-gradient-to-r from-secondary to-highlight mb-2">
              Learner
            </h4>

            <p className="text-body font-medium">
              Continuously strengthening my technical foundation through
              coursework, projects, and practical experimentation.
            </p>
          </Card>

          <Card className="flex flex-col justify-between h-full bg-gradient-to-br from-card to-card border-t-success/20 sm:col-span-2">
            <h4 className="text-3xl font-heading font-bold text-transparent bg-clip-text bg-gradient-to-r from-success to-highlight mb-2">
              Builder
            </h4>

            <p className="text-body font-medium">
              Turning what I learn into practical projects that solve problems
              and help me grow as an AI/ML and software developer.
            </p>
          </Card>

        </div>
      </div>
    </Section>
  );
}