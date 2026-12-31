import { useState } from 'react';

interface ResilientImageProps {
  src: string;
  alt: string;
  fallbackLabel: string;
  className?: string;
  aspectClassName?: string;
  priority?: boolean;
}

export function ResilientImage({
  src,
  alt,
  fallbackLabel,
  className = '',
  aspectClassName = 'aspect-[16/10]',
  priority = false,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <div
      className={`relative overflow-hidden bg-[#0D1016] ${aspectClassName} ${className}`}
    >
      {hasError ? (
        <div
          role="img"
          aria-label={alt}
          className="absolute inset-0 flex flex-col items-center justify-center bg-[radial-gradient(circle_at_30%_20%,rgba(59,130,246,0.16),transparent_58%),linear-gradient(135deg,#0E121B_0%,#151A25_100%)] p-6 text-center"
        >
          <span className="font-display text-lg font-semibold tracking-tight text-slate-200">
            {fallbackLabel}
          </span>
          <span className="mt-1.5 text-xs text-slate-400">
            Visual asset unavailable
          </span>
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          loading={priority ? 'eager' : 'lazy'}
          decoding={priority ? 'sync' : 'async'}
          onLoad={() => setIsLoaded(true)}
          onError={() => setHasError(true)}
          className={`h-full w-full object-cover transition-opacity duration-500 ${
            isLoaded ? 'opacity-100' : 'opacity-0'
          }`}
        />
      )}
    </div>
  );
}
