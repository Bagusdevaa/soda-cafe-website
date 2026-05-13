import type { CSSProperties } from 'react';
import { FallbackImage } from './FallbackImage';

interface PhotoPlaceholderProps {
  label: string;
  ratio?: string;
  dark?: boolean;
  accent?: string;
  style?: CSSProperties;
  num?: string;
  src?: string;
  alt?: string;
}

export function PhotoPlaceholder({
  label,
  ratio = '16/10',
  dark = false,
  accent = 'var(--soda-mint-token, #B8D8C8)',
  style,
  num,
  src,
  alt,
}: PhotoPlaceholderProps) {
  const id = `pg-${(num || label).replace(/[^a-z0-9]/gi, '')}`;
  return (
    <div
      data-cursor="image"
      data-cursor-label="view"
      style={{
        position: 'relative',
        aspectRatio: ratio,
        borderRadius: 18,
        overflow: 'hidden',
        background: dark
          ? 'linear-gradient(135deg, #1A3A2A 0%, #2D4A3A 60%, #1A3A2A 100%)'
          : 'linear-gradient(135deg, #E8F0E5 0%, #D6E7CC 70%, #B8D8C8 100%)',
        border: dark
          ? '1px solid rgba(245,247,242,0.10)'
          : '1px solid rgba(184,216,200,0.40)',
        ...style,
      }}
    >
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 400 250"
        preserveAspectRatio="none"
        style={{ position: 'absolute', inset: 0, opacity: dark ? 0.25 : 0.45 }}
        aria-hidden="true"
      >
        <defs>
          <radialGradient id={id} cx="20%" cy="30%" r="80%">
            <stop offset="0%" stopColor={accent} stopOpacity="0.5" />
            <stop offset="100%" stopColor={accent} stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="400" height="250" fill={`url(#${id})`} />
        <circle cx="80" cy="180" r="40" fill="none" stroke={accent} strokeOpacity="0.18" />
        <circle cx="320" cy="60" r="80" fill="none" stroke={accent} strokeOpacity="0.18" />
        <circle cx="240" cy="200" r="20" fill="none" stroke={accent} strokeOpacity="0.18" />
      </svg>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: 18,
        }}
      >
        <div
          className="soda-label"
          style={{
            color: dark ? 'rgba(245,247,242,0.5)' : 'rgba(26,58,42,0.55)',
          }}
        >
          {num ? `№ ${num}` : 'PHOTO'}
        </div>
        <div
          className="soda-editorial"
          style={{
            fontSize: 'clamp(13px, 1.1vw, 16px)',
            color: dark ? 'rgba(245,247,242,0.6)' : 'rgba(26,58,42,0.6)',
            maxWidth: '70%',
          }}
        >
          {label}
        </div>
      </div>
      {src && (
        <FallbackImage
          src={src}
          alt={alt || label}
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            zIndex: 2,
          }}
        />
      )}
    </div>
  );
}
