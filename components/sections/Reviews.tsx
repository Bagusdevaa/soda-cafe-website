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
        className="px-6 py-[22px] h-full bg-soda-fizz/60 flex flex-col"
      >
        <div className="flex justify-between items-start mb-2.5">
          <div className="flex gap-[3px]">
            {Array.from({ length: r.stars }).map((_, k) => (
              <span
                key={k}
                className="inline-block w-[7px] h-[7px] rounded-full bg-soda-coral"
              />
            ))}
          </div>
          {r.translated && (
            <span
              className="font-mono uppercase text-[9px] tracking-wider4 text-soda-deep/45"
            >
              Translated · RU
            </span>
          )}
        </div>
        <p
          className="soda-editorial flex-1 m-0 text-soda-charcoal text-[clamp(15px,1.3vw,18px)] leading-[1.45]"
        >
          &ldquo;{r.text}&rdquo;
        </p>
        <div className="mt-4 flex justify-between items-baseline">
          <div className="soda-label text-soda-forest">
            — {r.author}
          </div>
        </div>
        {r.owner && (
          <div
            className="mt-3.5 pt-3 border-t border-soda-mint/50"
          >
            <div className="soda-label mb-1 text-soda-forest">
              Owner reply
            </div>
            <div
              className="font-body text-[12px] text-soda-mist leading-[1.5]"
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
      className="bg-soda-foam py-[clamp(90px,13vw,160px)] relative overflow-hidden"
    >
      <div className="soda-container">
        <header
          className="grid items-end mb-14 gap-6 max-lg:grid-cols-1 grid-cols-[1fr_auto]"
        >
          <div>
            <div className="soda-label mb-[18px] text-soda-mist">
              <span className="text-soda-deep mr-[14px]">06</span>
              The Buzz
            </div>
            <h2
              className="soda-display-h max-w-[720px] text-soda-deep"
            >
              <FizzyText text="2,890 reviews." />
              <br />
              <span className="soda-editorial text-soda-forest">
                Four point eight
              </span>{' '}
              stars.
            </h2>
          </div>
          <div className="text-right">
            <div
              className="soda-display text-[clamp(2rem,3.6vw,3rem)] text-soda-deep"
            >
              <span className="text-soda-coral">★</span> 4.8
            </div>
            <div className="soda-label mt-1.5 text-soda-mist">
              Google · Verified
            </div>
          </div>
        </header>

        <div
          className="grid gap-5 max-lg:!grid-cols-1 grid-cols-12 auto-rows-[minmax(180px,auto)]"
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
