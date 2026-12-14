import { ExternalLink } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import { Section } from '../components/Section';
import { CODING_PROFILES_DATA } from '../data/portfolioData';

export function Profiles() {
  return (
    <Section
      id="profiles"
      title="Profiles"
      description="Find me on GitHub and coding practice platforms."
    >
      <div className="profiles-grid">
        {CODING_PROFILES_DATA.map((profile) => (
          <a
            key={profile.name}
            href={profile.url}
            target="_blank"
            rel="noreferrer"
            className="profile-card"
          >
            <span className="profile-card-mark" aria-hidden="true">
              {profile.name === 'GitHub' ? <FaGithub className="h-5 w-5" /> : profile.name.slice(0, 2)}
            </span>
            <span className="min-w-0">
              <span className="block font-heading text-base font-semibold text-text">{profile.name}</span>
              <span className="mt-1 block truncate text-sm text-body">{profile.handle}</span>
            </span>
            <ExternalLink className="ml-auto h-4 w-4 shrink-0 text-muted" />
          </a>
        ))}
      </div>
    </Section>
  );
}
