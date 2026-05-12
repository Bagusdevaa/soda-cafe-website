'use client';

import { useState } from 'react';

function DualVisual({ variant }: { variant: 'house' | 'kiosk' }) {
  if (variant === 'house') {
    return (
      <div
        style={{ position: 'absolute', inset: 0, opacity: 0.92 }}
        aria-hidden="true"
      >
        <svg
          width="100%"
          height="100%"
          viewBox="0 0 600 700"
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <linearGradient id="hg" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stopColor="#0D1F17" />
              <stop offset="1" stopColor="#2D4A3A" />
            </linearGradient>
          </defs>
          <rect width="600" height="700" fill="url(#hg)" />
          <path
            d="M120,150 L120,420 Q120,470 170,470 L240,470 Q290,470 290,420 L290,150 Q205,90 120,150 Z"
            fill="rgba(245,247,242,0.06)"
            stroke="rgba(184,216,200,0.4)"
            strokeWidth="1"
          />
          <path d="M120,260 L290,260" stroke="rgba(184,216,200,0.25)" strokeWidth="1" />
          <rect x="60" y="500" width="320" height="6" fill="rgba(245,247,242,0.18)" />
          <ellipse cx="220" cy="500" rx="16" ry="40" fill="rgba(196,224,82,0.45)" opacity="0.85" />
          <ellipse cx="220" cy="461" rx="16" ry="4" fill="rgba(196,224,82,0.95)" />
          <line x1="450" y1="0" x2="450" y2="160" stroke="rgba(245,247,242,0.18)" strokeWidth="1" />
          <circle cx="450" cy="180" r="28" fill="rgba(255,255,255,0.10)" stroke="rgba(245,247,242,0.5)" />
          <circle cx="450" cy="180" r="14" fill="rgba(255,232,180,0.45)" />
        </svg>
      </div>
    );
  }
  return (
    <div
      style={{ position: 'absolute', inset: 0, opacity: 0.95 }}
      aria-hidden="true"
    >
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 600 700"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient id="kg" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#E8F0E5" />
            <stop offset="1" stopColor="#9CBE9A" />
          </linearGradient>
        </defs>
        <rect width="600" height="700" fill="url(#kg)" />
        <path d="M40,160 L560,160 L560,200 L40,200 Z" fill="#1A3A2A" />
        <path d="M40,200 Q300,260 560,200" fill="#1A3A2A" opacity="0.85" />
        <rect x="80" y="220" width="440" height="280" fill="rgba(245,247,242,0.5)" stroke="#1A3A2A" strokeWidth="1.5" />
        <line x1="300" y1="220" x2="300" y2="500" stroke="#1A3A2A" strokeWidth="1" />
        <path
          d="M380,360 L380,440 Q380,460 400,460 L450,460 Q470,460 470,440 L470,360 Z"
          fill="#FF6B5A"
        />
        <ellipse cx="425" cy="360" rx="45" ry="8" fill="#FFFFFF" opacity="0.95" />
        <circle cx="425" cy="350" r="3" fill="#FFFFFF" />
        <circle cx="415" cy="346" r="2" fill="#FFFFFF" />
        <circle cx="432" cy="344" r="2.5" fill="#FFFFFF" />
        <circle cx="160" cy="320" r="34" fill="none" stroke="#1A3A2A" strokeWidth="1" />
        <text
          x="160"
          y="328"
          textAnchor="middle"
          fontFamily="var(--font-mono), monospace"
          fontSize="11"
          fill="#1A3A2A"
          letterSpacing="2"
        >
          7AM
        </text>
      </svg>
    </div>
  );
}

export function DualConcept() {
  const [hover, setHover] = useState<'left' | 'right' | null>(null);

  const gridCols =
    hover === 'left'
      ? '60fr 40fr'
      : hover === 'right'
      ? '40fr 60fr'
      : '1fr 1fr';

  return (
    <section
      id="sec-dual"
      data-bg="dark"
      style={{ background: '#0D1F17' }}
    >
      <div
        className="grid lg:grid-cols-2 max-lg:!grid-cols-1"
        style={{
          gridTemplateColumns: gridCols,
          transition: 'grid-template-columns .7s cubic-bezier(.25,.1,0,1)',
          minHeight: 'min(720px, 86vh)',
        }}
      >
        <div
          onMouseEnter={() => setHover('left')}
          onMouseLeave={() => setHover(null)}
          style={{
            position: 'relative',
            overflow: 'hidden',
            background: 'linear-gradient(160deg, #1A3A2A 0%, #2D4A3A 70%, #1A3A2A 100%)',
            color: '#F5F7F2',
            padding: 'clamp(40px, 6vw, 80px)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'flex-end',
            borderRight: '1px solid rgba(245,247,242,0.06)',
          }}
        >
          <DualVisual variant="house" />
          <div style={{ position: 'relative', zIndex: 2 }}>
            <div className="soda-label text-soda-lime">01 / Soda House</div>
            <h3 className="soda-display-h mt-3.5 mb-4">
              All day,<br />after dark.
            </h3>
            <p
              className="font-body max-w-[360px]"
              style={{
                fontSize: 15,
                lineHeight: 1.55,
                color: 'rgba(245,247,242,0.7)',
              }}
            >
              The flagship. Brunch into dinner into cocktails into the small hours.
              A space crafted to be felt before tasted.
            </p>
            <div
              className="soda-label mt-[22px]"
              style={{ color: '#B8D8C8' }}
            >
              Brunch · Dinner · Bar · Cocktails
            </div>
          </div>
        </div>

        <div
          data-bg="light"
          onMouseEnter={() => setHover('right')}
          onMouseLeave={() => setHover(null)}
          style={{
            position: 'relative',
            overflow: 'hidden',
            background: 'linear-gradient(200deg, #E8F0E5 0%, #B8D8C8 100%)',
            color: '#1A3A2A',
            padding: 'clamp(40px, 6vw, 80px)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'flex-end',
          }}
        >
          <DualVisual variant="kiosk" />
          <div style={{ position: 'relative', zIndex: 2 }}>
            <div className="soda-label" style={{ color: '#2D4A3A' }}>
              02 / Soda Kiosk
            </div>
            <h3 className="soda-display-h mt-3.5 mb-4">
              First light.<br />First sip.
            </h3>
            <p
              className="font-body max-w-[360px]"
              style={{
                fontSize: 15,
                lineHeight: 1.55,
                color: 'rgba(26,58,42,0.7)',
              }}
            >
              The takeaway window. Quick coffee, quick bites, and the kind of pastry
              that earns a detour. Open from sunrise.
            </p>
            <div
              className="soda-label mt-[22px]"
              style={{ color: '#2D4A3A' }}
            >
              Coffee · Quick Bites · Takeaway
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
