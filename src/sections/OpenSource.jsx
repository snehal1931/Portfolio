import { Section } from '../components/Section';
import { Card } from '../components/Card';
import { OPEN_SOURCE_DATA } from '../data/portfolioData';
import { ExternalLink } from 'lucide-react';

export function OpenSource() {
  return (
    <Section
      id="opensource"
      title="Open Source"
      description="Project work, community learning, and repositories that reflect my active software engineering practice."
    >
      <div className="space-y-6">
        {OPEN_SOURCE_DATA.map((entry) => (
          <Card key={entry.title} className="max-w-4xl">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-5">
              <div>
                <p className="text-sm font-medium uppercase tracking-[0.12em] text-primary mb-2">
                  GitHub
                </p>
                <h3 className="text-2xl font-heading font-bold text-text">{entry.title}</h3>
              </div>
              <a
                href={entry.link}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-primary/80 transition-colors"
              >
                View profile
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>

            <p className="text-body leading-relaxed mb-6">{entry.description}</p>

            <div className="flex flex-wrap gap-2">
              {entry.repositories.map((repo) => (
                <span
                  key={repo}
                  className="px-3 py-1.5 rounded-full border border-border bg-background text-sm font-medium text-body"
                >
                  {repo}
                </span>
              ))}
            </div>
          </Card>
        ))}
      </div>
    </Section>
  );
}
