'use client';

import { useEffect, useRef, useState } from 'react';

type CursorState = null | 'link' | 'image' | 'dark';

export function Cursor() {
  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const [label, setLabel] = useState('view');
  const [state, setState] = useState<CursorState>(null);

  useEffect(() => {
    let mx = -100, my = -100;
    let tx = -100, ty = -100;
    let rx = -100, ry = -100;
    let raf = 0;

    function onMove(e: MouseEvent) {
      mx = e.clientX;
      my = e.clientY;
      if (tx < 0) {
        tx = mx; ty = my; rx = mx; ry = my;
      }
    }

    function tick() {
      tx += (mx - tx) * 0.6;
      ty += (my - ty) * 0.6;
      rx += (mx - rx) * 0.18;
      ry += (my - ry) * 0.18;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${tx}px, ${ty}px, 0)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      }
      raf = requestAnimationFrame(tick);
    }

    function onOver(e: MouseEvent) {
      const t = e.target;
      if (!(t instanceof Element)) return;
      const imageHost = t.closest<HTMLElement>('[data-cursor="image"]');
      const linkHost = t.closest('a, button, [data-cursor="link"]');
      const darkHost = t.closest('[data-bg="dark"]');
      if (imageHost) {
        setState('image');
        setLabel(imageHost.getAttribute('data-cursor-label') || 'view');
      } else if (linkHost) {
        setState('link');
      } else {
        setState(darkHost ? 'dark' : null);
      }
    }

    window.addEventListener('mousemove', onMove);
    document.addEventListener('mouseover', onOver);
    raf = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseover', onOver);
      cancelAnimationFrame(raf);
    };
  }, []);

  const ringClass = [
    'fixed top-0 left-0 z-[9999] pointer-events-none grid place-items-center',
    'rounded-full border will-change-transform',
    'transition-[width,height,margin,background,border-color,opacity] duration-[350ms] ease-smooth',
    state === 'link'
      ? 'w-16 h-16 -ml-8 -mt-8 border-[rgba(196,224,82,0.4)] bg-[rgba(196,224,82,0.18)]'
      : state === 'image'
      ? 'w-[88px] h-[88px] -ml-[44px] -mt-[44px] border-[rgba(245,247,242,0.5)] bg-[rgba(255,255,255,0.06)]'
      : state === 'dark'
      ? 'w-7 h-7 -ml-[14px] -mt-[14px] border-soda-foam'
      : 'w-7 h-7 -ml-[14px] -mt-[14px] border-soda-deep',
    'max-lg:hidden',
  ].join(' ');

  return (
    <>
      <div
        ref={ringRef}
        aria-hidden="true"
        className={ringClass}
      >
        <span
          className={[
            'font-mono text-[10px] tracking-[0.2em] uppercase text-soda-foam transition-opacity duration-200',
            state === 'image' ? 'opacity-100' : 'opacity-0',
          ].join(' ')}
        >
          {label}
        </span>
      </div>
      <div
        ref={dotRef}
        aria-hidden="true"
        className="fixed top-0 left-0 z-[9999] pointer-events-none w-[6px] h-[6px] -ml-[3px] -mt-[3px] rounded-full bg-soda-lime will-change-transform max-lg:hidden"
      />
    </>
  );
}
