import { useState } from 'react';
import { Utensils } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackTitle,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);
  const imageSrc = src.replace(
    '/src/assets/images/',
    '/assets/maison-verre/',
  );

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#231812]/90 via-[#17100c]/95 to-[#0e0a08]/95 text-[#d9c7b2] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Utensils className="w-7 h-7 text-[#d4af76] mb-2 opacity-80" strokeWidth={1.5} />
        <span className="font-display text-base tracking-wide text-[#f5efe6]">
          {fallbackTitle || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={imageSrc}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
