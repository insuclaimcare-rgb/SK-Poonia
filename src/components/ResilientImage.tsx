import { useState } from 'react';
import { Building2 } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle: string;
  fallbackSubtitle?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackTitle,
  fallbackSubtitle,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-3 p-6 text-center bg-gradient-to-br from-emerald-deep via-emerald-rich/60 to-dark-surface-container-lowest border border-dark-primary-container ${className}`}
      >
        <div className="w-12 h-12 rounded-lg bg-emerald-deep border border-dark-secondary flex items-center justify-center text-dark-secondary">
          <Building2 className="w-6 h-6" aria-hidden="true" />
        </div>
        <div className="flex flex-col gap-1 max-w-xs">
          <span className="font-headline text-base font-semibold text-dark-on-surface">
            {fallbackTitle}
          </span>
          {fallbackSubtitle ? (
            <span className="font-body text-xs text-dark-on-primary-container">
              {fallbackSubtitle}
            </span>
          ) : null}
        </div>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
