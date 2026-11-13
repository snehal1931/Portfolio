import { Section } from '../components/Section';
import { Card } from '../components/Card';
import { EDUCATION_DATA } from '../data/portfolioData';

export function Education() {
  return (
    <Section
      id="education"
      title="Education"
      description="Academic foundation and current focus in AI/ML and software engineering."
    >
      <div className="max-w-4xl">
        {EDUCATION_DATA.map((item) => (
          <Card key={item.institution} className="relative overflow-hidden">
            <div className="absolute left-0 top-0 h-full w-1 bg-gradient-to-b from-primary to-secondary" />
            <div className="pl-6">
              <p className="text-sm font-medium uppercase tracking-[0.12em] text-primary mb-2">
                {item.start} - {item.end}
              </p>
              <h3 className="text-2xl font-heading font-bold text-text mb-1">{item.institution}</h3>
              <p className="text-lg text-body mb-1">{item.degree} in {item.branch}</p>
              <p className="text-sm text-body/80 mb-4">CGPA: {item.cgpa}</p>
              <p className="text-body leading-relaxed">{item.description}</p>
            </div>
          </Card>
        ))}
      </div>
    </Section>
  );
}
