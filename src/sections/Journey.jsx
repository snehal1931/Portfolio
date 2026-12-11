import { motion, useReducedMotion } from 'framer-motion';
import { Section } from '../components/Section';
import { JOURNEY_DATA } from '../data/portfolioData';

export function Journey() {
  const reduceMotion = useReducedMotion();

  return (
    <Section
      id="journey"
      title="The learning journey"
      description="A few verified milestones across education, open-source participation, project work, and technical growth."
    >
      <div className="journey-list">
        {JOURNEY_DATA.map((entry, index) => (
          <motion.article
            key={entry.title}
            className="journey-item"
            initial={reduceMotion ? false : { opacity: 0, x: -14 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: reduceMotion ? 0 : 0.4, delay: reduceMotion ? 0 : index * 0.06 }}
          >
            <div className="journey-rail" aria-hidden="true">
              <span className="journey-node" />
            </div>
            <div className="journey-entry">
              <p className="eyebrow">{entry.date}</p>
              <h3 className="mt-2 font-heading text-lg font-semibold text-text sm:text-xl">{entry.title}</h3>
              <p className="mt-1 text-sm font-medium text-secondary">{entry.place}</p>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-body">{entry.detail}</p>
            </div>
          </motion.article>
        ))}
      </div>
    </Section>
  );
}
