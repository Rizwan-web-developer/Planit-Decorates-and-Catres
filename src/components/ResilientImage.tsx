import { useState } from 'react';
import { Sparkles } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  loading?: 'eager' | 'lazy';
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackTitle = 'PLANIT Event Showcase',
  loading = 'lazy',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#0E2B21] via-[#153A2D] to-[#0A1F18] text-[#FAF8F4] p-6 text-center ${className}`}
      >
        <div className="w-10 h-10 border border-[#C5A059]/50 flex items-center justify-center mb-3">
          <Sparkles className="w-4 h-4 text-[#C5A059]" strokeWidth={1.5} />
        </div>
        <p className="font-serif text-lg tracking-wide text-[#FAF8F4]">{fallbackTitle}</p>
        <p className="text-xs text-[#FAF8F4]/70 mt-1">PLANIT Caterers &amp; Decorators</p>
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
