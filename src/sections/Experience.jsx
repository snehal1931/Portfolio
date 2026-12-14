import { motion, useReducedMotion } from 'framer-motion';
import { BriefcaseBusiness, Megaphone, Users, UserRound } from 'lucide-react';
import { Section } from '../components/Section';
import { EXPERIENCE_DATA } from '../data/portfolioData';

const icons = [BriefcaseBusiness, Megaphone, Users, UserRound];

export function Experience() {
  const reduceMotion = useReducedMotion();

  return (
    <Section
      id="experience"
      title="Experience"
      description="Leadership and community roles."
    >
      <div className="experience-grid">
        {EXPERIENCE_DATA.map((item, index) => {
          const Icon = icons[index];
          return (
            <motion.article
              key={item.role}
              className="experience-card"
              initial={reduceMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: reduceMotion ? 0 : 0.35, delay: reduceMotion ? 0 : index * 0.05 }}
            >
              <span className="experience-icon"><Icon className="h-5 w-5" /></span>
              <h3 className="mt-5 font-heading text-lg font-semibold text-text">{item.role}</h3>
              <p className="mt-2 text-sm leading-6 text-body">{item.organization}</p>
            </motion.article>
          );
        })}
      </div>
    </Section>
  );
}
