'use client';

import { motion } from 'framer-motion';
import { type CSSProperties } from 'react';
import { GlassCard } from '@/components/ui/GlassCard';
import { FizzyText } from '@/components/ui/FizzyText';
import { REVIEWS } from '@/lib/data';
import { revealDelayed, VIEWPORT_ONCE } from '@/lib/animations';
import type { Review } from '@/lib/types';

const LAYOUT: Array<[number, number, number, number]> = [
  [1, 6, 1, 2],
  [8, 5, 1, 1],
  [9, 4, 2, 1],
  [1, 4, 3, 1],
  [6, 4, 3, 1],
  [10, 3, 3, 1],
];

function ReviewCard({
  r,
  delay,
  style,
}: {
  r: Review;
  delay: number;
  style: CSSProperties;
}) {
  return (
    <motion.article
      initial="hidden"
      whileInView="show"
      viewport={VIEWPORT_ONCE}
      variants={revealDelayed(delay)}
      style={style}
    >
      <GlassCard
        style={{
          padding: '22px 24px',
          height: '100%',
          background: 'rgba(232, 240, 229, 0.6)',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        <div className="flex justify-between items-start mb-2.5">
          <div className="flex gap-[3px]">
            {Array.from({ length: r.stars }).map((_, k) => (
              <span
                key={k}
                className="inline-block"
                style={{
                  width: 7,
                  height: 7,
                  borderRadius: '50%',
                  background: '#FF6B5A',
                }}
              />
            ))}
          </div>
          {r.translated && (
            <span
              className="font-mono uppercase"
              style={{
                fontSize: 9,
                letterSpacing: '0.15em',
                color: 'rgba(26,58,42,0.45)',
              }}
            >
              Translated · RU
            </span>
          )}
        </div>
        <p
          className="soda-editorial flex-1 m-0"
          style={{
            color: '#2D2D2D',
            fontSize: 'clamp(15px, 1.3vw, 18px)',
            lineHeight: 1.45,
          }}
        >
          &ldquo;{r.text}&rdquo;
        </p>
        <div className="mt-4 flex justify-between items-baseline">
          <div className="soda-label" style={{ color: '#2D4A3A' }}>
            — {r.author}
          </div>
        </div>
        {r.owner && (
          <div
            className="mt-3.5 pt-3"
            style={{ borderTop: '1px solid rgba(184,216,200,0.5)' }}
          >
            <div className="soda-label mb-1" style={{ color: '#2D4A3A' }}>
              Owner reply
            </div>
            <div
              className="font-body"
              style={{
                fontSize: 12,
                color: '#9CABA2',
                lineHeight: 1.5,
              }}
            >
              {r.owner}
            </div>
          </div>
        )}
      </GlassCard>
    </motion.article>
  );
}

export function Reviews() {
  return (
    <section
      id="sec-reviews"
      style={{
        background: '#F5F7F2',
        padding: 'clamp(90px, 13vw, 160px) 0',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div className="soda-container">
        <header
          className="grid items-end mb-14 gap-6 max-lg:grid-cols-1"
          style={{ gridTemplateColumns: '1fr auto' }}
        >
          <div>
            <div className="soda-label mb-[18px]" style={{ color: '#9CABA2' }}>
              <span style={{ color: '#1A3A2A', marginRight: 14 }}>06</span>
              The Buzz
            </div>
            <h2
              className="soda-display-h max-w-[720px]"
              style={{ color: '#1A3A2A' }}
            >
              <FizzyText text="2,890 reviews." />
              <br />
              <span className="soda-editorial" style={{ color: '#2D4A3A' }}>
                Four point eight
              </span>{' '}
              stars.
            </h2>
          </div>
          <div className="text-right">
            <div
              className="soda-display"
              style={{
                fontSize: 'clamp(2rem, 3.6vw, 3rem)',
                color: '#1A3A2A',
              }}
            >
              <span style={{ color: '#FF6B5A' }}>★</span> 4.8
            </div>
            <div className="soda-label mt-1.5" style={{ color: '#9CABA2' }}>
              Google · Verified
            </div>
          </div>
        </header>

        <div
          className="grid gap-5 max-lg:!grid-cols-1"
          style={{
            gridTemplateColumns: 'repeat(12, 1fr)',
            gridAutoRows: 'minmax(180px, auto)',
          }}
        >
          {REVIEWS.map((r, i) => {
            const l = LAYOUT[i];
            return (
              <ReviewCard
                key={i}
                r={r}
                delay={i * 0.08}
                style={{
                  gridColumn: `${l[0]} / span ${l[1]}`,
                  gridRow: `${l[2]} / span ${l[3]}`,
                }}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
