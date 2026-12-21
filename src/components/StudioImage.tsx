import React, { useState } from 'react';
import { Monitor } from 'lucide-react';

interface StudioImageProps {
  src: string;
  alt: string;
  className?: string;
  width?: number;
  height?: number;
  loading?: 'eager' | 'lazy';
  decoding?: 'sync' | 'async' | 'auto';
  fetchPriority?: 'high' | 'low' | 'auto';
  sizes?: string;
}

export const StudioImage: React.FC<StudioImageProps> = ({
  src,
  alt,
  className = '',
  width = 1280,
  height = 720,
  loading = 'lazy',
  decoding = 'async',
  fetchPriority = 'auto',
  sizes = '(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 640px',
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt || 'Hardware preview'}
        className={`flex flex-col items-center justify-center gap-2 bg-tint text-ink aspect-[16/9] ${className}`}
      >
        <Monitor className="w-8 h-8 opacity-60" aria-hidden="true" />
        {alt && <span className="text-xs font-semibold text-muted px-3 text-center">{alt}</span>}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      width={width}
      height={height}
      loading={loading}
      decoding={decoding}
      fetchPriority={fetchPriority}
      sizes={sizes}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
};
