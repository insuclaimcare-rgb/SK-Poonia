import { CalendarCheck, CheckCircle2, Play } from 'lucide-react';
import {
  EMPATHY_CHALLENGES,
  FAQS_WEBINAR,
  HERO_IMAGE_SRC,
  SOLUTION_PILLARS,
  STAKEHOLDER_TRACKS,
  WEBINAR_RESULTS,
  WORKSPACE_IMAGE_SRC,
  type StakeholderTrackId,
  type ViewMode,
} from '../data/content';
import { FaqSection } from './FaqSection';
import { IconGlyph } from './IconGlyph';
import { RegistrationSection, type SavedRegistration } from './RegistrationSection';
import { ResilientImage } from './ResilientImage';

interface WebinarViewProps {
  viewMode: ViewMode;
  onSwitchView: (mode: ViewMode) => void;
  countdownFormatted: string;
  selectedChallenges: string[];
  onToggleChallenge: (id: string) => void;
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

export function WebinarView({
  viewMode,
  onSwitchView,
  countdownFormatted,
  selectedChallenges,
  onToggleChallenge,
  selectedTrack,
  onSelectTrackAndRegister,
  onSelectTrack,
  onNavigateToRegister,
  onOpenAgendaModal,
  savedRegistration,
  onSubmitRegistration,
  onResetRegistration,
  onOpenStarterKit,
}: WebinarViewProps) {
  const uniqueModules = Array.from(
    new Set(
      EMPATHY_CHALLENGES.filter((c) => selectedChallenges.includes(c.id)).map(
        (c) => c.coveredInModule,
      ),
    ),
  );

  return (
    <main id="top" className="flex-1 flex flex-col">
      {/* HERO SECTION (Reference-Inspired Webinar Conversion Layout) */}
      <section className="bg-emerald-deep border-b border-dark-primary-container py-10 md:py-16 px-4 md:px-8">
        <div className="max-w-7xl mx-auto flex flex-col gap-8 md:gap-10">
          {/* View Mode Switcher */}
          <div className="flex justify-center">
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

          {/* Centered Editorial Headline Block */}
          <div className="flex flex-col items-center text-center gap-4 max-w-4xl mx-auto">
            <p className="font-label text-xs font-semibold uppercase tracking-wider text-dark-secondary">
              Attention · Hospitals · Insurers &amp; TPAs · Corporate Clients · Claims Staff
            </p>

            <h1 className="font-display text-[32px] leading-[38px] md:text-[56px] md:leading-[62px] tracking-tight font-bold text-dark-on-surface text-balance">
              Master Healthcare Claims &amp; Administration—With Zero Revenue Leakage.
            </h1>

            <p className="font-body text-sm md:text-base leading-relaxed text-dark-on-primary-container max-w-2xl text-pretty">
              See how hospitals, payers, and administrative teams eliminate avoidable claim
              rejections, close investigator audits in 48 hours, and reconcile 10% TDS &amp; bulk
              UTR settlements—live on real claim files.
            </p>
          </div>

          {/* 2-Column Hero Bento: Video/Session Details Left + Registration/Countdown Right */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Left (7 cols): Preview Visual + 4-Cell Session Metadata Grid */}
            <div className="lg:col-span-7 flex flex-col gap-4">
              <div className="relative rounded-xl overflow-hidden border border-dark-primary-container bg-dark-surface-container-lowest flex-1 min-h-[220px] md:min-h-[300px]">
                <ResilientImage
                  src={HERO_IMAGE_SRC}
                  alt="Al Masood FZE executive healthcare governance briefing preview"
                  fallbackTitle="Al Masood FZE Governance Center"
                  fallbackSubtitle="90-Minute Live Practical Walkthrough"
                  className="w-full h-56 md:h-80 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-emerald-deep/90 via-emerald-deep/45 to-emerald-deep/30 flex flex-col items-center justify-center gap-3 p-6 text-center">
                  <button
                    type="button"
                    onClick={onOpenAgendaModal}
                    aria-label="Preview 90-minute live webinar agenda"
                    className="w-14 h-14 md:w-16 md:h-16 rounded-full bg-dark-secondary text-dark-on-secondary flex items-center justify-center hover:bg-gold-warm transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dark-secondary"
                  >
                    <Play className="w-7 h-7 fill-current ml-0.5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={onOpenAgendaModal}
                    className="font-label text-xs md:text-sm font-semibold text-dark-on-surface bg-dark-surface-container-lowest/90 hover:border-dark-secondary px-4 py-1.5 rounded-md border border-dark-outline-variant transition-colors cursor-pointer"
                  >
                    90-Minute Live Practical Walkthrough · View Agenda
                  </button>
                </div>
              </div>

              {/* 4-Cell Workshop Metadata Bento */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="p-4 rounded-lg bg-dark-surface-container-lowest border border-dark-primary-container flex flex-col gap-1">
                  <span className="font-label text-xs font-semibold uppercase tracking-wider text-dark-secondary">
                    Date
                  </span>
                  <span className="font-title text-base md:text-lg font-semibold text-dark-on-surface tabular-nums">
                    20 Dec 2026
                  </span>
                </div>
                <div className="p-4 rounded-lg bg-dark-surface-container-lowest border border-dark-primary-container flex flex-col gap-1">
                  <span className="font-label text-xs font-semibold uppercase tracking-wider text-dark-secondary">
                    Time
                  </span>
                  <span className="font-title text-base md:text-lg font-semibold text-dark-on-surface tabular-nums">
                    7:00 PM GST
                  </span>
                </div>
                <div className="p-4 rounded-lg bg-dark-surface-container-lowest border border-dark-primary-container flex flex-col gap-1">
                  <span className="font-label text-xs font-semibold uppercase tracking-wider text-dark-secondary">
                    Platform
                  </span>
                  <span className="font-title text-base md:text-lg font-semibold text-dark-on-surface">
                    Live on Zoom
                  </span>
                </div>
                <div className="p-4 rounded-lg bg-dark-surface-container-lowest border border-dark-primary-container flex flex-col gap-1">
                  <span className="font-label text-xs font-semibold uppercase tracking-wider text-dark-secondary">
                    Language
                  </span>
                  <span className="font-title text-base md:text-lg font-semibold text-dark-on-surface">
                    English
                  </span>
                </div>
              </div>
            </div>

            {/* Right (5 cols): High-Contrast Conversion & Countdown Card */}
            <div className="lg:col-span-5 p-6 md:p-8 rounded-xl bg-dark-surface-container-lowest border border-dark-secondary flex flex-col justify-between gap-6">
              <div className="flex flex-col gap-2">
                <span className="font-label text-xs font-semibold uppercase tracking-wider text-dark-secondary">
                  Limited Cohort Access
                </span>
                <h2 className="font-headline text-2xl md:text-[28px] leading-snug font-semibold text-dark-on-surface">
                  Reserve Your Complimentary Seat
                </h2>
                <p className="font-body text-sm leading-relaxed text-dark-on-surface-variant">
                  Free for the first 100 institutional &amp; professional attendees. Includes live
                  Q&amp;A and the Claims Governance Starter Kit PDF.
                </p>
              </div>

              {/* Live Countdown Box */}
              <div className="p-4 rounded-lg bg-emerald-deep border border-dark-primary-container flex items-center justify-between gap-4">
                <div className="flex flex-col gap-0.5">
                  <span className="font-label text-xs font-semibold uppercase tracking-wider text-dark-on-primary-container">
                    Seat Lock Timer
                  </span>
                  <span className="font-body text-sm text-dark-on-surface">
                    Unlock Starter Kit Bonus
                  </span>
                </div>
                <span
                  id="hero-countdown"
                  className="font-mono text-[26px] md:text-[28px] leading-none font-semibold text-dark-secondary tabular-nums"
                >
                  {countdownFormatted}
                </span>
              </div>

              <div className="flex flex-col gap-4">
                <button
                  type="button"
                  onClick={onNavigateToRegister}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded bg-dark-secondary text-dark-on-secondary hover:bg-gold-warm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dark-secondary transition-colors duration-150 font-label text-sm font-semibold whitespace-nowrap cursor-pointer min-h-[44px]"
                >
                  <CalendarCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Enroll in Free Live Webinar</span>
                </button>

                <div className="flex flex-col gap-2 pt-3 border-t border-dark-outline-variant text-dark-on-surface-variant">
                  <span className="inline-flex items-center gap-2 font-body text-sm">
                    <CheckCircle2 className="w-4 h-4 text-dark-secondary shrink-0" aria-hidden="true" />
                    <span>Zero policy sales or brokerage obligations</span>
                  </span>
                  <span className="inline-flex items-center gap-2 font-body text-sm">
                    <CheckCircle2 className="w-4 h-4 text-dark-secondary shrink-0" aria-hidden="true" />
                    <span>Real anonymized hospital &amp; TPA claim files</span>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 1: THE PROBLEM (Interactive Empathy Checklist) */}
      <section
        id="problem"
        className="bg-dark-surface py-12 md:py-16 px-4 md:px-8 border-b border-dark-outline-variant scroll-mt-16"
      >
        <div className="max-w-7xl mx-auto flex flex-col gap-8">
          <div className="flex flex-col gap-2 max-w-3xl">
            <span className="font-label text-xs font-semibold uppercase tracking-wider text-dark-secondary">
              01. The Operational Problem
            </span>
            <h2 className="font-display text-[28px] md:text-[42px] leading-tight font-semibold text-dark-on-surface text-balance">
              You Shouldn&apos;t Miss This Session If Your Team Faces...
            </h2>
            <p className="font-body text-base leading-relaxed text-dark-on-surface-variant text-pretty">
              Check the bottlenecks impacting your revenue cycle or career progression. If two or
              more apply, this live walkthrough was built for you.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {EMPATHY_CHALLENGES.map((challenge) => {
              const checked = selectedChallenges.includes(challenge.id);
              return (
                <label
                  key={challenge.id}
                  className={`flex items-start gap-4 p-5 rounded-lg border cursor-pointer transition-colors duration-150 ${
                    checked
                      ? 'bg-emerald-deep/70 border-dark-secondary'
                      : 'bg-dark-surface-container border-dark-outline-variant hover:border-dark-secondary'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => onToggleChallenge(challenge.id)}
                    className="mt-1 w-4 h-4 rounded border-dark-outline bg-dark-surface text-dark-secondary focus:ring-dark-secondary accent-[#E9C349] shrink-0"
                  />
                  <div className="flex flex-col gap-1">
                    <span className="font-title text-base md:text-lg font-semibold text-dark-on-surface">
                      {challenge.title}
                    </span>
                    <span className="font-body text-sm text-dark-on-surface-variant">
                      {challenge.description}
                    </span>
                  </div>
                </label>
              );
            })}
          </div>

          {selectedChallenges.length > 0 ? (
            <div className="p-4 md:p-5 rounded-lg bg-emerald-deep border border-dark-primary-container flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex flex-col gap-1">
                <span className="font-label text-xs font-semibold uppercase tracking-wider text-dark-secondary tabular-nums">
                  {selectedChallenges.length}{' '}
                  {selectedChallenges.length === 1 ? 'Bottleneck' : 'Bottlenecks'} Selected
                </span>
                <p className="font-body text-sm text-dark-on-primary-container">
                  Directly covered in: {uniqueModules.join(' · ')}
                </p>
              </div>
              <button
                type="button"
                onClick={onNavigateToRegister}
                className="inline-flex items-center justify-center px-4 py-2 rounded bg-dark-secondary text-dark-on-secondary hover:bg-gold-warm transition-colors font-label text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer min-h-[40px]"
              >
                Lock Seat for These Modules
              </button>
            </div>
          ) : null}
        </div>
      </section>

      {/* SECTION 2: THE SOLUTION (Curriculum + 4 Stakeholder Tracks) */}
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
              What You&apos;ll Discover in the 90-Minute Live Session
            </h2>
          </div>

          {/* 4-Pillar Curriculum Bento */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
            {SOLUTION_PILLARS.map((pillar) => (
              <article
                key={pillar.id}
                className={`h-full p-6 rounded-lg border flex flex-col justify-between gap-5 ${
                  pillar.featured
                    ? 'bg-emerald-deep border-dark-primary-container'
                    : 'bg-dark-surface-container border-dark-outline-variant'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <IconGlyph name={pillar.iconName} className="w-7 h-7 text-dark-secondary" />
                  <span className="font-mono text-xs text-dark-on-primary-container tabular-nums">
                    {pillar.timeWindow}
                  </span>
                </div>
                <div className="flex flex-col gap-1.5">
                  <h3 className="font-title text-lg font-semibold text-dark-on-surface">
                    {pillar.title}
                  </h3>
                  <p
                    className={`font-body text-sm leading-relaxed ${
                      pillar.featured
                        ? 'text-dark-on-primary-container'
                        : 'text-dark-on-surface-variant'
                    }`}
                  >
                    {pillar.description}
                  </p>
                </div>
              </article>
            ))}
          </div>

          {/* Who Should Attend (All 4 Core Healthcare Stakeholders) */}
          <div className="p-6 md:p-8 rounded-xl bg-dark-surface-container border border-dark-outline-variant grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 flex flex-col gap-4">
              <span className="font-label text-xs font-semibold uppercase tracking-wider text-dark-secondary">
                Who Should Attend
              </span>
              <h3 className="font-headline text-2xl md:text-[28px] leading-snug font-semibold text-dark-on-surface">
                Built for Four Core Healthcare Stakeholders
              </h3>
              <ResilientImage
                src={WORKSPACE_IMAGE_SRC}
                alt="Al Masood FZE healthcare claims governance desk"
                fallbackTitle="Claims Governance Desk"
                fallbackSubtitle="Executive workflow documentation and audit tracking"
                className="w-full h-44 object-cover rounded-lg border border-dark-outline-variant"
              />
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {STAKEHOLDER_TRACKS.map((track) => {
                const isSelected = selectedTrack === track.id;
                return (
                  <button
                    key={track.id}
                    type="button"
                    onClick={() => onSelectTrackAndRegister(track.id)}
                    className={`text-left p-4 rounded-lg border flex flex-col gap-2 transition-colors duration-150 cursor-pointer ${
                      isSelected
                        ? 'bg-emerald-deep/60 border-dark-secondary'
                        : 'bg-dark-surface-container-low border-dark-outline-variant hover:border-dark-secondary'
                    }`}
                  >
                    <IconGlyph name={track.iconName} className="w-5 h-5 text-dark-secondary" />
                    <h4 className="font-title text-base font-semibold text-dark-on-surface">
                      {track.title}
                    </h4>
                    <p className="font-body text-sm text-dark-on-surface-variant">
                      {track.shortDescription}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: RESULTS, BONUSES & WEBINAR REGISTRATION */}
      <section
        id="results"
        className="bg-dark-surface py-12 md:py-16 px-4 md:px-8 border-b border-dark-outline-variant scroll-mt-16"
      >
        <div className="max-w-7xl mx-auto flex flex-col gap-10">
          <div className="flex flex-col gap-2 max-w-3xl">
            <span className="font-label text-xs font-semibold uppercase tracking-wider text-dark-secondary">
              03. Verified Results &amp; Attendee Bonuses
            </span>
            <h2 className="font-display text-[28px] md:text-[42px] leading-tight font-semibold text-dark-on-surface text-balance">
              Measurable Outcomes—Plus Your Free Starter Kit
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {WEBINAR_RESULTS.map((item) => (
              <article
                key={item.id}
                className={`h-full p-6 md:p-8 rounded-lg border flex flex-col justify-between gap-4 ${
                  item.featured
                    ? 'bg-emerald-deep border-dark-primary-container'
                    : 'bg-dark-surface-container border-dark-outline-variant'
                }`}
              >
                {item.stat ? (
                  <span className="font-mono text-[28px] leading-none font-semibold text-dark-secondary tabular-nums">
                    {item.stat}
                  </span>
                ) : (
                  <span className="font-label text-xs font-semibold uppercase tracking-wider text-dark-secondary">
                    {item.eyebrow}
                  </span>
                )}
                <div className="flex flex-col gap-1.5">
                  <h3 className="font-title text-xl font-semibold text-dark-on-surface">
                    {item.title}
                  </h3>
                  <p
                    className={`font-body text-sm leading-relaxed ${
                      item.featured
                        ? 'text-dark-on-primary-container'
                        : 'text-dark-on-surface-variant'
                    }`}
                  >
                    {item.description}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <RegistrationSection
            viewMode="webinar"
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
      <FaqSection items={FAQS_WEBINAR} />
    </main>
  );
}
