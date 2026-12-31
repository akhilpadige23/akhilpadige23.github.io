import { useEffect } from 'react';
import { X } from 'lucide-react';
import { AI_TOOLS_STACK, type ToolStackItem } from '../data/portfolio';

interface ToolsModalProps {
  open: boolean;
  onClose: () => void;
}

function ToolIcon({ id, color }: { id: ToolStackItem['id']; color: string }) {
  switch (id) {
    case 'chatgpt':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 3a4.5 4.5 0 0 1 3.9 2.25l2.6 4.5a4.5 4.5 0 0 1 0 4.5l-2.6 4.5A4.5 4.5 0 0 1 12 21a4.5 4.5 0 0 1-3.9-2.25l-2.6-4.5a4.5 4.5 0 0 1 0-4.5l2.6-4.5A4.5 4.5 0 0 1 12 3Z" />
          <circle cx="12" cy="12" r="2.75" />
        </svg>
      );
    case 'claude':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" aria-hidden="true">
          <line x1="12" y1="3" x2="12" y2="21" />
          <line x1="3.5" y1="12" x2="20.5" y2="12" />
          <line x1="6" y1="6" x2="18" y2="18" />
          <line x1="18" y1="6" x2="6" y2="18" />
        </svg>
      );
    case 'perplexity':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 3v18" />
          <path d="M6 7l6 5 6-5" />
          <path d="M6 17l6-5 6 5" />
          <rect x="4" y="6" width="16" height="12" rx="1.5" />
        </svg>
      );
    case 'antigravity':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M5 19L12 4l7 15" />
          <path d="M8.5 14.5c2.2-1.8 4.8-1.8 7 0" />
          <circle cx="12" cy="4" r="1.2" fill={color} stroke="none" />
        </svg>
      );
    case 'google-stitch':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="3.5" y="4" width="7" height="7" rx="1.5" />
          <rect x="13.5" y="4" width="7" height="11" rx="1.5" />
          <rect x="3.5" y="13.5" width="7" height="6.5" rx="1.5" />
          <line x1="13.5" y1="18.5" x2="20.5" y2="18.5" />
        </svg>
      );
    case 'google-ai-studio':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 3c.7 4.4 4.6 8.3 9 9-4.4.7-8.3 4.6-9 9-.7-4.4-4.6-8.3-9-9 4.4-.7 8.3-4.6 9-9Z" />
        </svg>
      );
    case 'vercel':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill={color} aria-hidden="true">
          <path d="M12 4L21 19.5H3L12 4Z" />
        </svg>
      );
    case 'render':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M5 19V5h8a4.5 4.5 0 0 1 0 9H5" />
          <circle cx="17.5" cy="17.5" r="2.25" fill={color} stroke="none" />
        </svg>
      );
    case 'supabase':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill={color} aria-hidden="true">
          <path d="M13.2 2.8a.6.6 0 0 0-1.07-.37L4.4 12.1a.7.7 0 0 0 .55 1.14h6.35l-.5 7.96a.6.6 0 0 0 1.07.37l7.73-9.67a.7.7 0 0 0-.55-1.14H12.7l.5-7.96Z" />
        </svg>
      );
  }
}

export function ToolsModal({ open, onClose }: ToolsModalProps) {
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

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="tools-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/82 p-4 backdrop-blur-sm sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-white/[0.12] bg-[#0E1117] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-white/[0.08] px-5 py-4 sm:px-7 sm:py-5">
          <div>
            <p className="font-mono text-xs tabular-nums text-purple-300">
              {AI_TOOLS_STACK.length} Tools & Platforms
            </p>
            <h3
              id="tools-modal-title"
              className="mt-1 font-display text-xl font-semibold tracking-tight text-[#F4F5F7] sm:text-2xl"
            >
              AI Tools & Platforms I Use
            </h3>
            <p className="mt-1 text-sm text-[#A1A7B3]">
              Tools that support my research, UI design, coding, backend, and deployment workflow.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close AI tools and platforms"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/[0.12] bg-[#141821] text-[#F4F5F7] transition-colors hover:border-white/30"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Tools Grid */}
        <div className="overflow-y-auto p-5 sm:p-7">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {AI_TOOLS_STACK.map((tool) => (
              <article
                key={tool.id}
                className={`flex flex-col rounded-xl border p-4 transition-transform duration-150 hover:-translate-y-0.5 ${tool.surfaceClass}`}
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/[0.1] bg-[#0B0D12]">
                    <ToolIcon id={tool.id} color={tool.accentHex} />
                  </div>
                  <div className="min-w-0">
                    <h4 className="font-display text-base font-semibold text-[#F4F5F7]">
                      {tool.name}
                    </h4>
                    <p
                      className="text-xs font-medium"
                      style={{ color: tool.accentHex }}
                    >
                      {tool.category}
                    </p>
                  </div>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[#B8BEC9]">
                  {tool.reason}
                </p>
              </article>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end border-t border-white/[0.08] px-5 py-3.5 sm:px-7">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[40px] rounded-lg border border-white/[0.12] px-4 py-2 text-sm font-medium text-[#F4F5F7] transition-colors hover:border-white/30"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
