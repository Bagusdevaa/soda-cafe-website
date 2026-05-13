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
      className={`relative rounded-[18px] overflow-hidden ${
        dark
          ? 'bg-[linear-gradient(135deg,theme(colors.soda.deep)_0%,theme(colors.soda.forest)_60%,theme(colors.soda.deep)_100%)] border border-soda-foam/10'
          : 'bg-[linear-gradient(135deg,theme(colors.soda.fizz)_0%,#D6E7CC_70%,theme(colors.soda.mint)_100%)] border border-soda-mint/40'
      }`}
      style={{
        aspectRatio: ratio,
        ...style,
      }}
    >
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 400 250"
        preserveAspectRatio="none"
        className={`absolute inset-0 ${dark ? 'opacity-25' : 'opacity-[0.45]'}`}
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
        className="absolute inset-0 flex flex-col justify-between p-[18px]"
      >
        <div
          className={`soda-label ${dark ? 'text-soda-foam/50' : 'text-soda-deep/55'}`}
        >
          {num ? `№ ${num}` : 'PHOTO'}
        </div>
        <div
          className={`soda-editorial text-[clamp(13px,1.1vw,16px)] max-w-[70%] ${dark ? 'text-soda-foam/60' : 'text-soda-deep/60'}`}
        >
          {label}
        </div>
      </div>
      {src && (
        <FallbackImage
          src={src}
          alt={alt || label}
          className="absolute inset-0 w-full h-full object-cover z-[2]"
        />
      )}
    </div>
  );
}
