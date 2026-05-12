'use client';

import { FizzyText } from '@/components/ui/FizzyText';
import { GlassCard } from '@/components/ui/GlassCard';
import { MagneticButton } from '@/components/ui/MagneticButton';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { SODA_INFO } from '@/lib/data';
import { SODA_LINKS } from '@/lib/constants';

type IconKind = 'pin' | 'clock' | 'phone';

function Icon({ kind }: { kind: IconKind }) {
  const common = {
    width: 22,
    height: 22,
    fill: 'none' as const,
    stroke: '#1A3A2A',
    strokeWidth: 1.4,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
  };
  if (kind === 'pin') {
    return (
      <svg {...common} viewBox="0 0 24 24">
        <path d="M12 22s-7-7.5-7-12a7 7 0 0114 0c0 4.5-7 12-7 12z" />
        <circle cx="12" cy="10" r="2.6" />
      </svg>
    );
  }
  if (kind === 'clock') {
    return (
      <svg {...common} viewBox="0 0 24 24">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </svg>
    );
  }
  return (
    <svg {...common} viewBox="0 0 24 24">
      <path d="M5 4h3l2 5-2.5 1.5a11 11 0 005 5L14 13l5 2v3a2 2 0 01-2 2A14 14 0 013 6a2 2 0 012-2z" />
    </svg>
  );
}

interface InfoCardProps {
  icon: IconKind;
  label: string;
  primary: string;
  secondary: string;
  href?: string;
}

function InfoCard({ icon, label, primary, secondary, href }: InfoCardProps) {
  const Tag: React.ElementType = href ? 'a' : 'div';
  return (
    <ScrollReveal>
      <Tag
        href={href}
        target={href && href.startsWith('http') ? '_blank' : undefined}
        rel="noopener noreferrer"
        className="block"
      >
        <GlassCard
          style={{
            padding: 26,
            height: '100%',
            background: 'rgba(232,240,229,0.55)',
            transition:
              'transform .35s cubic-bezier(.25,.1,0,1), background .35s cubic-bezier(.25,.1,0,1)',
          }}
        >
          <div className="flex items-center gap-3 mb-[18px]">
            <Icon kind={icon} />
            <div className="soda-label" style={{ color: '#2D4A3A' }}>
              {label}
            </div>
          </div>
          <div
            className="font-display"
            style={{
              fontWeight: 500,
              fontSize: 22,
              color: '#1A3A2A',
              letterSpacing: '-0.01em',
            }}
          >
            {primary}
          </div>
          <div
            className="font-body mt-2"
            style={{ fontSize: 13, color: '#2D2D2D', lineHeight: 1.5 }}
          >
            {secondary}
          </div>
        </GlassCard>
      </Tag>
    </ScrollReveal>
  );
}

function SocialLink({
  href,
  label,
  sub,
}: {
  href: string;
  label: string;
  sub: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      data-cursor="link"
      className="flex flex-col"
      style={{
        padding: '10px 16px',
        border: '1px solid rgba(184,216,200,0.5)',
        borderRadius: 14,
        transition: 'all .3s cubic-bezier(.25,.1,0,1)',
        minWidth: 120,
      }}
    >
      <span
        className="font-display"
        style={{ fontWeight: 500, fontSize: 14, color: '#1A3A2A' }}
      >
        {label}
      </span>
      <span className="soda-label mt-0.5" style={{ color: '#9CABA2' }}>
        {sub}
      </span>
    </a>
  );
}

export function FindUs() {
  return (
    <section
      id="sec-find"
      style={{
        background: '#F5F7F2',
        padding: 'clamp(90px, 13vw, 160px) 0',
      }}
    >
      <div className="soda-container">
        <header className="mb-14">
          <div className="soda-label mb-[18px]" style={{ color: '#9CABA2' }}>
            <span style={{ color: '#1A3A2A', marginRight: 14 }}>08</span>
            Find Us
          </div>
          <h2 className="soda-display-h" style={{ color: '#1A3A2A' }}>
            <FizzyText text="Pecatu, Bali." />
          </h2>
        </header>

        <div className="grid lg:grid-cols-3 grid-cols-1 gap-5 mb-8">
          <InfoCard
            icon="pin"
            label="Location"
            primary="Jimbaran — Uluwatu"
            secondary={SODA_INFO.address}
            href={SODA_LINKS.maps}
          />
          <InfoCard
            icon="clock"
            label="Hours"
            primary="Daily 07:00 — 22:00"
            secondary="Wednesday until 20:00 · Closed on public holidays"
          />
          <InfoCard
            icon="phone"
            label="Contact"
            primary={SODA_INFO.phone}
            secondary="Reservations on WhatsApp"
            href={SODA_LINKS.phone}
          />
        </div>

        <ScrollReveal
          style={{
            borderRadius: 20,
            overflow: 'hidden',
            border: '1px solid rgba(184,216,200,0.5)',
            position: 'relative',
          }}
        >
          <iframe
            src={SODA_LINKS.mapEmbed}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            style={{
              width: '100%',
              height: 'clamp(320px, 50vw, 480px)',
              border: 0,
              display: 'block',
            }}
            title="SODA Cafe map"
          />
        </ScrollReveal>

        <ScrollReveal
          className="flex flex-wrap gap-3.5 justify-between items-center mt-8 py-5"
          style={{ borderTop: '1px solid rgba(184,216,200,0.4)' }}
        >
          <MagneticButton
            href={SODA_LINKS.goFood}
            target="_blank"
            rel="noopener noreferrer"
            className="soda-pill soda-pill-lime"
            style={{ padding: '14px 22px', fontSize: 14 }}
          >
            Order on GoFood{' '}
            <span className="inline-block -translate-y-px">→</span>
          </MagneticButton>

          <div className="flex gap-2 items-center">
            <SocialLink
              href={SODA_LINKS.instagram}
              label="Instagram"
              sub="@soda.bali"
            />
            <SocialLink
              href={SODA_LINKS.whatsapp}
              label="WhatsApp"
              sub="Direct line"
            />
            <SocialLink
              href={SODA_LINKS.spotify}
              label="Spotify"
              sub="The playlist"
            />
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
