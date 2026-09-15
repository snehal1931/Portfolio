import { Section } from '../components/Section';
import { Card } from '../components/Card';
import { SKILLS_DATA } from '../data/portfolioData';

export function Skills() {
  return (
    <Section
      id="skills"
      title="Technical Skills"
      description="Technologies and tools I use while learning, building, and exploring AI/ML and software development."
    >
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {SKILLS_DATA.map((skillGroup, index) => {
          const Icon = skillGroup.icon;

          return (
            <Card key={index} className="flex flex-col gap-6">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-primary/10 rounded-xl text-primary">
                  <Icon className="w-6 h-6" />
                </div>

                <h3 className="text-xl font-heading font-semibold text-subheading">
                  {skillGroup.category}
                </h3>
              </div>

              <div className="flex flex-wrap gap-2">
                {skillGroup.skills.map((skill, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 bg-background rounded-lg text-sm font-medium text-body border border-border shadow-sm"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </Card>
          );
        })}
      </div>
    </Section>
  );
}