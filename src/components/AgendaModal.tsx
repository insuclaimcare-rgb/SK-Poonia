import { useEffect } from 'react';
import { CalendarCheck, Clock, X } from 'lucide-react';
import { SOLUTION_PILLARS } from '../data/content';
import { IconGlyph } from './IconGlyph';

interface AgendaModalProps {
  isOpen: boolean;
  onClose: () => void;
  onProceedToRegister: () => void;
}

export function AgendaModal({ isOpen, onClose, onProceedToRegister }: AgendaModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="agenda-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-xl bg-dark-surface-container-lowest border border-dark-secondary p-6 md:p-8 flex flex-col gap-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-dark-outline-variant pb-4">
          <div className="flex flex-col gap-1">
            <span className="font-label text-xs font-semibold uppercase tracking-wider text-dark-secondary">
              90-Minute Live Practical Walkthrough
            </span>
            <h2
              id="agenda-modal-title"
              className="font-headline text-2xl font-semibold text-dark-on-surface"
            >
              360° Claims Governance Session Agenda
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close walkthrough agenda"
            className="p-2 rounded border border-dark-outline-variant text-dark-on-surface-variant hover:text-dark-on-surface hover:border-dark-secondary transition-colors cursor-pointer min-w-[40px] min-h-[40px] flex items-center justify-center"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex flex-col gap-3">
          {SOLUTION_PILLARS.map((pillar, index) => (
            <div
              key={pillar.id}
              className="p-4 rounded-lg bg-dark-surface-container border border-dark-outline-variant flex flex-col sm:flex-row sm:items-start justify-between gap-3"
            >
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded bg-emerald-deep border border-dark-primary-container flex items-center justify-center text-dark-secondary shrink-0">
                  <IconGlyph name={pillar.iconName} className="w-5 h-5" />
                </div>
                <div className="flex flex-col gap-1">
                  <span className="font-label text-xs font-semibold uppercase tracking-wider text-dark-primary">
                    0{index + 1}. {pillar.shortTitle}
                  </span>
                  <p className="font-body text-sm text-dark-on-surface-variant">
                    {pillar.overviewDescription}
                  </p>
                  <span className="font-body text-xs text-dark-secondary">
                    Included Artifact: {pillar.deliverable}
                  </span>
                </div>
              </div>
              <div className="inline-flex items-center gap-1.5 font-mono text-xs text-dark-secondary tabular-nums whitespace-nowrap shrink-0">
                <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{pillar.timeWindow}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-dark-outline-variant">
          <span className="font-mono text-xs text-dark-on-surface-variant">
            20 Dec 2026 · 7:00 PM GST · Live on Zoom
          </span>
          <button
            type="button"
            onClick={() => {
              onClose();
              onProceedToRegister();
            }}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded bg-dark-secondary text-dark-on-secondary hover:bg-gold-warm transition-colors font-label text-sm font-semibold cursor-pointer min-h-[40px]"
          >
            <CalendarCheck className="w-4 h-4" aria-hidden="true" />
            <span>Enroll in Free Live Webinar</span>
          </button>
        </div>
      </div>
    </div>
  );
}
