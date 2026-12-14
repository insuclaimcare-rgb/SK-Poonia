import { useState, type FormEvent } from 'react';
import { CheckCircle2, FileText, RotateCcw } from 'lucide-react';
import {
  EMPATHY_CHALLENGES,
  STAKEHOLDER_TRACKS,
  type StakeholderTrackId,
  type ViewMode,
} from '../data/content';

export interface SavedRegistration {
  name: string;
  email: string;
  track: StakeholderTrackId;
  flaggedChallenges: string[];
  registeredAt: string;
}

interface RegistrationSectionProps {
  viewMode: ViewMode;
  selectedTrack: StakeholderTrackId;
  onSelectTrack: (track: StakeholderTrackId) => void;
  selectedChallenges: string[];
  savedRegistration: SavedRegistration | null;
  onSubmitRegistration: (registration: SavedRegistration) => void;
  onResetRegistration: () => void;
  onOpenStarterKit: () => void;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function RegistrationSection({
  viewMode,
  selectedTrack,
  onSelectTrack,
  selectedChallenges,
  savedRegistration,
  onSubmitRegistration,
  onResetRegistration,
  onOpenStarterKit,
}: RegistrationSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();

    if (trimmedName.length < 2) {
      setErrorMessage('Please enter your full name (at least 2 characters).');
      return;
    }
    if (!EMAIL_PATTERN.test(trimmedEmail)) {
      setErrorMessage('Please enter a valid work or personal email address.');
      return;
    }

    setErrorMessage('');
    onSubmitRegistration({
      name: trimmedName,
      email: trimmedEmail,
      track: selectedTrack,
      flaggedChallenges: selectedChallenges,
      registeredAt: new Date().toISOString(),
    });
  };

  const trackLabel =
    STAKEHOLDER_TRACKS.find((t) => t.id === (savedRegistration?.track ?? selectedTrack))
      ?.selectLabel ?? 'Hospital or Medical Clinic';

