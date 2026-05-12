'use client';

import { useEffect, useRef } from 'react';

export function ScrollProgress() {
  const barRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    function onScroll() {
      const h = document.documentElement;
      const p = h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight);
      if (barRef.current) {
        barRef.current.style.transform = `scaleX(${p})`;
      }
    }
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-x-0 top-0 z-[100] h-[2px] pointer-events-none bg-transparent"
    >
      <div
        ref={barRef}
        className="block h-full bg-soda-lime origin-left scale-x-0 transition-transform duration-[80ms] linear"
      />
    </div>
  );
}
