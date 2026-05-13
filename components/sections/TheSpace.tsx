'use client';

import { useEffect, useRef } from 'react';
import { PhotoPlaceholder } from '@/components/ui/PhotoPlaceholder';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { AMENITIES, SPACE_PHOTOS } from '@/lib/data';

function SpaceGallery() {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const figRefs = useRef<Array<HTMLElement | null>>([]);

  useEffect(() => {
    let ticking = false;
    let lastP = -1;

    function apply() {
      ticking = false;
      const el = wrapRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const total = rect.height - vh;
      const p = Math.min(1, Math.max(0, -rect.top / total));
      if (Math.abs(p - lastP) < 0.001) return;
      lastP = p;
      if (trackRef.current) {
        trackRef.current.style.transform = `translate3d(${-p * SPACE_PHOTOS.length * 30}vw, 0, 0)`;
      }
      const offset = (p - 0.5) * 40;
      for (let i = 0; i < figRefs.current.length; i++) {
        const node = figRefs.current[i];
        if (!node) continue;
        const photo = node.firstElementChild as HTMLElement | null;
        if (photo) {
          photo.style.transform = `translate3d(0, ${(i % 2 ? -1 : 1) * offset}px, 0)`;
        }
      }
    }

    function onScroll() {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(apply);
      }
    }
    apply();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div
      ref={wrapRef}
      style={{ position: 'relative', height: '200vh' }}
      className="max-lg:!h-auto"
    >
      <div className="sticky top-0 h-screen overflow-hidden flex items-center max-lg:!static max-lg:!h-auto max-lg:!overflow-visible">
        <div
          ref={trackRef}
          className="flex max-lg:flex-col max-lg:items-center will-change-transform"
          style={{
            gap: 'clamp(20px, 3vw, 48px)',
            padding: '0 clamp(20px, 4vw, 64px)',
          }}
        >
          {SPACE_PHOTOS.map((photo, i) => (
            <figure
              key={i}
              ref={(node) => {
                figRefs.current[i] = node;
              }}
              className="m-0 flex-none w-[min(560px,70vw)] max-lg:!w-[90vw]"
            >
              <PhotoPlaceholder
                num={String(i + 1).padStart(2, '0')}
                label={photo.caption}
                ratio="4/5"
                accent={i % 2 ? '#C4E052' : '#B8D8C8'}
                src={photo.src}
                alt={photo.caption}
              />
              <figcaption className="flex justify-between items-baseline mt-3.5 px-1.5">
                <span
                  className="soda-label"
                  style={{ color: '#1A3A2A' }}
                >
                  № {String(i + 1).padStart(2, '0')}
                </span>
                <span
                  className="soda-editorial text-right max-w-[70%]"
                  style={{ color: '#2D2D2D', fontSize: 15 }}
                >
                  {photo.caption}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </div>
  );
}

export function TheSpace() {
  return (
    <section
      id="sec-space"
      style={{
        background: '#F5F7F2',
        padding: 'clamp(80px, 12vw, 140px) 0 0',
      }}
    >
      <div className="soda-container">
        <ScrollReveal
          className="grid items-end"
          style={{
            gridTemplateColumns: 'auto 1fr',
            gap: 'clamp(20px, 4vw, 60px)',
          }}
        >
          <div>
            <div
              className="soda-label mb-[18px]"
              style={{ color: '#9CABA2' }}
            >
              <span
                className="font-mono mr-3.5"
                style={{ color: '#1A3A2A' }}
              >
                03
              </span>
              The Space
            </div>
            <h2
              className="soda-display-h max-w-[760px]"
              style={{ color: '#1A3A2A' }}
            >
              A space designed<br />to be{' '}
              <em
                className="soda-editorial"
                style={{ color: '#2D4A3A' }}
              >
                felt
              </em>
              .
            </h2>
          </div>
          <div className="text-right pb-1.5">
            <div
              className="font-mono uppercase"
              style={{
                fontSize: 11,
                letterSpacing: '0.25em',
                color: '#9CABA2',
              }}
            >
              &ldquo;Interior&rdquo; — the #1 word in our reviews
            </div>
            <div
              className="soda-display mt-2"
              style={{
                color: '#2D4A3A',
                fontSize: 'clamp(2.8rem, 5vw, 4.2rem)',
                lineHeight: 1,
              }}
            >
              79<span style={{ color: '#9CABA2' }}>×</span>
            </div>
          </div>
        </ScrollReveal>
      </div>

      <SpaceGallery />

      <div className="soda-container mt-14">
        <div className="flex flex-wrap gap-3 justify-center pb-[100px]">
          {AMENITIES.map((a, i) => (
            <ScrollReveal
              key={a}
              delay={0.06 * i}
              className="soda-pill soda-pill-glass"
              style={{
                animation: `float ${4 + (i % 3)}s ease-in-out ${i * 0.4}s infinite alternate`,
              }}
            >
              {a}
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
