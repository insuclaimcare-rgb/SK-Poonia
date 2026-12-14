import { useEffect, useState } from 'react';
import { Check, Copy, Download, FileCheck2, X } from 'lucide-react';
import { STARTER_KIT_CHECKLIST, STARTER_KIT_PROMPTS } from '../data/content';

interface StarterKitModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function StarterKitModal({ isOpen, onClose }: StarterKitModalProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleCopyPrompt = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 2000);
    } catch {
      setCopiedId(null);
    }
  };

  const handleDownloadKit = () => {
    const lines = [
      'AL MASOOD FZE — CLAIMS GOVERNANCE STARTER KIT',
      'Healthcare Management Administration & Claims Processing Governance',
      '====================================================================',
      '',
      'PART 1: 6-STEP CLEAN CLAIM & AUDIT DEFENSE CHECKLIST',
      ...STARTER_KIT_CHECKLIST.map((item, idx) => `${idx + 1}. [ ] ${item}`),
      '',
      'PART 2: 5 OPERATIONAL CLAIMS AI WORKFLOW PROMPTS',
      ...STARTER_KIT_PROMPTS.flatMap((item) => [
        '',
        item.title,
        `Use Case: ${item.useCase}`,
        `Prompt: ${item.prompt}`,
      ]),
    ];

    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Al_Masood_FZE_Claims_Governance_Starter_Kit.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="kit-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-xl bg-dark-surface-container-lowest border border-dark-secondary p-6 md:p-8 flex flex-col gap-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-dark-outline-variant pb-4">
          <div className="flex flex-col gap-1">
            <span className="font-label text-xs font-semibold uppercase tracking-wider text-dark-secondary">
              Attendee Bonus Unlocked
            </span>
            <h2
              id="kit-modal-title"
              className="font-headline text-2xl font-semibold text-dark-on-surface"
            >
              Claims Governance Starter Kit &amp; 5 AI Prompts
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close starter kit"
            className="p-2 rounded border border-dark-outline-variant text-dark-on-surface-variant hover:text-dark-on-surface hover:border-dark-secondary transition-colors cursor-pointer min-w-[40px] min-h-[40px] flex items-center justify-center"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="p-4 rounded-lg bg-emerald-deep border border-dark-primary-container flex flex-col gap-3">
          <div className="flex items-center gap-2 text-dark-secondary">
            <FileCheck2 className="w-5 h-5" aria-hidden="true" />
            <h3 className="font-title text-base font-semibold text-dark-on-surface">
              Pre-Submission &amp; Settlement Verification Checklist
            </h3>
          </div>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
            {STARTER_KIT_CHECKLIST.map((item) => (
              <li key={item} className="font-body text-xs text-dark-on-primary-container leading-relaxed">
                · {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-3">
          <h3 className="font-title text-base font-semibold text-dark-on-surface">
            5 Operational Claims AI Workflow Prompts
          </h3>
          {STARTER_KIT_PROMPTS.map((item) => {
            const isCopied = copiedId === item.id;
            return (
              <div
                key={item.id}
                className="p-4 rounded-lg bg-dark-surface-container border border-dark-outline-variant flex flex-col gap-2"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-col">
                    <span className="font-title text-sm font-semibold text-dark-on-surface">
                      {item.title}
                    </span>
                    <span className="font-body text-xs text-dark-primary">{item.useCase}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopyPrompt(item.id, item.prompt)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded border border-dark-outline-variant text-xs font-label font-semibold text-dark-secondary hover:border-dark-secondary transition-colors cursor-pointer min-h-[34px]"
                  >
                    {isCopied ? (
                      <>
                        <Check className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Copy Prompt</span>
                      </>
                    )}
                  </button>
                </div>
                <p className="font-mono text-xs leading-relaxed text-dark-on-surface-variant bg-dark-surface-container-lowest p-3 rounded border border-dark-outline-variant">
                  {item.prompt}
                </p>
              </div>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-dark-outline-variant">
          <span className="font-body text-xs text-dark-on-surface-variant">
            Prepared by Al Masood FZE Claims Governance Team
          </span>
          <button
            type="button"
            onClick={handleDownloadKit}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded bg-dark-secondary text-dark-on-secondary hover:bg-gold-warm transition-colors font-label text-sm font-semibold cursor-pointer min-h-[40px]"
          >
            <Download className="w-4 h-4" aria-hidden="true" />
            <span>Download Starter Kit (.txt)</span>
          </button>
        </div>
      </div>
    </div>
  );
}
