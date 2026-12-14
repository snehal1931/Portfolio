import { useRef, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';
import { ChevronLeft, ChevronRight, ExternalLink, Layers3 } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import { Section } from '../components/Section';
import { ProjectPreview } from '../components/ProjectPreview';
import { PROJECTS_DATA } from '../data/portfolioData';

function ProjectCard({ project, index }) {
  const [activeWorkflow, setActiveWorkflow] = useState(0);
  const reduceMotion = useReducedMotion();
  const rotateX = useSpring(useMotionValue(0), { stiffness: 180, damping: 22 });
  const rotateY = useSpring(useMotionValue(0), { stiffness: 180, damping: 22 });

  const handlePointerMove = (event) => {
    if (reduceMotion || event.pointerType !== 'mouse') return;
    const bounds = event.currentTarget.getBoundingClientRect();
    rotateY.set(((event.clientX - bounds.left) / bounds.width - 0.5) * 2.4);
    rotateX.set(((event.clientY - bounds.top) / bounds.height - 0.5) * -2.4);
  };

  const resetTilt = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <motion.article
      className={`project-card project-card-${project.id}`}
      style={{ rotateX, rotateY, transformPerspective: 1100 }}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetTilt}
      initial={reduceMotion ? false : { opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: reduceMotion ? 0 : 0.45, delay: reduceMotion ? 0 : (index % 2) * 0.08 }}
    >
      <ProjectPreview project={project} />

      <div className="project-card-content">
        <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="eyebrow">{project.category}</p>
            <h3 className="mt-2 font-heading text-2xl font-semibold leading-tight text-text">{project.title}</h3>
          </div>
          <span className="project-status">{project.status}</span>
        </div>

        <p className="text-sm leading-6 text-body">{project.description}</p>

        <div className="project-detail">
          <p className="project-detail-label">Problem</p>
          <p>{project.problem}</p>
        </div>
        <div className="project-detail">
          <p className="project-detail-label">My contribution</p>
          <p>{project.contribution}</p>
        </div>

        {project.workflow ? (
          <div className="project-detail">
            <p className="project-detail-label">Verified technical workflow</p>
            <div className="workflow-stages">
              {project.workflow.map((stage, stageIndex) => (
                <button
                  type="button"
                  key={stage.label}
                  aria-pressed={activeWorkflow === stageIndex}
                  aria-controls={`${project.id}-workflow-detail`}
                  className={`workflow-stage ${activeWorkflow === stageIndex ? 'is-active' : ''}`}
                  onClick={() => setActiveWorkflow(stageIndex)}
                >
                  <b>{String(stageIndex + 1).padStart(2, '0')}</b>{stage.label}
                </button>
              ))}
            </div>
            <p id={`${project.id}-workflow-detail`} className="workflow-detail" aria-live="polite">
              {project.workflow[activeWorkflow].detail}
            </p>
            <p className="mt-3 text-xs text-muted">{project.evaluation}</p>
          </div>
        ) : project.features.length > 0 ? (
          <div className="project-detail">
            <p className="project-detail-label">Key implementation</p>
            <ul className="project-feature-list">
              {project.features.slice(0, 4).map((feature) => <li key={feature}>{feature}</li>)}
            </ul>
          </div>
        ) : (
          <p className="project-note">
            <Layers3 className="h-4 w-4 shrink-0" />
            Public repository documentation is not available; no implementation details are inferred.
          </p>
        )}

        {project.techStack.length > 0 && (
          <div className="mt-5 flex flex-wrap gap-2" aria-label="Technology stack">
            {project.techStack.map((tech) => <span className="tech-chip" key={tech}>{tech}</span>)}
          </div>
        )}

        <div className="project-links">
          {project.githubUrl ? (
            <a href={project.githubUrl} target="_blank" rel="noreferrer" className="project-link">
              <FaGithub className="h-4 w-4" /> Repository <ExternalLink className="h-3 w-3 opacity-60" />
            </a>
          ) : (
            <span className="project-link-unavailable">Repository not publicly available</span>
          )}
          {project.liveUrl && (
            <a href={project.liveUrl} target="_blank" rel="noreferrer" className="project-link project-link-live">
              Live demo <ExternalLink className="h-3 w-3" />
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}

export function Projects() {
  const carouselRef = useRef(null);
  const reduceMotion = useReducedMotion();
  const projectOrder = [1, 2, 4, 3, 5, 6, 7];
  const projects = [...PROJECTS_DATA].sort((a, b) => projectOrder.indexOf(a.id) - projectOrder.indexOf(b.id));
  const scrollCarousel = (direction) => {
    if (!carouselRef.current) return;
    carouselRef.current.scrollBy({
      left: direction * carouselRef.current.clientWidth * 0.9,
      behavior: reduceMotion ? 'auto' : 'smooth'
    });
  };

  return (
    <Section
      id="projects"
      title="Projects"
      description="A selection of projects across backend systems, explainable AI, and useful software."
    >
      <div className="mb-5 flex items-center justify-between gap-4">
        <p className="flex items-center gap-3 text-xs text-muted">
          <span className="h-px w-8 bg-secondary/60" />
          {String(projects.length).padStart(2, '0')} projects
        </p>
        <div className="flex gap-2">
          <button type="button" className="carousel-control" aria-label="Previous projects" onClick={() => scrollCarousel(-1)}>
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button type="button" className="carousel-control" aria-label="Next projects" onClick={() => scrollCarousel(1)}>
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>
      <div
        className="project-carousel"
        ref={carouselRef}
        role="region"
        aria-roledescription="carousel"
        aria-label="Projects"
      >
        <div className="project-track">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </Section>
  );
}
