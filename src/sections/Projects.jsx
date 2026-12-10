import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Tag, ChevronLeft, ChevronRight } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import { Section } from '../components/Section';
import { NeuralNetwork } from '../components/NeuralNetwork';
import { PROJECTS_DATA } from '../data/portfolioData';

export function Projects() {
  const trackRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const scrollToProject = (index) => {
    const track = trackRef.current;
    const card = track?.children[index];
    if (!track || !card) return;

    track.scrollTo({ left: card.offsetLeft, behavior: 'smooth' });
  };

  const handleScroll = () => {
    const track = trackRef.current;
    if (!track) return;

    const closestIndex = Array.from(track.children).reduce(
      (closest, card, index, cards) =>
        Math.abs(card.offsetLeft - track.scrollLeft) <
        Math.abs(cards[closest].offsetLeft - track.scrollLeft)
          ? index
          : closest,
      0
    );
    setActiveIndex(closestIndex);
  };

  return (
    <Section
      id="projects"
      title="Featured Projects"
      description="A selection of practical backend, AI, and full-stack projects focused on engineering and problem solving."
    >
      <div className="mb-5 flex items-center justify-between gap-4">
        <p className="text-sm text-body" aria-live="polite">
          Project {activeIndex + 1} of {PROJECTS_DATA.length}
        </p>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => scrollToProject(Math.max(0, activeIndex - 1))}
            disabled={activeIndex === 0}
            aria-label="Previous project"
            className="rounded-full border border-border p-2 text-text transition-colors hover:border-primary hover:text-primary disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => scrollToProject(Math.min(PROJECTS_DATA.length - 1, activeIndex + 1))}
            disabled={activeIndex === PROJECTS_DATA.length - 1}
            aria-label="Next project"
            className="rounded-full border border-border p-2 text-text transition-colors hover:border-primary hover:text-primary disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>

      <div
        ref={trackRef}
        onScroll={handleScroll}
        className="relative flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth pb-6"
        aria-label="Featured projects carousel"
      >
        {PROJECTS_DATA.map((project, index) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ delay: index * 0.1, duration: 0.5 }}
            className="group flex h-full min-w-0 basis-[88%] shrink-0 snap-start flex-col overflow-hidden rounded-2xl border border-border bg-card transition-colors hover:border-primary/50 md:basis-[calc(50%-0.75rem)]"
          >
            <div className="relative overflow-hidden h-56">
              {project.image ? (
                <>
                  <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent z-10" />
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                </>
              ) : (
                <div className="relative flex h-full items-center justify-center overflow-hidden bg-background">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-secondary/10" />
                  <NeuralNetwork className="absolute inset-0 h-full w-full text-secondary opacity-75" />
                  <div className="absolute bottom-4 left-5 z-10">
                    <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-secondary">
                      System map / {String(index + 1).padStart(2, '0')}
                    </p>
                    <p className="mt-1 text-xs text-body">Signals become systems</p>
                  </div>
                </div>
              )}
              <div className="absolute top-4 left-4 z-20">
                <span className="px-3 py-1 bg-background/80 backdrop-blur-md rounded-full text-xs font-medium text-nav border border-border flex items-center gap-1.5">
                  <Tag className="w-3 h-3" />
                  {project.category}
                </span>
              </div>
            </div>

            <div className="p-6 md:p-8 flex flex-col flex-grow z-20 -mt-6">
              <div className="mb-3 flex items-center justify-between gap-3">
                <h3 className="text-2xl font-heading font-bold text-text">{project.title}</h3>
                <span className="rounded-full border border-primary/30 bg-primary/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-primary">
                  {project.status}
                </span>
              </div>

              <p className="text-body mb-5 flex-grow">{project.description}</p>

              <div className="space-y-5">
                <div>
                  <h4 className="text-sm font-semibold text-text mb-2">Problem</h4>
                  <p className="text-sm text-body">{project.problem}</p>
                </div>

                <div>
                  <h4 className="text-sm font-semibold text-text mb-2">My Contribution</h4>
                  <p className="text-sm text-body">{project.contribution}</p>
                </div>

                {project.features.length > 0 && (
                  <div>
                    <h4 className="text-sm font-semibold text-text mb-3">Key Features</h4>
                    <ul className="list-disc list-inside text-sm text-body space-y-1">
                      {project.features.map((feature, i) => (
                        <li key={i}>{feature}</li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="flex flex-wrap gap-2">
                  {project.techStack.map((tech, i) => (
                    <span key={i} className="px-2.5 py-1 bg-background border border-border rounded-md text-xs font-medium text-nav">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-4 pt-4 border-t border-border">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 text-sm font-medium text-body hover:text-text transition-colors"
                  >
                    <FaGithub className="w-4 h-4" />
                    Source
                  </a>

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-2 text-sm font-medium text-primary hover:text-[#4338CA] transition-colors ml-auto"
                    >
                      <ExternalLink className="w-4 h-4" />
                      Live Demo
                    </a>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
      <div className="mt-2 flex justify-center gap-2" aria-label="Choose a project">
        {PROJECTS_DATA.map((project, index) => (
          <button
            key={project.id}
            type="button"
            onClick={() => scrollToProject(index)}
            aria-label={`Go to project ${index + 1}: ${project.title}`}
            aria-current={activeIndex === index ? 'true' : undefined}
            className={`h-2.5 rounded-full transition-all ${
              activeIndex === index ? 'w-7 bg-primary' : 'w-2.5 bg-border hover:bg-primary/60'
            }`}
          />
        ))}
      </div>
    </Section>
  );
}
