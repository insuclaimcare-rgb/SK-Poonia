interface StickyBottomBarProps {
  countdownFormatted: string;
  isRegistered: boolean;
  onNavigateToRegister: () => void;
  onOpenStarterKit: () => void;
}

export function StickyBottomBar({
  countdownFormatted,
  isRegistered,
  onNavigateToRegister,
  onOpenStarterKit,
}: StickyBottomBarProps) {
  return (
    <div className="fixed bottom-0 inset-x-0 z-40 bg-emerald-deep/95 backdrop-blur-sm border-t border-dark-secondary px-4 md:px-8 py-2.5">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 md:gap-4 min-w-0">
          <div className="flex flex-col min-w-0">
            <span className="font-label text-xs md:text-sm font-semibold text-dark-on-surface truncate">
              <span className="hidden sm:inline">Free Live Webinar · 20 Dec 2026</span>
              <span className="sm:hidden">20 Dec · 7:00 PM GST</span>
            </span>
            <span className="font-body text-xs text-dark-on-primary-container hidden sm:inline">
              First 100 seats complimentary · Starter Kit included
            </span>
          </div>
          <span
            id="sticky-countdown"
            className="font-mono text-xs md:text-sm font-semibold text-dark-secondary tabular-nums bg-dark-surface-container-lowest px-2.5 py-1 rounded border border-dark-primary-container shrink-0"
          >
            {countdownFormatted}
          </span>
        </div>

        {isRegistered ? (
          <button
            type="button"
            onClick={onOpenStarterKit}
            className="inline-flex items-center justify-center px-4 md:px-5 py-2 rounded bg-dark-secondary text-dark-on-secondary hover:bg-gold-warm transition-colors duration-150 font-label text-xs md:text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer min-h-[40px]"
          >
            View Starter Kit
          </button>
        ) : (
          <button
            type="button"
            onClick={onNavigateToRegister}
            className="inline-flex items-center justify-center px-4 md:px-5 py-2 rounded bg-dark-secondary text-dark-on-secondary hover:bg-gold-warm transition-colors duration-150 font-label text-xs md:text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer min-h-[40px]"
          >
            <span className="hidden sm:inline">Enroll in Free Live Webinar</span>
            <span className="sm:hidden">Enroll Free Now</span>
          </button>
        )}
      </div>
    </div>
  );
}
