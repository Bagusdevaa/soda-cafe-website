'use client';

import { type CSSProperties, useEffect, useState } from 'react';

interface RotatingWordProps {
  words: string[];
  interval?: number;
  style?: CSSProperties;
  className?: string;
}

export function RotatingWord({
  words,
  interval = 2500,
  style,
  className,
}: RotatingWordProps) {
  const [i, setI] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setI((x) => (x + 1) % words.length), interval);
    return () => clearInterval(id);
  }, [words.length, interval]);

  const longest = words.reduce((a, b) => (a.length > b.length ? a : b));

  return (
    <span
      className={className}
      style={{ position: 'relative', display: 'inline-block', ...style }}
    >
      <span style={{ visibility: 'hidden' }}>{longest}</span>
      {words.map((w, k) => (
        <span
          key={w}
          style={{
            position: 'absolute',
            left: 0,
            top: 0,
            width: '100%',
            opacity: k === i ? 1 : 0,
            transform:
              k === i
                ? 'translateY(0)'
                : k < i
                ? 'translateY(-30%)'
                : 'translateY(40%)',
            filter: k === i ? 'blur(0)' : 'blur(6px)',
            transition:
              'opacity .7s cubic-bezier(.25,.1,0,1), transform .7s cubic-bezier(.25,.1,0,1), filter .7s cubic-bezier(.25,.1,0,1)',
          }}
        >
          {w}
        </span>
      ))}
    </span>
  );
}
