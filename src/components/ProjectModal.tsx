import { useEffect } from 'react';
import { ArrowUpRight, Check, X } from 'lucide-react';
import type { ProjectAccent, ProjectItem } from '../data/portfolio';
import { ProjectArtwork } from './ProjectArtwork';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

const MODAL_ACCENTS: Record<
  ProjectAccent,
  {
    border: string;
    indexText: string;
    checkIcon: string;
    button: string;
    logoBox: string;
  }
> = {
  moneyflow: {
    border: 'border-emerald-400/25',
    indexText: 'text-emerald-400',
    checkIcon: 'text-emerald-400',
    button: 'bg-emerald-400 text-[#090A0D] hover:bg-emerald-300',
    logoBox: 'border-emerald-400/25 bg-emerald-500/[0.08]',
  },
  jarvis: {
    border: 'border-cyan-400/25',
    indexText: 'text-cyan-400',
    checkIcon: 'text-sky-400',
    button: 'bg-sky-400 text-[#090A0D] hover:bg-cyan-300',
    logoBox: 'border-cyan-400/25 bg-cyan-500/[0.08]',
  },
  'events-hub': {
    border: 'border-purple-400/25',
    indexText: 'text-purple-300',
    checkIcon: 'text-orange-400',
    button: 'bg-purple-400 text-[#090A0D] hover:bg-orange-300',
    logoBox: 'border-orange-400/25 bg-orange-500/[0.08]',
  },
};

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const accent = MODAL_ACCENTS[project.accent];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm sm:p-6"
      onClick={onClose}
    >
      <div
        className={`relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border bg-[#0F1218] shadow-2xl ${accent.border}`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="group relative p-3 pb-0">
          <ProjectArtwork
            accent={project.accent}
            title={project.title}
            logoUrl={project.logoUrl}
            compact
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="absolute right-6 top-6 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-[#090A0D]/80 text-[#F4F5F7] backdrop-blur-sm transition-colors hover:border-white/35 hover:bg-[#090A0D]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#A1A7B3]">
            <span className={`font-mono tabular-nums ${accent.indexText}`}>
              {project.index}
            </span>
            <span aria-hidden="true">·</span>
            <span>{project.statusLabel}</span>
          </div>

          <h3
            id="project-modal-title"
            className="mt-2 font-display text-2xl font-semibold tracking-tight text-[#F4F5F7] sm:text-3xl"
          >
            {project.title}
          </h3>

          <p className="mt-4 text-base leading-relaxed text-[#C2C7D1]">
            {project.detailDescription}
          </p>

          <div className="mt-6 border-t border-white/[0.08] pt-6">
            <h4 className="text-sm font-medium text-[#F4F5F7]">
              Key Features & Scope
            </h4>
            <ul className="mt-3 space-y-2.5">
              {project.features.map((feature) => (
                <li
                  key={feature}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-[#A1A7B3]"
                >
                  <Check className={`mt-0.5 h-4 w-4 shrink-0 ${accent.checkIcon}`} />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-6">
            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-medium transition-colors ${accent.button}`}
              >
                <span>{project.liveLabel ?? 'Open Live Demo'}</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            ) : (
              <p className="max-w-md text-sm text-[#A1A7B3]">
                {project.linkNote}
              </p>
            )}

            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-white/[0.12] px-4 py-2.5 text-sm font-medium text-[#F4F5F7] transition-colors hover:border-white/30"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
