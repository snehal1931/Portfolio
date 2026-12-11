import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Award, Code2, Trophy } from 'lucide-react';
import { Section } from '../components/Section';
import { AnimatedCount } from '../components/AnimatedCount';
import { ACHIEVEMENTS_DATA, CODING_PROFILE_URL } from '../data/portfolioData';

const icons = [Trophy, Code2, Award];

export function Achievements() {
  const reduceMotion = useReducedMotion();

  return (
    <Section
      id="achievements"
      title="Proof of practice"
      description="Competition recognition, consistent problem solving, and community participation—without unverified live-stat claims."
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

      <div className="coding-profile-callout">
        <div>
          <p className="eyebrow">Coding profile</p>
          <p className="mt-2 font-heading text-lg font-medium text-text">500+ problems solved through deliberate DSA practice.</p>
        </div>
        <a href={CODING_PROFILE_URL} target="_blank" rel="noreferrer" className="action-button action-button-secondary">
          Visit Codolio <ArrowUpRight className="h-4 w-4" />
        </a>
      </div>
      <p className="mt-4 text-xs text-muted">No contribution heatmap or live activity figures are shown because verified live activity data is not connected.</p>
    </Section>
  );
}
