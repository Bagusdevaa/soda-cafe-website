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
          className="p-[26px] h-full bg-soda-fizz/55 transition-[transform,background] duration-[350ms] ease-smooth"
        >
          <div className="flex items-center gap-3 mb-[18px]">
            <Icon kind={icon} />
            <div className="soda-label text-soda-forest">
              {label}
            </div>
          </div>
          <div
            className="font-display font-medium text-[22px] text-soda-deep tracking-tighter6"
          >
            {primary}
          </div>
          <div
            className="font-body mt-2 text-[13px] text-soda-charcoal leading-[1.5]"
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
      className="flex flex-col px-4 py-2.5 border border-soda-mint/50 rounded-[14px] transition-all duration-300 ease-smooth min-w-[120px]"
    >
      <span
        className="font-display font-medium text-[14px] text-soda-deep"
      >
        {label}
      </span>
      <span className="soda-label mt-0.5 text-soda-mist">
        {sub}
      </span>
    </a>
  );
}

export function FindUs() {
  return (
    <section
      id="sec-find"
      className="bg-soda-foam py-[clamp(90px,13vw,160px)]"
    >
      <div className="soda-container">
        <header className="mb-14">
          <div className="soda-label mb-[18px] text-soda-mist">
            <span className="text-soda-deep mr-[14px]">08</span>
            Find Us
          </div>
          <h2 className="soda-display-h text-soda-deep">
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
          className="rounded-[20px] overflow-hidden border border-soda-mint/50 relative"
        >
          <iframe
            src={SODA_LINKS.mapEmbed}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="w-full h-[clamp(320px,50vw,480px)] block border-0"
            title="SODA Cafe map"
          />
        </ScrollReveal>

        <ScrollReveal
          className="flex flex-wrap gap-3.5 justify-between items-center mt-8 py-5 border-t border-soda-mint/40"
        >
          <MagneticButton
            href={SODA_LINKS.goFood}
            target="_blank"
            rel="noopener noreferrer"
            className="soda-pill soda-pill-lime px-[22px] py-[14px] text-[14px]"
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
