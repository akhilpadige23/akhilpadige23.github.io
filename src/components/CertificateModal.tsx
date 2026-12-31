import { useEffect } from 'react';
import { ArrowUpRight, Lock, ShieldCheck, X } from 'lucide-react';
import type { CertificationItem } from '../data/portfolio';

interface CertificateModalProps {
  certificate: CertificationItem | null;
  onClose: () => void;
}

export function CertificateModal({
  certificate,
  onClose,
}: CertificateModalProps) {
  useEffect(() => {
    if (!certificate) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [certificate, onClose]);

  if (!certificate) return null;

  const isGold = certificate.accentTone === 'gold';
  const accentText = isGold ? 'text-amber-300' : 'text-teal-300';
  const accentBorder = isGold ? 'border-amber-400/25' : 'border-teal-400/25';
  const accentButton = isGold
    ? 'bg-amber-400 text-[#090A0D] hover:bg-amber-300'
    : 'bg-teal-400 text-[#090A0D] hover:bg-teal-300';

  const blockInteraction = (e: React.SyntheticEvent) => {
    e.preventDefault();
  };

  const pdfViewerSrc = `${certificate.fileUrl}#toolbar=0&navpanes=0&scrollbar=0&view=FitH`;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="certificate-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm sm:p-6"
      onClick={onClose}
    >
      <div
        className={`relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border bg-[#0E1117] shadow-2xl ${accentBorder}`}
        onClick={(e) => e.stopPropagation()}
        onContextMenu={blockInteraction}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-white/[0.08] px-5 py-4 sm:px-6">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#A1A7B3]">
              <span className={accentText}>{certificate.type}</span>
              <span aria-hidden="true">·</span>
              <span>{certificate.issuedDate}</span>
            </div>
            <h3
              id="certificate-modal-title"
              className="mt-1 font-display text-lg font-semibold tracking-tight text-[#F4F5F7] sm:text-xl"
            >
              {certificate.title}
            </h3>
            <p className="mt-0.5 text-sm text-[#A1A7B3]">
              {certificate.issuer}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close certificate preview"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/[0.12] bg-[#141821] text-[#F4F5F7] transition-colors hover:border-white/30"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Protected Preview Frame (view-only, no download/print buttons) */}
        <div className="overflow-y-auto p-4 sm:p-6">
          <div
            className="certificate-protected relative overflow-hidden rounded-xl border border-white/[0.1] bg-[#0B0D12]"
            onContextMenu={blockInteraction}
            onDragStart={blockInteraction}
          >
            {certificate.fileType === 'image' ? (
              <img
                src={certificate.fileUrl}
                alt={`${certificate.title} issued by ${certificate.issuer}`}
                draggable={false}
                referrerPolicy="no-referrer"
                onContextMenu={blockInteraction}
                onDragStart={blockInteraction}
                className="pointer-events-none block h-auto w-full select-none object-contain"
              />
            ) : (
              <div className="relative aspect-[1.414/1] w-full bg-white">
                <iframe
                  src={pdfViewerSrc}
                  title={`${certificate.title} preview`}
                  tabIndex={-1}
                  className="pointer-events-none h-full w-full border-0 select-none"
                />
                {/* Protective overlay blocks right-click save/print and drag gestures */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 z-10 select-none bg-transparent"
                  onContextMenu={blockInteraction}
                  onDragStart={blockInteraction}
                />
              </div>
            )}
          </div>

          {/* Optional highlights listed directly on the certificate */}
          {certificate.highlights && certificate.highlights.length > 0 ? (
            <div className="mt-5 border-t border-white/[0.08] pt-4">
              <p className="text-xs font-medium text-[#D4D8E0]">
                Covered Topics
              </p>
              <ul className="mt-2 grid gap-1.5 text-sm text-[#A1A7B3] sm:grid-cols-2">
                {certificate.highlights.map((item) => (
                  <li key={item} className="leading-relaxed">
                    <span aria-hidden="true" className={`mr-2 ${accentText}`}>
                      ·
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          {/* Footer: Privacy notice + Official verification link (when available) */}
          <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-4">
            <div className="space-y-1 text-xs text-[#9AA2B0]">
              <p className="inline-flex items-center gap-1.5">
                <Lock className="h-3.5 w-3.5 shrink-0 text-[#A1A7B3]" />
                <span>
                  View-only preview. Download and print controls are disabled for certificate privacy.
                </span>
              </p>
              {certificate.credentialId ? (
                <p className="font-mono text-xs tabular-nums text-[#C2C7D1]">
                  Credential ID: {certificate.credentialId}
                </p>
              ) : null}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {certificate.verifyUrl ? (
                <a
                  href={certificate.verifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex min-h-[40px] items-center gap-2 whitespace-nowrap rounded-lg px-4 py-2 text-sm font-medium transition-colors ${accentButton}`}
                >
                  <ShieldCheck className="h-4 w-4" />
                  <span>{certificate.verifyLabel ?? 'Verify Credential'}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              ) : null}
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
      </div>
    </div>
  );
}
