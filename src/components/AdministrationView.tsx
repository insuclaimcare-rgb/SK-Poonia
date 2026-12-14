import { ArrowRight, CalendarCheck, CheckCircle2, FileText, MessagesSquare, X } from 'lucide-react';
import {
  BEFORE_ITEMS,
  FAQS_ADMINISTRATION,
  HERO_IMAGE_SRC,
  OVERVIEW_RESULTS,
  PROBLEM_BENTO_CARDS,
  SOLUTION_PILLARS,
  STAKEHOLDER_TRACKS,
  WORKSPACE_IMAGE_SRC,
  type StakeholderTrackId,
  type ViewMode,
} from '../data/content';
import { FaqSection } from './FaqSection';
import { IconGlyph } from './IconGlyph';
import { RegistrationSection, type SavedRegistration } from './RegistrationSection';
import { ResilientImage } from './ResilientImage';

interface AdministrationViewProps {
  viewMode: ViewMode;
  onSwitchView: (mode: ViewMode) => void;
  selectedChallenges: string[];
  selectedTrack: StakeholderTrackId;
  onSelectTrackAndRegister: (track: StakeholderTrackId) => void;
  onSelectTrack: (track: StakeholderTrackId) => void;
  onNavigateToRegister: () => void;
  onOpenAgendaModal: () => void;
  savedRegistration: SavedRegistration | null;
  onSubmitRegistration: (registration: SavedRegistration) => void;
  onResetRegistration: () => void;
  onOpenStarterKit: () => void;
}