  return (
    <div
      id="webinar-register"
      className="rounded-xl bg-emerald-deep border border-dark-secondary p-5 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center scroll-mt-24"
    >
      <div className="lg:col-span-6 flex flex-col gap-4">
        <span className="font-label text-xs font-semibold uppercase tracking-wider text-dark-secondary">
          {viewMode === 'webinar'
            ? 'Final Step · Lock Your Free Seat'
            : 'Complimentary Live Workshop'}
        </span>
        <h2 className="font-headline text-[26px] md:text-[36px] leading-tight font-semibold text-dark-on-surface text-balance">
          Enroll in the Free Live Webinar
        </h2>
        <p className="font-body text-base leading-relaxed text-dark-on-primary-container text-pretty">
          {viewMode === 'webinar'
            ? "Join Al Masood FZE's healthcare administration & claims governance specialists for 90 minutes of practical, zero-fluff case execution."
            : "Reserve your seat for our 90-minute live practical walkthrough with Al Masood FZE's lead claims governance team. All attendees receive our Claims Governance Starter Kit PDF—including sample query responses, tariff audit checklists, and 5 operational AI prompts."}
        </p>

        {selectedChallenges.length > 0 && !savedRegistration ? (
          <div className="p-3.5 rounded-lg bg-dark-surface-container-lowest/70 border border-dark-primary-container flex flex-col gap-1.5">
            <span className="font-label text-xs font-semibold uppercase tracking-wider text-dark-secondary">
              Tailored Walkthrough Focus ({selectedChallenges.length} selected)
            </span>
            <p className="font-body text-xs text-dark-on-primary-container">
              {EMPATHY_CHALLENGES.filter((c) => selectedChallenges.includes(c.id))
                .map((c) => c.title)
                .join(' · ')}
            </p>
          </div>
        ) : null}

        <div className="flex flex-col gap-1.5 pt-3 border-t border-dark-primary-container">
          <span className="font-mono text-sm font-medium text-dark-secondary">
            {viewMode === 'webinar'
              ? '20 Dec 2026 · 7:00 PM GST · Live Zoom'
              : 'Next Session: Thursday · 7:00 PM GST · Live Zoom'}
          </span>
          <span className="font-body text-sm text-dark-on-primary-container">
            {viewMode === 'webinar'
              ? 'Complimentary for the first 100 seats · Starter Kit included'
              : 'No brokerage · No policy sales · Practical workflows only'}
          </span>
        </div>
      </div>

      <div className="lg:col-span-6 bg-dark-surface-container-lowest p-5 md:p-8 rounded-lg border border-dark-outline-variant">
        {savedRegistration ? (
          <div className="flex flex-col gap-4 py-4 text-center items-center">
            <CheckCircle2 className="w-12 h-12 text-dark-secondary" aria-hidden="true" />
            <div className="flex flex-col gap-1">
              <h3 className="font-title text-xl font-semibold text-dark-on-surface">
                Seat Reserved for {savedRegistration.name}
              </h3>
              <p className="font-body text-sm text-dark-on-surface-variant max-w-md">
                {viewMode === 'webinar'
                  ? `Your Zoom access link for the ${trackLabel} track and the Claims Governance Starter Kit have been queued for ${savedRegistration.email}.`
                  : `Your live webinar access link for the ${trackLabel} track and the Claims Governance Starter Kit PDF have been queued for ${savedRegistration.email}.`}
              </p>
            </div>

            <div className="w-full p-3.5 rounded-md bg-dark-surface-container border border-dark-outline-variant text-left flex flex-col gap-1">
              <span className="font-label text-xs font-semibold uppercase tracking-wider text-dark-primary">
                Confirmed Cohort Details
              </span>
              <span className="font-mono text-xs text-dark-on-surface tabular-nums">
                20 Dec 2026 · 7:00 PM GST · Live on Zoom
              </span>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 w-full pt-1">
              <button
                type="button"
                onClick={onOpenStarterKit}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded bg-dark-secondary text-dark-on-secondary hover:bg-gold-warm transition-colors duration-150 font-label text-sm font-semibold cursor-pointer min-h-[40px]"
              >
                <FileText className="w-4 h-4" aria-hidden="true" />
                <span>Open Starter Kit &amp; AI Prompts</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setName('');
                  setEmail('');
                  onResetRegistration();
                }}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded border border-dark-outline-variant text-dark-on-surface-variant hover:text-dark-on-surface hover:border-dark-primary transition-colors duration-150 font-label text-sm font-semibold cursor-pointer min-h-[40px]"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                <span>Register Another Seat</span>
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="attendee-name"
                className="font-label text-sm font-semibold text-dark-on-surface"
              >
                Full Name
              </label>
              <input
                id="attendee-name"
                name="name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Dr. Tariq Al Mansoor"
                className="w-full rounded bg-dark-surface-container border border-dark-outline-variant px-4 py-2.5 text-sm text-dark-on-surface placeholder:text-dark-outline focus:outline-none focus:border-dark-secondary focus:ring-1 focus:ring-dark-secondary min-h-[44px]"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="attendee-email"
                className="font-label text-sm font-semibold text-dark-on-surface"
              >
                Work or Personal Email
              </label>
              <input
                id="attendee-email"
                name="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="tariq@alzahrahospital.ae"
                className="w-full rounded bg-dark-surface-container border border-dark-outline-variant px-4 py-2.5 text-sm text-dark-on-surface placeholder:text-dark-outline focus:outline-none focus:border-dark-secondary focus:ring-1 focus:ring-dark-secondary min-h-[44px]"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="attendee-role"
                className="font-label text-sm font-semibold text-dark-on-surface"
              >
                Organization / Track
              </label>
              <select
                id="attendee-role"
                name="role"
                value={selectedTrack}
                onChange={(e) => onSelectTrack(e.target.value as StakeholderTrackId)}
                className="w-full rounded bg-dark-surface-container border border-dark-outline-variant px-4 py-2.5 text-sm text-dark-on-surface focus:outline-none focus:border-dark-secondary focus:ring-1 focus:ring-dark-secondary min-h-[44px]"
              >
                {STAKEHOLDER_TRACKS.map((track) => (
                  <option key={track.id} value={track.id}>
                    {track.selectLabel}
                  </option>
                ))}
              </select>
            </div>

            {errorMessage ? (
              <p
                role="alert"
                className="font-body text-xs font-medium text-dark-error bg-dark-on-error/30 border border-dark-error/40 rounded px-3 py-2"
              >
                Validation Error: {errorMessage}
              </p>
            ) : null}

            <button
              type="submit"
              className="w-full mt-1 inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-dark-secondary text-dark-on-secondary hover:bg-gold-warm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dark-secondary transition-colors duration-150 font-label text-sm font-semibold whitespace-nowrap cursor-pointer min-h-[44px]"
            >
              <span>Enroll in Free Live Webinar</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
