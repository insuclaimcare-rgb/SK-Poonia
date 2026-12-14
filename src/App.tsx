import { useEffect, useState } from 'react';
import { AdministrationView } from './components/AdministrationView';
import { AgendaModal } from './components/AgendaModal';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { type SavedRegistration } from './components/RegistrationSection';
import { StarterKitModal } from './components/StarterKitModal';
import { StickyBottomBar } from './components/StickyBottomBar';
import { WebinarView } from './components/WebinarView';
import type { StakeholderTrackId, ViewMode } from './data/content';

const STORAGE_REGISTRATION_KEY = 'al_masood_webinar_registration_v1';
const STORAGE_CHALLENGES_KEY = 'al_masood_selected_challenges_v1';
const INITIAL_COUNTDOWN_SECONDS = 29 * 60 + 47;

function formatCountdown(totalSeconds: number): string {
  const mins = String(Math.floor(totalSeconds / 60)).padStart(2, '0');
  const secs = String(totalSeconds % 60).padStart(2, '0');
  return `${mins}:${secs}`;
}

export default function App() {
  const [viewMode, setViewMode] = useState<ViewMode>('webinar');
  const [secondsLeft, setSecondsLeft] = useState<number>(INITIAL_COUNTDOWN_SECONDS);
  const [selectedTrack, setSelectedTrack] = useState<StakeholderTrackId>('hospitals');
  const [selectedChallenges, setSelectedChallenges] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_CHALLENGES_KEY);
      return raw ? (JSON.parse(raw) as string[]) : [];
    } catch {
      return [];
    }
  });
  const [savedRegistration, setSavedRegistration] = useState<SavedRegistration | null>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_REGISTRATION_KEY);
      return raw ? (JSON.parse(raw) as SavedRegistration) : null;
    } catch {
      return null;
    }
  });
  const [isAgendaOpen, setIsAgendaOpen] = useState(false);
  const [isStarterKitOpen, setIsStarterKitOpen] = useState(false);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_CHALLENGES_KEY, JSON.stringify(selectedChallenges));
    } catch {
      // Ignore storage quota errors
    }
  }, [selectedChallenges]);

  const countdownFormatted = formatCountdown(secondsLeft);

  const scrollToRegistration = () => {
    const el = document.getElementById('webinar-register');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleToggleChallenge = (id: string) => {
    setSelectedChallenges((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const handleSelectTrackAndRegister = (track: StakeholderTrackId) => {
    setSelectedTrack(track);
    scrollToRegistration();
  };

  const handleSubmitRegistration = (registration: SavedRegistration) => {
    setSavedRegistration(registration);
    try {
      localStorage.setItem(STORAGE_REGISTRATION_KEY, JSON.stringify(registration));
    } catch {
      // Ignore storage quota errors
    }
  };

  const handleResetRegistration = () => {
    setSavedRegistration(null);
    try {
      localStorage.removeItem(STORAGE_REGISTRATION_KEY);
    } catch {
      // Ignore storage quota errors
    }
  };

  return (
    <div
      className={`min-h-screen flex flex-col bg-dark-surface text-dark-on-surface ${
        viewMode === 'webinar' ? 'pb-16 md:pb-20' : ''
      }`}
    >
      <Header
        viewMode={viewMode}
        countdownFormatted={countdownFormatted}
        onNavigateToRegister={scrollToRegistration}
      />

      {viewMode === 'webinar' ? (
        <WebinarView
          viewMode={viewMode}
          onSwitchView={setViewMode}
          countdownFormatted={countdownFormatted}
          selectedChallenges={selectedChallenges}
          onToggleChallenge={handleToggleChallenge}
          selectedTrack={selectedTrack}
          onSelectTrackAndRegister={handleSelectTrackAndRegister}
          onSelectTrack={setSelectedTrack}
          onNavigateToRegister={scrollToRegistration}
          onOpenAgendaModal={() => setIsAgendaOpen(true)}
          savedRegistration={savedRegistration}
          onSubmitRegistration={handleSubmitRegistration}
          onResetRegistration={handleResetRegistration}
          onOpenStarterKit={() => setIsStarterKitOpen(true)}
        />
      ) : (
        <AdministrationView
          viewMode={viewMode}
          onSwitchView={setViewMode}
          selectedChallenges={selectedChallenges}
          selectedTrack={selectedTrack}
          onSelectTrackAndRegister={handleSelectTrackAndRegister}
          onSelectTrack={setSelectedTrack}
          onNavigateToRegister={scrollToRegistration}
          onOpenAgendaModal={() => setIsAgendaOpen(true)}
          savedRegistration={savedRegistration}
          onSubmitRegistration={handleSubmitRegistration}
          onResetRegistration={handleResetRegistration}
          onOpenStarterKit={() => setIsStarterKitOpen(true)}
        />
      )}

      <Footer
        viewMode={viewMode}
        onSwitchView={setViewMode}
        onNavigateToRegister={scrollToRegistration}
      />

      {viewMode === 'webinar' ? (
        <StickyBottomBar
          countdownFormatted={countdownFormatted}
          isRegistered={savedRegistration !== null}
          onNavigateToRegister={scrollToRegistration}
          onOpenStarterKit={() => setIsStarterKitOpen(true)}
        />
      ) : null}

      <AgendaModal
        isOpen={isAgendaOpen}
        onClose={() => setIsAgendaOpen(false)}
        onProceedToRegister={scrollToRegistration}
      />

      <StarterKitModal
        isOpen={isStarterKitOpen}
        onClose={() => setIsStarterKitOpen(false)}
      />
    </div>
  );
}
