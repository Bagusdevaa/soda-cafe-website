'use client';

import { useEffect, useRef, useState } from 'react';

interface CounterProps {
  value: number;
  suffix?: string;
  decimal?: number;
  duration?: number;
}

export function Counter({
  value,
  suffix = '',
  decimal = 0,
  duration = 1600,
}: CounterProps) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!ref.current) return;
    let started = false;
    const io = new IntersectionObserver(
      (ents) => {
        ents.forEach((e) => {
          if (e.isIntersecting && !started) {
            started = true;
            const start = performance.now();
            function step(t: number) {
              const k = Math.min(1, (t - start) / duration);
              const eased = 1 - Math.pow(1 - k, 3);
              setN(value * eased);
              if (k < 1) requestAnimationFrame(step);
            }
            requestAnimationFrame(step);
            io.disconnect();
          }
        });
      },
      { threshold: 0.4 },
    );
    io.observe(ref.current);
    return () => io.disconnect();
  }, [value, duration]);

  const format = (v: number) => {
    if (decimal > 0) return v.toFixed(decimal);
    if (value >= 1000) return Math.round(v).toLocaleString();
    return Math.round(v).toString();
  };

  return (
    <span ref={ref}>
      {format(n)}
      {suffix}
    </span>
  );
}