export function AdministrationView({
  viewMode,
  onSwitchView,
  selectedChallenges,
  selectedTrack,
  onSelectTrackAndRegister,
  onSelectTrack,
  onNavigateToRegister,
  onOpenAgendaModal,
  savedRegistration,
  onSubmitRegistration,
  onResetRegistration,
  onOpenStarterKit,
}: AdministrationViewProps) {
  return (
    <main id="top" className="flex-1 flex flex-col">
      {/* HERO SECTION (Above the Fold) */}
      <section className="bg-emerald-deep border-b border-dark-primary-container py-10 md:py-16 px-4 md:px-8">
        <div className="max-w-7xl mx-auto flex flex-col gap-8">
          {/* View Mode Switcher */}
          <div className="flex justify-start">
            <div
              role="tablist"
              aria-label="Page View Mode"
              className="inline-flex items-center gap-1 p-1 rounded-lg bg-dark-surface-container-lowest border border-dark-primary-container"
            >
              <button
                type="button"
                role="tab"
                aria-selected={viewMode === 'webinar'}
                onClick={() => onSwitchView('webinar')}
                className={`px-3.5 py-1.5 rounded-md font-label text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                  viewMode === 'webinar'
                    ? 'bg-dark-secondary text-dark-on-secondary'
                    : 'text-dark-on-primary-container hover:text-dark-on-surface'
                }`}
              >
                Live Webinar
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={viewMode === 'administration'}
                onClick={() => onSwitchView('administration')}
                className={`px-3.5 py-1.5 rounded-md font-label text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                  viewMode === 'administration'
                    ? 'bg-dark-secondary text-dark-on-secondary'
                    : 'text-dark-on-primary-container hover:text-dark-on-surface'
                }`}
              >
                Administration Overview
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Left Column: Narrative & Primary CTA */}
            <div className="lg:col-span-7 flex flex-col justify-between gap-6">
              <div className="flex flex-col gap-5">
                <p className="font-label text-xs font-semibold uppercase tracking-wider text-dark-secondary">
                  Hospitals · Insurers &amp; TPAs · Corporate · Staff Training
                </p>

                <h1 className="font-display text-[32px] leading-[38px] lg:text-[54px] lg:leading-[60px] tracking-tight font-bold text-dark-on-surface text-balance">
                  Precision Healthcare Claims &amp; Administration—Zero Revenue Leakage.
                </h1>

                <p className="font-body text-base leading-relaxed text-dark-on-primary-container max-w-2xl text-pretty">
                  Al Masood FZE engineers clean-claim workflows, investigator audit defense, and
                  post-settlement reconciliation for medical institutions, payers, and healthcare
                  operations teams. Join our 90-minute live practical session to see real claim
                  files processed end-to-end.
                </p>
              </div>

              {/* Hero Conversion Focus Box */}
              <div className="p-6 rounded-lg bg-dark-surface-container-lowest/90 border border-dark-primary-container flex flex-col gap-4 max-w-2xl">
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={onNavigateToRegister}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded bg-dark-secondary text-dark-on-secondary hover:bg-gold-warm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dark-secondary transition-colors duration-150 font-label text-sm font-semibold whitespace-nowrap cursor-pointer min-h-[44px]"
                  >
                    <CalendarCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Enroll in Free Live Webinar</span>
                  </button>

                  <button
                    type="button"
                    onClick={onOpenAgendaModal}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded border border-dark-primary text-dark-primary bg-transparent hover:bg-dark-primary-container hover:text-dark-on-primary-container focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dark-primary transition-colors duration-150 font-label text-sm font-semibold whitespace-nowrap cursor-pointer min-h-[44px]"
                  >
                    <span>Inspect 360° Workflow</span>
                  </button>
                </div>

                <div className="flex flex-wrap items-center gap-5 pt-3 border-t border-dark-outline-variant text-dark-on-surface-variant text-sm font-body">
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-dark-secondary shrink-0" aria-hidden="true" />
                    <span>100% Free Live Session</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <FileText className="w-4 h-4 text-dark-secondary shrink-0" aria-hidden="true" />
                    <span>Real IPD &amp; Pre-Auth Case Files</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MessagesSquare className="w-4 h-4 text-dark-secondary shrink-0" aria-hidden="true" />
                    <span>Live Executive Q&amp;A</span>
                  </span>
                </div>
              </div>
            </div>

            {/* Right Column: Cinematic Visual & Live Metric Callout */}
            <div className="lg:col-span-5 flex flex-col">
              <div className="h-full rounded-xl overflow-hidden border border-dark-outline-variant bg-dark-surface-container-lowest flex flex-col justify-between">
                <ResilientImage
                  src={HERO_IMAGE_SRC}
                  alt="Al Masood FZE executive healthcare governance center with deep emerald marble and brushed gold accents"
                  fallbackTitle="Al Masood FZE Governance Center"
                  fallbackSubtitle="Executive Healthcare Claims Architecture"
                  className="w-full h-72 lg:h-full lg:min-h-[320px] object-cover flex-1"
                />
                <div className="p-6 bg-dark-surface-container-lowest border-t border-dark-outline-variant grid grid-cols-2 gap-4 shrink-0">
                  <div className="flex flex-col gap-1">
                    <span className="font-mono text-[26px] md:text-[28px] leading-none font-semibold text-dark-secondary tabular-nums">
                      98.4%
                    </span>
                    <span className="font-body text-xs md:text-sm text-dark-on-surface-variant">
                      First-pass clean claim rate
                    </span>
                  </div>
                  <div className="flex flex-col gap-1 border-l border-dark-outline-variant pl-4">
                    <span className="font-mono text-[26px] md:text-[28px] leading-none font-semibold text-dark-primary tabular-nums">
                      48 Hrs
                    </span>
                    <span className="font-body text-xs md:text-sm text-dark-on-surface-variant">
                      Audit query resolution SLA
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 1: THE PROBLEM (Bento Grid) */}
      <section
        id="problem"
        className="bg-dark-surface py-12 md:py-16 px-4 md:px-8 border-b border-dark-outline-variant scroll-mt-16"
      >
        <div className="max-w-7xl mx-auto flex flex-col gap-10">
          <div className="flex flex-col gap-2 max-w-3xl">
            <span className="font-label text-xs font-semibold uppercase tracking-wider text-dark-secondary">
              01. The Operational Problem
            </span>
            <h2 className="font-display text-[28px] md:text-[42px] leading-tight font-semibold text-dark-on-surface text-balance">
              Why Healthcare Revenue &amp; Claim Settlements Stall
            </h2>
            <p className="font-body text-base leading-relaxed text-dark-on-surface-variant text-pretty">
              Across hospitals, TPAs, and corporate health desks, fragmented documentation and
              reactive billing turn earned clinical revenue into delayed or written-off receivables.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
            {PROBLEM_BENTO_CARDS.map((card) => (
              <article
                key={card.id}
                className={`${card.colSpan} h-full flex flex-col justify-between gap-4 p-6 md:p-8 rounded-lg border border-dark-outline-variant ${
                  card.surfaceVariant === 'container'
                    ? 'bg-dark-surface-container'
                    : 'bg-dark-surface-container-low'
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex flex-col gap-1">
                    <span
                      className={`font-mono text-[28px] leading-none font-semibold tabular-nums ${
                        card.accentTone === 'gold' ? 'text-dark-secondary' : 'text-dark-primary'
                      }`}
                    >
                      {card.stat}
                    </span>
                    <h3 className="font-title text-xl font-semibold text-dark-on-surface">
                      {card.title}
                    </h3>
                  </div>
                  <IconGlyph
                    name={card.iconName}
                    className={`w-7 h-7 shrink-0 ${
                      card.accentTone === 'gold' ? 'text-dark-secondary' : 'text-dark-primary'
                    }`}
                  />
                </div>
                <p className="font-body text-sm md:text-base leading-relaxed text-dark-on-surface-variant text-pretty">
                  {card.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 2: THE SOLUTION (360° Architecture & Audience Bento) */}
      <section
        id="solution"
        className="bg-dark-surface-container-lowest py-12 md:py-16 px-4 md:px-8 border-b border-dark-outline-variant scroll-mt-16"
      >
        <div className="max-w-7xl mx-auto flex flex-col gap-10">
          <div className="flex flex-col gap-2 max-w-3xl">
            <span className="font-label text-xs font-semibold uppercase tracking-wider text-dark-secondary">
              02. The Al Masood FZE Solution
            </span>
            <h2 className="font-display text-[28px] md:text-[42px] leading-tight font-semibold text-dark-on-surface text-balance">
              From Reactive Filing to 360° Claims Governance
            </h2>
            <p className="font-body text-base leading-relaxed text-dark-on-surface-variant text-pretty">
              We replace ad-hoc clerical uploads with a disciplined pre-submission audit, structured
              payer communication, and automated financial closure.
            </p>
          </div>

          {/* Before vs. After High-Contrast Comparison Bento */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Before Column (5 cols) */}
            <article className="lg:col-span-5 flex flex-col justify-between gap-6 p-6 md:p-8 rounded-lg bg-dark-surface-container border border-dark-outline-variant">
              <div className="flex flex-col gap-4">
                <span className="font-label text-xs font-semibold uppercase tracking-wider text-dark-on-surface-variant">
                  Conventional Clerical Desk
                </span>
                <h3 className="font-headline text-2xl md:text-[28px] leading-snug font-semibold text-dark-on-surface">
                  Before Al Masood FZE
                </h3>
                <ul className="flex flex-col gap-4 pt-2">
                  {BEFORE_ITEMS.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <X className="w-5 h-5 text-dark-error shrink-0 mt-0.5" aria-hidden="true" />
                      <span className="font-body text-sm leading-relaxed text-dark-on-surface-variant">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-md overflow-hidden border border-dark-outline-variant">
                <ResilientImage
                  src={WORKSPACE_IMAGE_SRC}
                  alt="Executive healthcare administration workspace with emerald leather blotter and gold instruments"
                  fallbackTitle="Claims Governance Desk"
                  fallbackSubtitle="Structured Audit & Reconciliation"
                  className="w-full h-44 object-cover"
                />
              </div>
            </article>

            {/* After Column (7 cols - Featured Deep Emerald) */}
            <article className="lg:col-span-7 flex flex-col justify-between gap-6 p-6 md:p-8 rounded-lg bg-emerald-deep border border-dark-secondary">
              <div className="flex flex-col gap-4">
                <span className="font-label text-xs font-semibold uppercase tracking-wider text-dark-secondary">
                  Al Masood FZE Standard
                </span>
                <h3 className="font-headline text-2xl md:text-[28px] leading-snug font-semibold text-dark-on-surface">
                  After: 360° Revenue &amp; Claims Architecture
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                  {SOLUTION_PILLARS.map((pillar) => (
                    <div
                      key={pillar.id}
                      className="p-4 rounded bg-dark-surface-container-lowest/70 border border-dark-primary-container flex flex-col gap-1.5"
                    >
                      <IconGlyph name={pillar.iconName} className="w-5 h-5 text-dark-secondary" />
                      <h4 className="font-title text-base font-semibold text-dark-on-surface">
                        {pillar.shortTitle}
                      </h4>
                      <p className="font-body text-sm text-dark-on-primary-container">
                        {pillar.overviewDescription}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-dark-primary-container">
                <span className="font-body text-sm text-dark-on-primary-container">
                  See this exact 4-pillar system executed live on real anonymized claim files.
                </span>
                <button
                  type="button"
                  onClick={onNavigateToRegister}
                  className="inline-flex items-center gap-1.5 font-label text-sm font-semibold text-dark-secondary hover:text-gold-warm transition-colors duration-150 whitespace-nowrap cursor-pointer"
                >
                  <span>Reserve Your Seat</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </article>
          </div>

          {/* 4 Stakeholder Pathways Bento */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
            {STAKEHOLDER_TRACKS.map((track) => (
              <article
                key={track.id}
                className="h-full flex flex-col justify-between gap-5 p-6 rounded-lg bg-dark-surface-container-low border border-dark-outline-variant"
              >
                <div className="flex flex-col gap-2.5">
                  <IconGlyph name={track.iconName} className="w-7 h-7 text-dark-secondary" />
                  <h3 className="font-title text-lg font-semibold text-dark-on-surface">
                    {track.title}
                  </h3>
                  <p className="font-body text-sm leading-relaxed text-dark-on-surface-variant">
                    {track.overviewDescription}
                  </p>
                </div>
                <footer className="pt-3 border-t border-dark-outline-variant">
                  <button
                    type="button"
                    onClick={() => onSelectTrackAndRegister(track.id)}
                    className="inline-flex items-center gap-1.5 font-label text-sm font-semibold text-dark-secondary hover:text-gold-warm transition-colors duration-150 whitespace-nowrap cursor-pointer"
                  >
                    <span>{track.ctaLabel}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </footer>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3: THE RESULT & WEBINAR REGISTRATION */}
      <section
        id="results"
        className="bg-dark-surface py-12 md:py-16 px-4 md:px-8 border-b border-dark-outline-variant scroll-mt-16"
      >
        <div className="max-w-7xl mx-auto flex flex-col gap-10">
          <div className="flex flex-col gap-2 max-w-3xl">
            <span className="font-label text-xs font-semibold uppercase tracking-wider text-dark-secondary">
              03. Verified Results
            </span>
            <h2 className="font-display text-[28px] md:text-[42px] leading-tight font-semibold text-dark-on-surface text-balance">
              Measurable Financial Integrity Across Every Claim Cycle
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {OVERVIEW_RESULTS.map((result, idx) => (
              <article
                key={result.id}
                className={`h-full p-6 md:p-8 rounded-lg border flex flex-col justify-between gap-4 ${
                  result.featured
                    ? 'bg-emerald-deep border-dark-primary-container'
                    : 'bg-dark-surface-container border-dark-outline-variant'
                }`}
              >
                <span
                  className={`font-mono text-[28px] leading-none font-semibold tabular-nums ${
                    idx === 2 ? 'text-dark-primary' : 'text-dark-secondary'
                  }`}
                >
                  {result.stat}
                </span>
                <div className="flex flex-col gap-1.5">
                  <h3 className="font-title text-xl font-semibold text-dark-on-surface">
                    {result.title}
                  </h3>
                  <p
                    className={`font-body text-sm leading-relaxed ${
                      result.featured
                        ? 'text-dark-on-primary-container'
                        : 'text-dark-on-surface-variant'
                    }`}
                  >
                    {result.description}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <RegistrationSection
            viewMode="administration"
            selectedTrack={selectedTrack}
            onSelectTrack={onSelectTrack}
            selectedChallenges={selectedChallenges}
            savedRegistration={savedRegistration}
            onSubmitRegistration={onSubmitRegistration}
            onResetRegistration={onResetRegistration}
            onOpenStarterKit={onOpenStarterKit}
          />
        </div>
      </section>

      {/* SECTION 4: FAQ */}
      <FaqSection items={FAQS_ADMINISTRATION} />
    </main>
  );
}
