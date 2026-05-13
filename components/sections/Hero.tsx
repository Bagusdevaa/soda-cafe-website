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
      className="relative min-h-screen overflow-hidden text-soda-foam bg-[linear-gradient(180deg,theme(colors.soda.midnight)_0%,theme(colors.soda.deep)_100%)]"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-50 bg-[radial-gradient(ellipse_80%_60%_at_70%_30%,theme(colors.soda.lime/18%),transparent_60%),radial-gradient(ellipse_60%_80%_at_20%_80%,theme(colors.soda.mint/18%),transparent_60%)]"
      />
      <div
        aria-hidden="true"
        className="absolute top-[12%] right-[8%] w-[min(420px,40vw)] h-[min(420px,40vw)] rounded-full bg-[radial-gradient(circle,theme(colors.soda.foam/18%),transparent_70%)] blur-[20px]"
      />

      <BubbleField count={26} />

      <div
        className="soda-container relative z-[2] min-h-screen flex flex-col pb-[60px] pt-[clamp(140px,16vh,200px)]"
      >
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.18 }}
          variants={revealDelayed(0)}
          className="mb-auto"
        >
          <div className="soda-label text-soda-mint">
            <span className="inline-block w-7 h-px bg-soda-mint mr-3 align-middle" />
            ULUWATU · PECATU · BALI
          </div>
        </motion.div>

        <div className="grid gap-7 grid-cols-1">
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
            className="flex flex-wrap items-baseline gap-[18px] font-display font-medium text-[clamp(1.6rem,3.6vw,2.8rem)] tracking-tighter5 text-soda-foam/55"
          >
            <span
              className="soda-editorial text-soda-foam/55 font-normal text-[0.9em]"
            >
              a place for
            </span>
            <RotatingWord
              words={ROTATING_WORDS}
              className="min-w-[min(8ch,60vw)] text-soda-lime font-bold"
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
                    className="soda-label text-soda-foam/40"
                  >
                    {m.label}
                  </div>
                  <div
                    className="font-mono mt-1 text-[14px] text-soda-foam"
                  >
                    {m.value}
                  </div>
                </div>
              ))}
            </div>

            <div className="flex items-center gap-[14px]">
              <span
                className="soda-label text-soda-foam/50"
              >
                scroll
              </span>
              <span
                className="w-[22px] h-9 rounded-xl border border-soda-foam/40 relative inline-block"
              >
                <span
                  className="absolute left-1/2 top-1.5 w-[3px] h-2 -ml-[1.5px] rounded-sm bg-soda-lime animate-scroll-dot"
                />
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
