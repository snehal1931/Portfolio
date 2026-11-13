import { motion } from 'framer-motion';
import { Award, Trophy, Code2, Sparkles } from 'lucide-react';
import { Section } from '../components/Section';
import { Card } from '../components/Card';
import { ACHIEVEMENTS_DATA } from '../data/portfolioData';

export function Achievements() {
  return (
    <Section
      id="achievements"
      title="Achievements & Activities"
      description="Technical milestones, coding practice, and participation in competitive and community initiatives."
    >
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {ACHIEVEMENTS_DATA.map((item, index) => (
          <motion.div
            key={item.label}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1, duration: 0.4 }}
          >
            <Card className="h-full flex flex-col justify-between">
              <div className="mb-5">
                <div className="mb-4 inline-flex rounded-xl bg-primary/10 p-3 text-primary">
                  {index === 0 ? <Trophy className="w-6 h-6" /> : index === 1 ? <Code2 className="w-6 h-6" /> : <Sparkles className="w-6 h-6" />}
                </div>
                <h4 className="text-3xl md:text-4xl font-heading font-bold text-primary mb-2">{item.value}</h4>
                <p className="text-lg font-semibold text-text">{item.label}</p>
              </div>
              <div className="mt-auto flex items-center gap-2 text-sm text-body">
                <Award className="w-4 h-4 text-primary" />
                <span>{item.detail}</span>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
