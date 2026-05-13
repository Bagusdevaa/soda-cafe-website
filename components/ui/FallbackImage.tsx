'use client';

import { useState, type CSSProperties } from 'react';

interface FallbackImageProps {
  src: string;
  alt: string;
  className?: string;
  style?: CSSProperties;
}

export function FallbackImage({
  src,
  alt,
  className,
  style,
}: FallbackImageProps) {
  const [errored, setErrored] = useState(false);
  if (errored) return null;
  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      className={className}
      style={style}
      onError={() => setErrored(true)}
    />
  );
}
