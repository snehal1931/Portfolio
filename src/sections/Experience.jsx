import { motion } from 'framer-motion';
import { Briefcase, Code, GraduationCap, Award } from 'lucide-react';
import { Section } from '../components/Section';
import { EXPERIENCE_DATA } from '../data/portfolioData';

const getTypeIcon = (type) => {
  switch (type) {
    case 'Internship': return <Briefcase className="w-5 h-5" />;
    case 'Open Source': return <Code className="w-5 h-5" />;
    case 'Leadership': return <Award className="w-5 h-5" />;
    case 'Research': return <GraduationCap className="w-5 h-5" />;
    default: return <Briefcase className="w-5 h-5" />;
  }
};

export function Experience() {
  return (
    <Section id="experience" title="Experience & Timeline" description="My professional journey, education, and key contributions.">
      <div className="relative max-w-4xl mx-auto">
        {/* Vertical Line */}
        <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary/50 via-secondary/50 to-transparent -translate-x-1/2" />
        
        <div className="space-y-12">
          {EXPERIENCE_DATA.map((item, index) => {
            const isEven = index % 2 === 0;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className={`relative flex flex-col md:flex-row items-start ${isEven ? 'md:flex-row-reverse' : ''}`}
              >
                {/* Timeline Node */}
                <div className="absolute left-4 md:left-1/2 w-12 h-12 bg-background border border-primary/20 rounded-full flex items-center justify-center -translate-x-1/2 z-10 text-primary shadow-lg shadow-background">
                  {getTypeIcon(item.type)}
                </div>

                {/* Content */}
                <div className={`ml-16 md:ml-0 md:w-1/2 ${isEven ? 'md:pl-12' : 'md:pr-12'}`}>
                  <div className={`bg-card p-6 rounded-2xl border border-border shadow-sm hover:border-primary/30 transition-colors ${isEven ? 'text-left' : 'md:text-right text-left'}`}>
                    <span className="inline-block px-3 py-1 bg-slate-100 text-muted border border-border rounded-full text-xs font-medium mb-3">
                      {item.date}
                    </span>
                    <h3 className="text-xl font-heading font-bold text-text mb-1">{item.title}</h3>
                    <h4 className="text-primary font-medium mb-4">{item.company}</h4>
                    <p className="text-sm text-body leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </Section>
  );
}
