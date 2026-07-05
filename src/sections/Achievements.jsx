import { motion } from 'framer-motion';
import { Section } from '../components/Section';
import { Card } from '../components/Card';
import { ACHIEVEMENTS_DATA, CERTIFICATIONS_DATA } from '../data/portfolioData';
import { ExternalLink, Award } from 'lucide-react';

export function Achievements() {
  return (
    <Section id="achievements" title="Achievements & Certifications" description="Milestones and professional qualifications.">
      <div className="space-y-16">
        {/* Statistics Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {ACHIEVEMENTS_DATA.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.4 }}
              className="bg-card border border-white/5 rounded-2xl p-6 text-center hover:border-primary/30 transition-colors"
            >
              <h4 className="text-3xl md:text-4xl font-heading font-bold text-primary mb-2">{item.value}</h4>
              <p className="text-sm font-medium text-muted">{item.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Certifications List */}
        <div>
          <h3 className="text-2xl font-heading font-bold text-text mb-8">Professional Certifications</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {CERTIFICATIONS_DATA.map((cert, index) => (
              <Card key={cert.id} className="flex flex-col h-full group hover:border-primary/50">
                <div className="p-3 bg-white/5 w-fit rounded-xl mb-6 text-primary group-hover:bg-primary/10 transition-colors">
                  <Award className="w-6 h-6" />
                </div>
                <h4 className="text-lg font-heading font-bold text-text mb-2 line-clamp-2">{cert.name}</h4>
                <p className="text-muted text-sm mb-4">{cert.organization}</p>
                <div className="mt-auto flex items-center justify-between pt-4 border-t border-white/5 text-sm">
                  <span className="text-muted/80">{cert.date}</span>
                  <a href={cert.link} target="_blank" rel="noreferrer" className="flex items-center text-primary font-medium hover:text-primary/80 transition-colors">
                    View Credential
                    <ExternalLink className="w-4 h-4 ml-1" />
                  </a>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
