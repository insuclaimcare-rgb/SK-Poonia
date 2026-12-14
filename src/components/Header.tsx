import { ArrowRight, Landmark } from 'lucide-react';
import type { ViewMode } from '../data/content';

interface HeaderProps {
  viewMode: ViewMode;
  countdownFormatted: string;
  onNavigateToRegister: () => void;
}

export function Header({ viewMode, countdownFormatted, onNavigateToRegister }: HeaderProps) {
  const navLinks =
    viewMode === 'webinar'
      ? [
          { href: '#problem', label: 'Who Needs This' },
          { href: '#solution', label: "What You'll Discover" },
          { href: '#results', label: 'Results & Bonuses' },
          { href: '#faq', label: 'FAQ' },
        ]
      : [
          { href: '#problem', label: 'The Problem' },
          { href: '#solution', label: 'The Solution' },
          { href: '#results', label: 'Results' },
          { href: '#faq', label: 'FAQ' },
        ];

  return (
    <>
      {/* Top Announcement / Urgency Strip (scrolls cleanly to preserve mobile sticky budget) */}
      {viewMode === 'webinar' ? (
        <div className="bg-emerald-deep border-b border-dark-primary-container px-4 md:px-6 py-2">
          <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2 text-xs md:text-sm">
              <span className="font-label font-semibold uppercase tracking-wider text-dark-primary whitespace-nowrap shrink-0">
                Free for First 100 Seats
              </span>
              <span aria-hidden="true" className="text-dark-on-primary-container hidden sm:inline">
                ·
              </span>
              <p className="font-body text-dark-on-surface hidden sm:block">
                90-Minute Live Practical Session on Healthcare Claims Governance &amp; Administration
              </p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <span className="font-label text-xs font-semibold uppercase tracking-wider text-dark-on-primary-container whitespace-nowrap">
                <span className="hidden sm:inline">Registration Closing In</span>
                <span className="sm:hidden">Closes</span>
              </span>
              <span
                id="top-countdown"
                className="font-mono text-sm font-semibold text-dark-secondary tabular-nums"
              >
                {countdownFormatted}
              </span>
            </div>
          </div>
        </div>
      ) : (
        <div className="bg-emerald-deep border-b border-dark-primary-container px-4 md:px-6 py-2">
          <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2 text-xs md:text-sm">
              <span className="font-label font-semibold uppercase tracking-wider text-dark-primary whitespace-nowrap shrink-0">
                Live Practical Webinar
              </span>
              <span aria-hidden="true" className="text-dark-on-primary-container hidden sm:inline">
                ·
              </span>
              <p className="font-body text-dark-on-surface">
                90-Minute Healthcare Claims &amp; Revenue Governance Walkthrough — Thursday, 7:00 PM GST
              </p>
            </div>
            <a
              href="#webinar-register"
              onClick={(e) => {
                e.preventDefault();
                onNavigateToRegister();
              }}
              className="inline-flex items-center gap-1.5 text-sm font-label font-semibold text-dark-secondary hover:text-gold-warm transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              <span>Includes Free Claims Governance Starter Kit</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      )}

      {/* Sticky Navigation Header (3-Zone Contract) */}
      <header className="sticky top-0 z-40 bg-dark-surface-container-lowest/95 backdrop-blur-sm border-b border-dark-outline-variant">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-3 md:py-4 flex items-center justify-between gap-4 md:gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#top"
            className="flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dark-secondary rounded"
          >
            <span className="w-9 h-9 rounded bg-emerald-deep border border-dark-secondary flex items-center justify-center shrink-0 text-dark-secondary">
              <Landmark className="w-4 h-4" aria-hidden="true" />
            </span>
            <span className="font-headline text-lg font-semibold text-dark-on-surface tracking-tight">
              Al Masood FZE
            </span>
          </a>

          {/* Zone 2: 4 Single-line Navigation Links */}
          <nav aria-label="Primary" className="hidden lg:flex items-center gap-7">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="font-label text-sm font-semibold text-dark-on-surface-variant hover:text-dark-on-surface hover:underline underline-offset-4 transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: 1 Primary Action */}
          <button
            type="button"
            onClick={onNavigateToRegister}
            className="inline-flex items-center justify-center px-4 md:px-5 py-2.5 rounded bg-dark-secondary text-dark-on-secondary hover:bg-gold-warm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dark-secondary transition-colors duration-150 font-label text-xs md:text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer min-h-[40px]"
          >
            <span className="hidden sm:inline">Enroll in Free Live Webinar</span>
            <span className="sm:hidden">Enroll Free</span>
          </button>
        </div>
      </header>
    </>
  );
}
