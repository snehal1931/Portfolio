import { Section } from '../components/Section';
import { Card } from '../components/Card';
import { EXPERIENCE_DATA } from '../data/portfolioData';

export function Experience() {
  return (
    <Section
      id="experience"
      title="Experience"
      description="Project-driven experience in backend systems, AI-enabled applications, and collaborative technical development."
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {EXPERIENCE_DATA.map((item) => (
          <Card key={item.title} className="h-full">
            <p className="text-sm font-medium uppercase tracking-[0.12em] text-primary mb-3">
              {item.type}
            </p>
            <h3 className="text-xl font-heading font-bold text-text mb-2">{item.title}</h3>
            <p className="text-sm text-body/80 mb-5">{item.period}</p>
            <ul className="space-y-3 text-body">
              {item.details.map((detail, index) => (
                <li key={index} className="flex gap-3">
                  <span className="mt-2 h-2 w-2 rounded-full bg-primary shrink-0" />
                  <span>{detail}</span>
                </li>
              ))}
            </ul>
          </Card>
        ))}
      </div>
    </Section>
  );
}
