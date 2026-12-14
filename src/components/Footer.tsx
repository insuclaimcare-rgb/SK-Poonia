import { Landmark } from 'lucide-react';
import type { ViewMode } from '../data/content';

interface FooterProps {
  viewMode: ViewMode;
  onSwitchView: (mode: ViewMode) => void;
  onNavigateToRegister: () => void;
}

export function Footer({ viewMode, onSwitchView, onNavigateToRegister }: FooterProps) {
  return (
    <footer className="bg-emerald-deep border-t border-dark-primary-container py-8 px-4 md:px-8">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
        <div className="flex items-center gap-2.5">
          <Landmark className="w-5 h-5 text-dark-secondary shrink-0" aria-hidden="true" />
          <span className="font-headline text-lg font-semibold text-dark-on-surface whitespace-nowrap">
            Al Masood FZE
          </span>
        </div>

        <p className="font-body text-sm text-dark-on-primary-container">
          Healthcare Management Administration &amp; Claims Processing Governance
        </p>

        <div className="flex flex-wrap items-center justify-center gap-5">
          <button
            type="button"
            onClick={() => {
              onSwitchView(viewMode === 'webinar' ? 'administration' : 'webinar');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="font-label text-sm font-semibold text-dark-primary hover:text-dark-on-surface transition-colors duration-150 whitespace-nowrap cursor-pointer"
          >
            {viewMode === 'webinar' ? 'Administration Overview' : 'Live Webinar Landing'}
          </button>
          <button
            type="button"
            onClick={onNavigateToRegister}
            className="font-label text-sm font-semibold text-dark-secondary hover:text-gold-warm transition-colors duration-150 whitespace-nowrap cursor-pointer"
          >
            Enroll in Free Live Webinar
          </button>
        </div>
      </div>
    </footer>
  );
}
