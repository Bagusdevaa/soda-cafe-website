import type { CSSProperties, ReactNode } from 'react';

interface GlassCardProps {
  children: ReactNode;
  dark?: boolean;
  style?: CSSProperties;
  className?: string;
}

export function GlassCard({
  children,
  dark = false,
  style,
  className = '',
}: GlassCardProps) {
  const base: CSSProperties = {
    position: 'relative',
    background: dark
      ? 'rgba(245,247,242,0.05)'
      : 'rgba(255,255,255,0.45)',
    backdropFilter: 'blur(10px) saturate(130%)',
    WebkitBackdropFilter: 'blur(10px) saturate(130%)',
    border: dark
      ? '1px solid rgba(245,247,242,0.12)'
      : '1px solid rgba(184,216,200,0.45)',
    borderRadius: 20,
    boxShadow: dark
      ? 'inset 0 1px 0 rgba(255,255,255,0.06)'
      : 'inset 0 1px 0 rgba(255,255,255,0.55), 0 12px 40px -20px rgba(26,58,42,0.18)',
    ...style,
  };
  return (
    <div className={className} style={base}>
      {children}
    </div>
  );
}
