import { motion, useReducedMotion } from 'framer-motion';
import { Award, Code2, Trophy } from 'lucide-react';
import { Section } from '../components/Section';
import { AnimatedCount } from '../components/AnimatedCount';
import { ACHIEVEMENTS_DATA } from '../data/portfolioData';

const icons = [Trophy, Code2, Award];

export function Achievements() {
  const reduceMotion = useReducedMotion();

  return (
    <Section
      id="achievements"
      title="Achievements"
      description="Competition recognition, open-source participation, and problem-solving milestones."
    >
      <div className="achievement-grid">
        {ACHIEVEMENTS_DATA.map((item, index) => {
          const Icon = icons[index];
          return (
            <motion.article
              key={item.label}
              className={`achievement-panel achievement-panel-${index + 1}`}
              initial={reduceMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: reduceMotion ? 0 : 0.4, delay: reduceMotion ? 0 : index * 0.07 }}
            >
              <span className="achievement-icon"><Icon className="h-5 w-5" /></span>
              <p className="mt-7 font-mono text-[10px] uppercase tracking-[0.18em] text-muted">{item.label}</p>
              <h3 className="mt-2 font-heading text-3xl font-semibold leading-tight text-text sm:text-4xl">
                {index === 1 ? <AnimatedCount value={500} suffix="+" /> : item.value}
              </h3>
              <p className="mt-3 text-sm leading-6 text-body">{item.detail}</p>
            </motion.article>
          );
        })}
      </div>
    </Section>
  );
}
