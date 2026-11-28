import { useEffect, useState } from 'react';
import { CheckCircle2, ExternalLink, X } from 'lucide-react';
import type { ProjectItem } from '../data/siteConfig';
import { ResilientImage } from './ResilientImage';

interface ProjectDetailModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onInquire: (projectTitle: string) => void;
}

const JOBLIFT_DEMO_STEPS = [
  {
    id: 'resume',
    label: '01. CV Structure',
    title: 'Graduate & Entry-Level Resume Structuring',
    description:
      'Helps Nigerian students and graduates organize academic projects, NYSC or internship experience, and practical skills into clear, employer-readable formats.',
  },
  {
    id: 'cover',
    label: '02. Cover Letter',
    title: 'Role-Aligned Cover Letter Drafting',
    description:
      'Guides applicants to connect their real coursework and skills directly to the responsibilities listed in local or remote job postings.',
  },
  {
    id: 'readiness',
    label: '03. Readiness Check',
    title: 'Application Quality & Submission Checklist',
    description:
      'Provides a focused pre-submission checklist covering clarity, formatting consistency, and role relevance before candidates send out applications.',
  },
];

export function ProjectDetailModal({
  project,
  onClose,
  onInquire,
}: ProjectDetailModalProps) {
  const [activeWalkthrough, setActiveWalkthrough] = useState(0);

  useEffect(() => {
    if (!project) return;
    setActiveWalkthrough(0);
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) {
    return null;
  }

  const isJobLift = project.id === 'joblift-nigeria';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#041d14]/80 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-emerald-200 bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-emerald-100 bg-white px-6 py-4">
          <div className="min-w-0">
            <p className="text-xs font-medium text-[#047857]">{project.tagline}</p>
            <h3
              id="project-modal-title"
              className="font-display truncate text-xl font-bold text-[#06281c]"
            >
              {project.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-emerald-200 text-[#06281c] transition-colors hover:bg-emerald-50"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-6">
          <div className="overflow-hidden rounded-xl border border-emerald-200 bg-[#06281c]">
            <ResilientImage
              src={project.screenshotUrl}
              alt={project.screenshotAlt}
              fallbackTitle={project.title}
              fallbackSubtitle={project.tagline}
              className="max-h-[340px] w-full object-cover"
            />
          </div>

          <p className="mt-5 text-base leading-relaxed text-[#254739]">
            {project.description}
          </p>

          {isJobLift ? (
            <div className="mt-6 rounded-xl border border-emerald-200 bg-[#f4fbf7] p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h4 className="font-display text-sm font-bold text-[#06281c]">
                  Interactive Workflow Walkthrough
                </h4>
                <span className="text-xs text-slate-500">
                  Core platform modules
                </span>
              </div>

              <div className="mt-3 flex flex-wrap gap-2">
                {JOBLIFT_DEMO_STEPS.map((step, idx) => (
                  <button
                    key={step.id}
                    type="button"
                    onClick={() => setActiveWalkthrough(idx)}
                    className={`min-h-[36px] cursor-pointer rounded-md px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors ${
                      activeWalkthrough === idx
                        ? 'bg-[#06281c] text-white'
                        : 'border border-emerald-200 bg-white text-[#254739] hover:border-[#047857]'
                    }`}
                  >
                    {step.label}
                  </button>
                ))}
              </div>

              <div className="mt-4 rounded-lg border border-emerald-200 bg-white p-4">
                <p className="font-display text-base font-bold text-[#06281c]">
                  {JOBLIFT_DEMO_STEPS[activeWalkthrough].title}
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-[#254739]">
                  {JOBLIFT_DEMO_STEPS[activeWalkthrough].description}
                </p>
              </div>
            </div>
          ) : null}

          <div className="mt-6">
            <h4 className="font-display text-sm font-bold text-[#06281c]">
              {project.isPlaceholder ? 'Placeholder Guidelines' : 'Verified Features'}
            </h4>
            <ul className="mt-3 space-y-2.5 text-sm text-[#254739]">
              {project.verifiedFeatures.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#047857]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6 border-t border-emerald-100 pt-4 text-sm text-[#254739]">
            <span className="font-semibold text-[#06281c]">Technologies: </span>
            {project.technologies.join(' · ')}
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-emerald-100 pt-5">
            {project.liveDemoUrl ? (
              <a
                href={project.liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#047857] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#059669]"
              >
                <span>Open Live Demo</span>
                <ExternalLink className="h-4 w-4" />
              </a>
            ) : (
              <span className="text-xs text-slate-500">
                Live deployment link can be added anytime in siteConfig.ts or Site Manager.
              </span>
            )}

            <button
              type="button"
              onClick={() => {
                onClose();
                onInquire(project.title);
              }}
              className="inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-lg bg-[#06281c] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0a3827]"
            >
              Discuss a Similar Build
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
