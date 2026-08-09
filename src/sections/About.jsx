import { Section } from '../components/Section';
import { Card } from '../components/Card';
import { ABOUT_DATA } from '../data/portfolioData';
import { motion } from 'framer-motion';

export function About() {
  return (
    <Section id="about" title="About Me" description="A glimpse into my background and what drives me.">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        <div className="space-y-6 text-body text-lg leading-relaxed">
          <p>{ABOUT_DATA.intro}</p>
          <p>{ABOUT_DATA.objective}</p>
          <div className="pt-6">
            <h3 className="text-xl font-heading font-semibold text-text mb-4">Core Focus</h3>
            <div className="flex flex-wrap gap-3">
              {ABOUT_DATA.highlights.map((highlight, index) => (
                <motion.span
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  className="px-4 py-2 rounded-full bg-background border border-border shadow-sm text-sm font-medium text-text hover:border-primary/50 hover:bg-primary/10 transition-colors"
                >
                  {highlight}
                </motion.span>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Card className="flex flex-col justify-between h-full bg-gradient-to-br from-card to-card border-t-primary/20">
            <h4 className="text-4xl font-heading font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary to-highlight mb-2">3+</h4>
            <p className="text-body font-medium">Years of Experience in Software Development</p>
          </Card>
          <Card className="flex flex-col justify-between h-full bg-gradient-to-br from-card to-card border-t-secondary/20">
            <h4 className="text-4xl font-heading font-bold text-transparent bg-clip-text bg-gradient-to-r from-secondary to-highlight mb-2">15+</h4>
            <p className="text-body font-medium">Machine Learning Models Deployed</p>
          </Card>
          <Card className="flex flex-col justify-between h-full bg-gradient-to-br from-card to-card border-t-success/20 sm:col-span-2">
            <h4 className="text-4xl font-heading font-bold text-transparent bg-clip-text bg-gradient-to-r from-success to-highlight mb-2">Open Source</h4>
            <p className="text-body font-medium">Active contributor to major AI/ML frameworks.</p>
          </Card>
        </div>
      </div>
    </Section>
  );
}
