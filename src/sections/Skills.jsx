import { useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Section } from '../components/Section';
import { SKILLS_DATA } from '../data/portfolioData';

const center = 150;
const radius = 105;
const maxSkills = Math.max(...SKILLS_DATA.map(({ skills }) => skills.length));

function point(index, scale = 1) {
  const angle = (Math.PI * 2 * index) / SKILLS_DATA.length - Math.PI / 2;
  return [center + Math.cos(angle) * radius * scale, center + Math.sin(angle) * radius * scale];
}

function radarPoints() {
  return SKILLS_DATA.map(({ skills }, index) => point(index, skills.length / maxSkills).join(',')).join(' ');
}

export function Skills() {
  const [activeCategory, setActiveCategory] = useState('All');
  const reduceMotion = useReducedMotion();
  const categories = useMemo(() => ['All', ...SKILLS_DATA.map(({ category }) => category)], []);
  const visibleGroups = activeCategory === 'All'
    ? SKILLS_DATA
    : SKILLS_DATA.filter(({ category }) => category === activeCategory);
  const activeIndex = SKILLS_DATA.findIndex(({ category }) => category === activeCategory);

  return (
    <Section
      id="skills"
      title="The technology ecosystem"
      description="An interactive map of the tools and concepts in my working toolkit. The radar counts listed skills by category—it does not represent proficiency."
    >
      <div className="skills-dashboard">
        <div className="skills-radar-panel">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="eyebrow">Capability map</p>
              <h3 className="mt-2 font-heading text-xl font-semibold text-text">Skills inventory</h3>
            </div>
            <span className="radar-legend"><span /> Listed skills</span>
          </div>

          <div className="radar-chart-wrap" role="img" aria-label="Radar chart showing how many technologies and concepts are listed in each skill category">
            <svg viewBox="-35 -16 370 332" className="radar-chart" aria-hidden="true">
              {[1 / 3, 2 / 3, 1].map((scale) => (
                <polygon
                  key={scale}
                  points={SKILLS_DATA.map((_, index) => point(index, scale).join(',')).join(' ')}
                  className="radar-grid"
                />
              ))}
              {SKILLS_DATA.map((group, index) => {
                const [x, y] = point(index);
                return (
                  <g key={group.category}>
                    <line x1={center} y1={center} x2={x} y2={y} className="radar-axis" />
                    <text
                      x={center + (x - center) * 1.24}
                      y={center + (y - center) * 1.24}
                      className={`radar-label ${activeCategory === group.category ? 'is-active' : ''}`}
                      textAnchor="middle"
                      dominantBaseline="middle"
                    >
                      {group.category}
                    </text>
                  </g>
                );
              })}
              <motion.polygon
                points={radarPoints()}
                className="radar-area"
                initial={reduceMotion ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: reduceMotion ? 0 : 0.6 }}
              />
              {SKILLS_DATA.map((group, index) => {
                const [x, y] = point(index, group.skills.length / maxSkills);
                return (
                  <circle
                    key={group.category}
                    cx={x}
                    cy={y}
                    r={activeCategory === group.category ? 5 : 3.5}
                    className={`radar-point ${activeCategory === group.category ? 'is-active' : ''}`}
                  />
                );
              })}
            </svg>
          </div>
          <div className="flex items-center justify-between border-t border-border/70 pt-4 text-xs text-muted">
            <span>{activeCategory === 'All' ? 'All skill groups' : activeCategory}</span>
            <span>{activeCategory === 'All'
              ? `${SKILLS_DATA.reduce((total, group) => total + group.skills.length, 0)} listed skills`
              : `${SKILLS_DATA[activeIndex].skills.length} listed skills`}</span>
          </div>
        </div>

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
                  <div className="mb-4 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="skill-icon"><Icon className="h-4 w-4" /></span>
                      <h3 className="font-heading text-base font-semibold text-text">{group.category}</h3>
                    </div>
                    <span className="skill-count" aria-label={`${group.skills.length} listed skills; not a proficiency score`}>
                      <svg viewBox="0 0 32 32" aria-hidden="true">
                        <circle className="skill-ring-track" cx="16" cy="16" r="12" />
                        <motion.circle
                          className="skill-ring-value"
                          cx="16"
                          cy="16"
                          r="12"
                          pathLength="100"
                          strokeDasharray={`${(group.skills.length / maxSkills) * 100} 100`}
                          initial={reduceMotion ? false : { opacity: 0 }}
                          whileInView={{ opacity: 1 }}
                          viewport={{ once: true }}
                        />
                      </svg>
                      <span>{group.skills.length}</span>
                    </span>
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
      </div>
    </Section>
  );
}
