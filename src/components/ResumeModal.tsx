import { useEffect } from 'react';
import { Printer, X } from 'lucide-react';
import {
  CERTIFICATIONS,
  EDUCATION,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
} from '../data/portfolio';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!open) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-white/[0.12] bg-[#0F1218] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 border-b border-white/[0.08] px-6 py-4">
          <div>
            <h3
              id="resume-modal-title"
              className="font-display text-lg font-semibold text-[#F4F5F7]"
            >
              Resume Summary Preview
            </h3>
            <p className="text-xs text-[#A1A7B3]">
              Compiled from verified portfolio details — upload public/resume.pdf for your custom PDF.
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg bg-[#F4F5F7] px-3.5 py-2 text-xs font-medium text-[#090A0D] transition-colors hover:bg-blue-400"
            >
              <Printer className="h-3.5 w-3.5" />
              <span>Print / Save PDF</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume preview"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.12] text-[#F4F5F7] transition-colors hover:border-white/30"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="overflow-y-auto p-6 sm:p-8">
          <article
            id="printable-resume"
            className="rounded-xl border border-white/[0.08] bg-[#141821] p-6 text-[#E6E9EF] sm:p-8"
          >
            <header className="border-b border-white/[0.1] pb-5">
              <h2 className="font-display text-2xl font-bold tracking-tight text-white">
                {PROFILE.name}
              </h2>
              <p className="mt-1 text-sm font-medium text-blue-400">
                {PROFILE.shortRole}
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#A1A7B3]">
                <span>{PROFILE.email}</span>
                <span aria-hidden="true">·</span>
                <span>{PROFILE.githubHandle}</span>
                <span aria-hidden="true">·</span>
                <span>{PROFILE.linkedinLabel}</span>
              </div>
            </header>

            <section className="mt-5">
              <h3 className="font-display text-xs font-semibold tracking-wider text-blue-400">
                Education
              </h3>
              <div className="mt-2.5 space-y-3">
                {EDUCATION.map((edu) => (
                  <div
                    key={edu.id}
                    className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline"
                  >
                    <div>
                      <p className="text-sm font-semibold text-white">
                        {edu.institution}
                      </p>
                      <p className="text-xs text-[#C2C7D1]">{edu.program}</p>
                    </div>
                    <p className="font-mono text-xs tabular-nums text-[#A1A7B3]">
                      {edu.highlight
                        ? `${edu.highlightLabel ? `${edu.highlightLabel}: ` : ''}${edu.highlight} · ${edu.period}`
                        : edu.period}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <section className="mt-6 border-t border-white/[0.08] pt-5">
              <h3 className="font-display text-xs font-semibold tracking-wider text-blue-400">
                Technical Skills
              </h3>
              <div className="mt-2.5 grid gap-2 text-xs text-[#C2C7D1] sm:grid-cols-2">
                {SKILL_GROUPS.flatMap((group) => group.items).map((skill) => (
                  <div key={skill.name}>
                    <span className="font-medium text-white">{skill.name}</span>
                    {skill.note ? (
                      <span className="text-[#A1A7B3]"> — {skill.note}</span>
                    ) : null}
                  </div>
                ))}
              </div>
            </section>

            <section className="mt-6 border-t border-white/[0.08] pt-5">
              <h3 className="font-display text-xs font-semibold tracking-wider text-blue-400">
                Projects
              </h3>
              <div className="mt-2.5 space-y-3">
                {PROJECTS.map((project) => (
                  <div key={project.id}>
                    <div className="flex flex-wrap items-baseline gap-2">
                      <p className="text-sm font-semibold text-white">
                        {project.title}
                      </p>
                      <span className="text-xs text-[#A1A7B3]">
                        · {project.statusLabel}
                      </span>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[#C2C7D1]">
                      {project.summary}
                    </p>
                    {project.liveUrl ? (
                      <p className="mt-0.5 text-xs text-blue-400">
                        {project.liveUrl}
                      </p>
                    ) : null}
                  </div>
                ))}
              </div>
            </section>

            <section className="mt-6 border-t border-white/[0.08] pt-5">
              <h3 className="font-display text-xs font-semibold tracking-wider text-blue-400">
                Certifications
              </h3>
              <div className="mt-2 space-y-1.5 text-xs text-[#C2C7D1]">
                {CERTIFICATIONS.map((cert) => (
                  <p key={cert.id}>
                    <span className="font-medium text-white">{cert.title}</span> — {cert.issuer} ({cert.issuedDate})
                    {cert.credentialId ? ` · ID: ${cert.credentialId}` : ''}
                  </p>
                ))}
              </div>
            </section>
          </article>
        </div>
      </div>
    </div>
  );
}
