import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, ExternalLink, Maximize2 } from 'lucide-react';
import type { ProjectItem, SiteConfig } from '../data/siteConfig';
import { ResilientImage } from './ResilientImage';

interface ProjectsSectionProps {
  projects: SiteConfig['projects'];
  onOpenProject: (project: ProjectItem) => void;
  onInquireProject: (projectTitle: string) => void;
}

type FilterOption = 'All' | 'Web Platform' | 'Upcoming Slot';

export function ProjectsSection({
  projects,
  onOpenProject,
  onInquireProject,
}: ProjectsSectionProps) {
  const [filter, setFilter] = useState<FilterOption>('All');

  const filteredProjects = projects.items.filter((project) => {
    if (filter === 'All') {
      return true;
    }
    return project.category === filter;
  });

  return (
    <section
      id="projects"
      className="scroll-mt-20 border-b border-emerald-200/70 bg-[#edf7f1] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#047857]">My Projects & Portfolio</p>
            <h2 className="font-display mt-2 text-balance text-3xl font-bold tracking-tight text-[#06281c] sm:text-4xl">
              {projects.heading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#254739]">
              {projects.intro}
            </p>
          </div>

          {/* Interactive Filter Controls */}
          <div
            role="group"
            aria-label="Filter projects"
            className="inline-flex w-fit items-center gap-1 rounded-lg border border-emerald-200 bg-white p-1"
          >
            {(['All', 'Web Platform', 'Upcoming Slot'] as const).map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => setFilter(option)}
                className={`min-h-[36px] shrink-0 cursor-pointer rounded-md px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors duration-150 ${
                  filter === option
                    ? 'bg-[#06281c] text-white'
                    : 'text-[#254739] hover:text-[#06281c]'
                }`}
              >
                {option === 'Upcoming Slot' ? 'Future Slots' : option}
              </button>
            ))}
          </div>
        </div>

        {/* Project Cards Grid */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2">
          {filteredProjects.map((project, index) => {
            const isPrimary = !project.isPlaceholder && index === 0;
            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.4, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
                className={`flex flex-col overflow-hidden rounded-2xl border bg-white ${
                  isPrimary
                    ? 'border-[#06281c]/20 lg:col-span-2 lg:grid lg:grid-cols-12'
                    : 'border-emerald-200/80'
                }`}
              >
                {/* Project Screenshot */}
                <div
                  className={`relative overflow-hidden bg-[#06281c] ${
                    isPrimary ? 'lg:col-span-6' : ''
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => onOpenProject(project)}
                    className="group relative block h-full w-full cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#047857]"
                    aria-label={`Open showcase for ${project.title}`}
                  >
                    <ResilientImage
                      src={project.screenshotUrl}
                      alt={project.screenshotAlt}
                      fallbackTitle={project.title}
                      fallbackSubtitle={project.tagline}
                      className={`w-full object-cover transition-transform duration-300 group-hover:scale-[1.02] ${
                        isPrimary ? 'h-64 sm:h-80 lg:h-full' : 'h-56 sm:h-64'
                      }`}
                    />
                    <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-lg bg-[#06281c]/85 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-sm">
                      <Maximize2 className="h-3.5 w-3.5 text-[#eab308]" aria-hidden="true" />
                      <span>View Showcase</span>
                    </span>
                  </button>
                </div>

                {/* Project Body */}
                <div
                  className={`flex flex-col justify-between p-6 sm:p-8 ${
                    isPrimary ? 'lg:col-span-6' : ''
                  }`}
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
                      <span className={project.isPlaceholder ? 'text-slate-500' : 'font-semibold text-[#047857]'}>
                        {project.isPlaceholder ? 'Editable Future Slot' : 'Featured Project'}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{project.tagline}</span>
                    </div>

                    <h3 className="font-display mt-3 text-2xl font-bold tracking-tight text-[#06281c]">
                      {project.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-[#254739] sm:text-base">
                      {project.description}
                    </p>

                    <div className="mt-5">
                      <p className="text-xs font-semibold tracking-wide text-[#06281c]">
                        {project.isPlaceholder ? 'Slot Capabilities' : 'Verified Capabilities'}
                      </p>
                      <ul className="mt-2.5 space-y-2 text-sm text-[#254739]">
                        {project.verifiedFeatures.map((feat) => (
                          <li key={feat} className="flex items-start gap-2.5">
                            <span
                              aria-hidden="true"
                              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#d4a017]"
                            />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-5 border-t border-emerald-100 pt-4 text-xs text-[#254739]">
                      <span className="font-semibold text-[#06281c]">Stack: </span>
                      {project.technologies.join(' · ')}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="mt-6 flex flex-wrap items-center gap-3 pt-2">
                    {project.liveDemoUrl ? (
                      <a
                        href={project.liveDemoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-lg bg-[#047857] px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#059669]"
                      >
                        <span>Live Demo</span>
                        <ExternalLink className="h-4 w-4" aria-hidden="true" />
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => onOpenProject(project)}
                        className="inline-flex min-h-[44px] shrink-0 cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#047857] px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#059669]"
                      >
                        <span>{project.isPlaceholder ? 'Preview Slot Layout' : 'Interactive Demo & Details'}</span>
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => onInquireProject(project.title)}
                      className="inline-flex min-h-[44px] shrink-0 cursor-pointer items-center justify-center rounded-lg border border-emerald-300 bg-white px-4 py-2.5 text-sm font-semibold text-[#06281c] whitespace-nowrap transition-colors hover:border-[#06281c]"
                    >
                      {project.isPlaceholder ? 'Start a Similar Project' : 'Build Something Similar'}
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
