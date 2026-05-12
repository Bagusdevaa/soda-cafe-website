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
      style={{
        background: '#0D1F17',
        color: '#F5F7F2',
        padding: 'clamp(90px, 14vw, 180px) 0',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          left: '-10%',
          bottom: '-30%',
          width: '70%',
          aspectRatio: '1',
          borderRadius: '50%',
          background:
            'radial-gradient(circle at 35% 35%, rgba(196,224,82,0.12), rgba(196,224,82,0) 60%)',
        }}
      />
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          right: '-5%',
          top: '-15%',
          width: '40%',
          aspectRatio: '1',
          borderRadius: '50%',
          background:
            'radial-gradient(circle, rgba(184,216,200,0.08), rgba(184,216,200,0) 70%)',
        }}
      />

      <div className="soda-container relative z-[2]">
        <div className="grid lg:grid-cols-2 grid-cols-1 gap-14 items-end mb-16">
          <ScrollReveal>
            <div
              className="soda-label mb-[18px]"
              style={{ color: '#C4E052' }}
            >
              <span
                style={{ color: '#F5F7F2', opacity: 0.5, marginRight: 14 }}
              >
                07
              </span>
              Franchise Opportunity
            </div>
            <h2 className="soda-display-h">
              <FizzyText text="Grow with us." />
            </h2>
            <p
              className="soda-editorial mt-5 max-w-[540px]"
              style={{
                fontSize: 'clamp(18px, 1.8vw, 24px)',
                color: 'rgba(245,247,242,0.65)',
                lineHeight: 1.4,
              }}
            >
              SODA is expanding. We are looking for partners obsessed with design,
              quality, and the kind of experience people travel to find.
            </p>
          </ScrollReveal>
          <ScrollReveal delay={0.16} className="flex flex-col gap-3.5">
            {FRANCHISE_FACTS.map(([k, v]) => (
              <div
                key={k}
                className="grid items-baseline py-3.5"
                style={{
                  gridTemplateColumns: '120px 1fr',
                  gap: 16,
                  borderTop: '1px solid rgba(245,247,242,0.10)',
                }}
              >
                <div className="soda-label" style={{ color: '#C4E052' }}>
                  {k}
                </div>
                <div
                  className="font-body"
                  style={{
                    fontSize: 14,
                    color: 'rgba(245,247,242,0.75)',
                    lineHeight: 1.5,
                  }}
                >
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
                style={{ padding: '36px 32px', height: '100%' }}
              >
                <div className="soda-label" style={{ color: '#B8D8C8' }}>
                  {String(i + 1).padStart(2, '0')} / {m.label}
                </div>
                <div
                  className="font-mono mt-[18px]"
                  style={{
                    fontWeight: 500,
                    fontSize: 'clamp(3rem, 6vw, 5rem)',
                    lineHeight: 1,
                    color: '#C4E052',
                    letterSpacing: '-0.04em',
                  }}
                >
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
          className="grid lg:grid-cols-[1fr_auto] grid-cols-1 gap-8 items-center pt-9"
          style={{ borderTop: '1px solid rgba(245,247,242,0.12)' }}
        >
          <div>
            <div className="soda-section-h" style={{ color: '#F5F7F2' }}>
              <span className="soda-editorial" style={{ color: '#C4E052' }}>
                Ready
              </span>{' '}
              to open the next SODA?
            </div>
            <div
              className="font-body mt-2"
              style={{ fontSize: 14, color: 'rgba(245,247,242,0.55)' }}
            >
              Partner enquiries → typically a 20-minute call within 48 hours.
            </div>
          </div>
          <div className="flex gap-3 flex-wrap">
            <MagneticButton
              href={SODA_LINKS.whatsappFranchise}
              target="_blank"
              rel="noopener noreferrer"
              className="soda-pill soda-pill-lime"
              style={{ padding: '16px 24px', fontSize: 14 }}
            >
              Become a Partner{' '}
              <span className="inline-block -translate-y-px">→</span>
            </MagneticButton>
            <a
              href="#sec-find"
              className="soda-pill soda-pill-outline-foam"
              style={{ padding: '16px 24px', fontSize: 14 }}
            >
              Download deck
            </a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
