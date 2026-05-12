interface SodaLogoProps {
  size?: number;
  color?: string;
  showMark?: boolean;
  className?: string;
}

export function SodaLogo({
  size = 28,
  color = 'currentColor',
  showMark = true,
  className,
}: SodaLogoProps) {
  const h = size;
  return (
    <span
      className={className}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: h * 0.32,
        lineHeight: 0,
        color,
      }}
    >
      {showMark && (
        <svg
          width={h * 1.05}
          height={h * 1.05}
          viewBox="0 0 40 40"
          aria-hidden="true"
        >
          <circle cx="20" cy="22" r="13" fill="none" stroke={color} strokeWidth="1.6" />
          <ellipse cx="15" cy="18" rx="3" ry="2" fill={color} opacity="0.55" />
          <circle cx="9" cy="8" r="2" fill={color} />
          <circle cx="14" cy="3" r="1.2" fill={color} />
          <circle cx="30" cy="6" r="1.6" fill={color} />
          <circle cx="34" cy="12" r="0.9" fill={color} />
        </svg>
      )}
      <span
        className="font-display"
        style={{
          fontWeight: 700,
          fontSize: h,
          lineHeight: 1,
          letterSpacing: '-0.04em',
        }}
      >
        SODA
      </span>
    </span>
  );
}
