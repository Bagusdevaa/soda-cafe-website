'use client';

import { useState } from 'react';

function DualVisual({ variant }: { variant: 'house' | 'kiosk' }) {
  if (variant === 'house') {
    return (
      <div
        className="absolute inset-0 opacity-[0.92]"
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
              <stop offset="0" className="[stop-color:theme(colors.soda.midnight)]" />
              <stop offset="1" className="[stop-color:theme(colors.soda.forest)]" />
            </linearGradient>
          </defs>
          <rect width="600" height="700" fill="url(#hg)" />
          <path
            d="M120,150 L120,420 Q120,470 170,470 L240,470 Q290,470 290,420 L290,150 Q205,90 120,150 Z"
            className="fill-soda-foam/[0.06] stroke-soda-mint/40"
            strokeWidth="1"
          />
          <path d="M120,260 L290,260" className="stroke-soda-mint/25" strokeWidth="1" />
          <rect x="60" y="500" width="320" height="6" className="fill-soda-foam/[0.18]" />
          <ellipse cx="220" cy="500" rx="16" ry="40" className="fill-soda-lime/[0.45] opacity-85" />
          <ellipse cx="220" cy="461" rx="16" ry="4" className="fill-soda-lime/95" />
          <line x1="450" y1="0" x2="450" y2="160" className="stroke-soda-foam/[0.18]" strokeWidth="1" />
          <circle cx="450" cy="180" r="28" className="fill-white/10 stroke-soda-foam/50" />
          <circle cx="450" cy="180" r="14" className="fill-[#FFE8B4]/[0.45]" />
        </svg>
      </div>
    );
  }
  return (
    <div
      className="absolute inset-0 opacity-95"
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
            <stop offset="0" className="[stop-color:theme(colors.soda.fizz)]" />
            <stop offset="1" className="[stop-color:theme(colors.soda.mint)]" />
          </linearGradient>
        </defs>
        <rect width="600" height="700" fill="url(#kg)" />
        <path d="M40,160 L560,160 L560,200 L40,200 Z" className="fill-soda-deep" />
        <path d="M40,200 Q300,260 560,200" className="fill-soda-deep opacity-85" />
        <rect x="80" y="220" width="440" height="280" className="fill-soda-foam/50 stroke-soda-deep" strokeWidth="1.5" />
        <line x1="300" y1="220" x2="300" y2="500" className="stroke-soda-deep" strokeWidth="1" />
        <path
          d="M380,360 L380,440 Q380,460 400,460 L450,460 Q470,460 470,440 L470,360 Z"
          className="fill-soda-coral"
        />
        <ellipse cx="425" cy="360" rx="45" ry="8" className="fill-white opacity-95" />
        <circle cx="425" cy="350" r="3" className="fill-white" />
        <circle cx="415" cy="346" r="2" className="fill-white" />
        <circle cx="432" cy="344" r="2.5" className="fill-white" />
        <circle cx="160" cy="320" r="34" fill="none" className="stroke-soda-deep" strokeWidth="1" />
        <text
          x="160"
          y="328"
          textAnchor="middle"
          className="font-mono text-[11px] fill-soda-deep"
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
      className="bg-soda-midnight"
    >
      <div
        className="grid lg:grid-cols-2 max-lg:!grid-cols-1 transition-[grid-template-columns] duration-700 ease-smooth min-h-[min(720px,86vh)]"
        style={{
          gridTemplateColumns: gridCols,
        }}
      >
        <div
          onMouseEnter={() => setHover('left')}
          onMouseLeave={() => setHover(null)}
          className="relative overflow-hidden flex flex-col justify-end p-[clamp(40px,6vw,80px)] border-r border-soda-foam/5 text-soda-foam bg-[linear-gradient(160deg,theme(colors.soda.deep)_0%,theme(colors.soda.forest)_70%,theme(colors.soda.deep)_100%)]"
        >
          <DualVisual variant="house" />
          <div className="relative z-[2]">
            <div className="soda-label text-soda-lime">01 / Soda House</div>
            <h3 className="soda-display-h mt-3.5 mb-4">
              All day,<br />after dark.
            </h3>
            <p className="font-body max-w-[360px] text-[15px] leading-[1.55] text-soda-foam/70">
              The flagship. Brunch into dinner into cocktails into the small hours.
              A space crafted to be felt before tasted.
            </p>
            <div className="soda-label mt-[22px] text-soda-mint">
              Brunch · Dinner · Bar · Cocktails
            </div>
          </div>
        </div>

        <div
          data-bg="light"
          onMouseEnter={() => setHover('right')}
          onMouseLeave={() => setHover(null)}
          className="relative overflow-hidden flex flex-col justify-end p-[clamp(40px,6vw,80px)] text-soda-deep bg-[linear-gradient(200deg,theme(colors.soda.fizz)_0%,theme(colors.soda.mint)_100%)]"
        >
          <DualVisual variant="kiosk" />
          <div className="relative z-[2]">
            <div className="soda-label text-soda-forest">02 / Soda Kiosk</div>
            <h3 className="soda-display-h mt-3.5 mb-4">
              First light.<br />First sip.
            </h3>
            <p className="font-body max-w-[360px] text-[15px] leading-[1.55] text-soda-deep/70">
              The takeaway window. Quick coffee, quick bites, and the kind of pastry
              that earns a detour. Open from sunrise.
            </p>
            <div className="soda-label mt-[22px] text-soda-forest">
              Coffee · Quick Bites · Takeaway
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
