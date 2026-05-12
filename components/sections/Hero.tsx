'use client';

import { motion } from 'framer-motion';
import { BubbleField } from '@/components/ui/BubbleField';
import { FizzyText } from '@/components/ui/FizzyText';
import { RotatingWord } from '@/components/ui/RotatingWord';
import { HERO_META, ROTATING_WORDS } from '@/lib/data';
import { revealDelayed } from '@/lib/animations';

export function Hero() {
  return (
    <section
      id="top"
      data-bg="dark"
      style={{
        position: 'relative',
        minHeight: '100vh',
        overflow: 'hidden',
        background: 'linear-gradient(180deg, #0D1F17 0%, #1A3A2A 100%)',
        color: '#F5F7F2',
      }}
    >
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          opacity: 0.5,
          background:
            'radial-gradient(ellipse 80% 60% at 70% 30%, rgba(196,224,82,0.18), transparent 60%), radial-gradient(ellipse 60% 80% at 20% 80%, rgba(184,216,200,0.18), transparent 60%)',
        }}
      />
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: '12%',
          right: '8%',
          width: 'min(420px, 40vw)',
          height: 'min(420px, 40vw)',
          borderRadius: '50%',
          background:
            'radial-gradient(circle, rgba(245,247,242,0.18), transparent 70%)',
          filter: 'blur(20px)',
        }}
      />

      <BubbleField count={26} />

      <div
        className="soda-container relative z-[2] min-h-screen flex flex-col pb-[60px]"
        style={{ paddingTop: 'clamp(140px, 16vh, 200px)' }}
      >
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.18 }}
          variants={revealDelayed(0)}
          style={{ marginBottom: 'auto' }}
        >
          <div className="soda-label" style={{ color: '#B8D8C8' }}>
            <span
              style={{
                display: 'inline-block',
                width: 28,
                height: 1,
                background: '#B8D8C8',
                marginRight: 12,
                verticalAlign: 'middle',
              }}
            />
            ULUWATU · PECATU · BALI
          </div>
        </motion.div>

        <div className="grid gap-7" style={{ gridTemplateColumns: '1fr' }}>
          <FizzyText
            text="SODA"
            as="div"
            className="soda-hero-h"
          />

          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.18 }}
            variants={revealDelayed(0.16)}
            className="flex flex-wrap items-baseline gap-[18px] font-display"
            style={{
              fontWeight: 500,
              fontSize: 'clamp(1.6rem, 3.6vw, 2.8rem)',
              letterSpacing: '-0.02em',
              color: 'rgba(245,247,242,0.55)',
            }}
          >
            <span
              className="soda-editorial"
              style={{
                color: 'rgba(245,247,242,0.55)',
                fontWeight: 400,
                fontSize: '0.9em',
              }}
            >
              a place for
            </span>
            <RotatingWord
              words={ROTATING_WORDS}
              style={{
                minWidth: 'min(8ch, 60vw)',
                color: '#C4E052',
                fontWeight: 700,
              }}
            />
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.18 }}
            variants={revealDelayed(0.24)}
            className="flex flex-wrap items-center justify-between gap-6 mt-3 pt-7 border-t border-[rgba(245,247,242,0.08)]"
          >
            <div className="flex flex-wrap items-center gap-7">
              {HERO_META.map((m) => (
                <div key={m.label}>
                  <div
                    className="soda-label"
                    style={{ color: 'rgba(245,247,242,0.4)' }}
                  >
                    {m.label}
                  </div>
                  <div
                    className="font-mono mt-1"
                    style={{ fontSize: 14, color: '#F5F7F2' }}
                  >
                    {m.value}
                  </div>
                </div>
              ))}
            </div>

            <div className="flex items-center gap-[14px]">
              <span
                className="soda-label"
                style={{ color: 'rgba(245,247,242,0.5)' }}
              >
                scroll
              </span>
              <span
                style={{
                  width: 22,
                  height: 36,
                  borderRadius: 12,
                  border: '1px solid rgba(245,247,242,0.4)',
                  position: 'relative',
                  display: 'inline-block',
                }}
              >
                <span
                  style={{
                    position: 'absolute',
                    left: '50%',
                    top: 6,
                    width: 3,
                    height: 8,
                    marginLeft: -1.5,
                    borderRadius: 2,
                    background: '#C4E052',
                    animation: 'scroll-dot 1.8s ease-in-out infinite',
                  }}
                />
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
