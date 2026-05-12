'use client';

import { useEffect, useRef } from 'react';

interface BubbleFieldProps {
  count?: number;
}

export function BubbleField({ count = 22 }: BubbleFieldProps) {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const host = ref.current;
    if (!host) return;
    host.innerHTML = '';
    for (let i = 0; i < count; i++) {
      const b = document.createElement('span');
      b.className = 'soda-bubble';
      const size = 4 + Math.random() * 18;
      b.style.width = `${size}px`;
      b.style.height = `${size}px`;
      b.style.left = `${Math.random() * 100}%`;
      b.style.setProperty('--wob', `${((Math.random() - 0.5) * 60).toFixed(1)}px`);
      b.style.animationDuration = `${(8 + Math.random() * 14).toFixed(1)}s`;
      b.style.animationDelay = `${(-Math.random() * 18).toFixed(1)}s`;
      b.style.opacity = `${(0.5 + Math.random() * 0.5).toFixed(2)}`;
      host.appendChild(b);
    }
  }, [count]);

  return <div className="soda-bubble-field" ref={ref} aria-hidden="true" />;
}
