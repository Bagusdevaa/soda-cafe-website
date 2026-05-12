import type { MenuTag } from '@/lib/types';

const STYLES: Record<MenuTag, { bg: string; fg: string; br: string }> = {
  Popular: { bg: 'rgba(196,224,82,0.18)', fg: '#7E9D14', br: 'rgba(196,224,82,0.45)' },
  Vegan: { bg: 'rgba(184,216,200,0.22)', fg: '#2D4A3A', br: 'rgba(184,216,200,0.5)' },
  Signature: { bg: 'rgba(255,107,90,0.16)', fg: '#FF6B5A', br: 'rgba(255,107,90,0.4)' },
};

interface BadgeProps {
  kind: MenuTag;
}

export function Badge({ kind }: BadgeProps) {
  const c = STYLES[kind];
  return (
    <span
      className="font-mono"
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        padding: '3px 9px',
        borderRadius: 999,
        fontSize: 9.5,
        letterSpacing: '0.15em',
        textTransform: 'uppercase',
        background: c.bg,
        color: c.fg,
        border: `1px solid ${c.br}`,
      }}
    >
      {kind}
    </span>
  );
}
