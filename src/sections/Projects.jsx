import { motion } from 'framer-motion';
import { ExternalLink, Tag, FolderGit2 } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import { Section } from '../components/Section';
import { PROJECTS_DATA } from '../data/portfolioData';

export function Projects() {
  return (
    <Section
      id="projects"
      title="Featured Projects"
      description="A selection of practical backend, AI, and full-stack projects focused on engineering and problem solving."
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {PROJECTS_DATA.map((project, index) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ delay: index * 0.1, duration: 0.5 }}
            className="group rounded-2xl bg-card border border-border overflow-hidden flex flex-col h-full hover:border-primary/50 transition-colors"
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
                <div className="flex h-full items-center justify-center bg-gradient-to-br from-primary/10 via-background to-secondary/10">
                  <div className="text-center">
                    <FolderGit2 className="mx-auto mb-3 h-10 w-10 text-primary" />
                    <p className="text-sm uppercase tracking-[0.18em] text-body">Project</p>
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

                <div>
                  <h4 className="text-sm font-semibold text-text mb-3">Key Features</h4>
                  <ul className="list-disc list-inside text-sm text-body space-y-1">
                    {project.features.map((feature, i) => (
                      <li key={i}>{feature}</li>
                    ))}
                  </ul>
                </div>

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
    </Section>
  );
}
