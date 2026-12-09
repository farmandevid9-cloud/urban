import { useState } from 'react';
import { Sparkles } from 'lucide-react';

interface SalonImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  loading?: 'lazy' | 'eager';
}

export function SalonImage({
  src,
  alt,
  className = '',
  fallbackTitle,
  loading = 'lazy',
}: SalonImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#161619] via-[#1E1C18] to-[#0B0B0C] text-[#C9A96E] p-6 text-center ${className}`}
      >
        <Sparkles className="w-6 h-6 mb-2 opacity-80" aria-hidden="true" />
        <span className="font-serif text-sm tracking-wide text-[#FAF7F2]">
          {fallbackTitle || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
