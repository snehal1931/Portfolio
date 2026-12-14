import { useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Section } from '../components/Section';
import { SKILLS_DATA } from '../data/portfolioData';

export function Skills() {
  const [activeCategory, setActiveCategory] = useState('All');
  const reduceMotion = useReducedMotion();
  const categories = useMemo(() => ['All', ...SKILLS_DATA.map(({ category }) => category)], []);
  const visibleGroups = activeCategory === 'All'
    ? SKILLS_DATA
    : SKILLS_DATA.filter(({ category }) => category === activeCategory);

  return (
    <Section
      id="skills"
      title="Technical Skills"
      description="Languages, tools, and concepts I use in my work."
    >
      <div className="skills-inventory-panel">
        <div className="skill-tabs" role="group" aria-label="Filter skills by category">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              aria-pressed={activeCategory === category}
              onClick={() => setActiveCategory(category)}
              className={`skill-tab ${activeCategory === category ? 'is-active' : ''}`}
            >
              {category}
            </button>
          ))}
        </div>

        <motion.div layout className="skill-group-grid">
          {visibleGroups.map((group) => {
            const Icon = group.icon;
            return (
              <motion.article
                layout
                key={group.category}
                initial={reduceMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="skill-group"
              >
                <div className="mb-4 flex items-center gap-3">
                  <span className="skill-icon"><Icon className="h-4 w-4" /></span>
                  <h3 className="font-heading text-base font-semibold text-text">{group.category}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span className="tech-chip" key={skill}>{skill}</span>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </Section>
  );
}
