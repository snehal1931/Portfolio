import { Section } from '../components/Section';
import { Card } from '../components/Card';
import { ABOUT_DATA } from '../data/portfolioData';

export function About() {
  return (
    <Section
      id="about"
      title="About Me"
      description="An AI/ML student and builder focused on continuous learning."
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">

        <div className="space-y-6 text-body text-lg leading-relaxed">
          <p>{ABOUT_DATA.intro}</p>

          <p>{ABOUT_DATA.objective}</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

          <Card className="flex flex-col justify-between h-full bg-gradient-to-br from-card to-card border-t-primary/20">
            <h4 className="text-3xl font-heading font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary to-highlight mb-2">
              Learner
            </h4>

            <p className="text-body font-medium">
              Continuously strengthening my technical foundation through
              coursework, projects, and practical experimentation.
            </p>
          </Card>

          <Card className="flex flex-col justify-between h-full bg-gradient-to-br from-card to-card border-t-secondary/20">
            <h4 className="text-3xl font-heading font-bold text-transparent bg-clip-text bg-gradient-to-r from-secondary to-highlight mb-2">
              Builder
            </h4>

            <p className="text-body font-medium">
              Turning what I learn into practical projects that solve problems
              and help me grow as an AI/ML and software developer.
            </p>
          </Card>

        </div>
      </div>
    </Section>
  );
}