'use client';

import { useEffect, useState } from 'react';

const PATHS = [
  'M0,40 C200,90 400,0 700,55 C1000,110 1200,30 1440,60 L1440,120 L0,120 Z',
  'M0,60 C220,10 420,90 720,40 C1000,0 1220,80 1440,40 L1440,120 L0,120 Z',
  'M0,50 C180,80 460,20 720,65 C1020,110 1240,30 1440,55 L1440,120 L0,120 Z',
];

interface LiquidDividerProps {
  fill?: string;
  flip?: boolean;
}

export function LiquidDivider({ fill = 'theme(colors.soda.foam)', flip = false }: LiquidDividerProps) {
  const [i, setI] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setI((x) => (x + 1) % PATHS.length), 4200);
    return () => clearInterval(id);
  }, []);
  return (
    <svg
      viewBox="0 0 1440 120"
      preserveAspectRatio="none"
      aria-hidden="true"
      className="block w-full h-[clamp(60px,8vw,110px)]"
      style={{ transform: flip ? 'scaleY(-1)' : 'none' }}
    >
      <path
        d={PATHS[i]}
        fill={fill}
        style={{ transition: 'd 2.4s cubic-bezier(.25,.1,0,1)' }}
      />
    </svg>
  );
}

interface LiquidGapProps {
  from: string;
  to: string;
  flip?: boolean;
}

export function LiquidGap({ from, to, flip }: LiquidGapProps) {
  return (
    <div style={{ background: from, lineHeight: 0 }}>
      <LiquidDivider fill={to} flip={flip} />
    </div>
  );
}
