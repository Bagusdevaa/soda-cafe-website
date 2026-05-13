'use client';

import { Counter } from '@/components/ui/Counter';
import { FizzyText } from '@/components/ui/FizzyText';
import { GlassCard } from '@/components/ui/GlassCard';
import { MagneticButton } from '@/components/ui/MagneticButton';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { FRANCHISE_FACTS, METRICS } from '@/lib/data';
import { SODA_LINKS } from '@/lib/constants';

export function Franchise() {
  return (
    <section
      id="sec-franchise"
      data-bg="dark"
      className="bg-soda-midnight text-soda-foam py-[clamp(90px,14vw,180px)] relative overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="absolute -left-[10%] -bottom-[30%] w-[70%] aspect-square rounded-full bg-[radial-gradient(circle_at_35%_35%,theme(colors.soda.lime/12%),theme(colors.soda.lime/0%)_60%)]"
      />
      <div
        aria-hidden="true"
        className="absolute -right-[5%] -top-[15%] w-[40%] aspect-square rounded-full bg-[radial-gradient(circle,theme(colors.soda.mint/8%),theme(colors.soda.mint/0%)_70%)]"
      />

      <div className="soda-container relative z-[2]">
        <div className="grid lg:grid-cols-2 grid-cols-1 gap-14 items-end mb-16">
          <ScrollReveal>
            <div className="soda-label mb-[18px] text-soda-lime">
              <span className="text-soda-foam opacity-50 mr-[14px]">
                07
              </span>
              Franchise Opportunity
            </div>
            <h2 className="soda-display-h">
              <FizzyText text="Grow with us." />
            </h2>
            <p className="soda-editorial mt-5 max-w-[540px] text-[clamp(18px,1.8vw,24px)] text-soda-foam/65 leading-[1.4]">
              SODA is expanding. We are looking for partners obsessed with design,
              quality, and the kind of experience people travel to find.
            </p>
          </ScrollReveal>
          <ScrollReveal delay={0.16} className="flex flex-col gap-3.5">
            {FRANCHISE_FACTS.map(([k, v]) => (
              <div
                key={k}
                className="grid items-baseline py-3.5 grid-cols-[120px_1fr] gap-4 border-t border-soda-foam/10"
              >
                <div className="soda-label text-soda-lime">
                  {k}
                </div>
                <div className="font-body text-[14px] text-soda-foam/75 leading-[1.5]">
                  {v}
                </div>
              </div>
            ))}
          </ScrollReveal>
        </div>

        <div className="grid lg:grid-cols-3 grid-cols-1 gap-5 mb-14">
          {METRICS.map((m, i) => (
            <ScrollReveal key={m.label} delay={i * 0.1}>
              <GlassCard
                dark
                className="px-8 py-9 h-full"
              >
                <div className="soda-label text-soda-mint">
                  {String(i + 1).padStart(2, '0')} / {m.label}
                </div>
                <div className="font-mono mt-[18px] font-medium text-[clamp(3rem,6vw,5rem)] leading-none text-soda-lime tracking-tighter2">
                  <Counter
                    value={m.value}
                    suffix={m.suffix}
                    decimal={m.decimal || 0}
                  />
                </div>
              </GlassCard>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal
          className="grid lg:grid-cols-[1fr_auto] grid-cols-1 gap-8 items-center pt-9 border-t border-soda-foam/12"
        >
          <div>
            <div className="soda-section-h text-soda-foam">
              <span className="soda-editorial text-soda-lime">
                Ready
              </span>{' '}
              to open the next SODA?
            </div>
            <div className="font-body mt-2 text-[14px] text-soda-foam/55">
              Partner enquiries → typically a 20-minute call within 48 hours.
            </div>
          </div>
          <div className="flex gap-3 flex-wrap">
            <MagneticButton
              href={SODA_LINKS.whatsappFranchise}
              target="_blank"
              rel="noopener noreferrer"
              className="soda-pill soda-pill-lime px-6 py-4 text-[14px]"
            >
              Become a Partner{' '}
              <span className="inline-block -translate-y-px">→</span>
            </MagneticButton>
            <a
              href="#sec-find"
              className="soda-pill soda-pill-outline-foam px-6 py-4 text-[14px]"
            >
              Download deck
            </a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
