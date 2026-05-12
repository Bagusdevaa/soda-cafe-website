'use client';

import { useEffect, useRef, useState } from 'react';
import { DAY_PHASES, POPULAR_TIMES } from '@/lib/data';

function mix(c1: string, c2: string, tt: number) {
  const p1 = parseInt(c1.slice(1), 16);
  const p2 = parseInt(c2.slice(1), 16);
  const r = Math.round(((p1 >> 16) & 255) * (1 - tt) + ((p2 >> 16) & 255) * tt);
  const g = Math.round(((p1 >> 8) & 255) * (1 - tt) + ((p2 >> 8) & 255) * tt);
  const bl = Math.round((p1 & 255) * (1 - tt) + (p2 & 255) * tt);
  return `rgb(${r}, ${g}, ${bl})`;
}

export function DayTimeline() {
  const phases = DAY_PHASES;
  const wrapRef = useRef<HTMLElement | null>(null);
  const labelEls = useRef<{
    section: HTMLElement | null;
    inner: HTMLDivElement | null;
    time: HTMLDivElement | null;
    moodAccent: HTMLDivElement | null;
    desc: HTMLParagraphElement | null;
    barFill: HTMLDivElement | null;
    busyLabel: HTMLDivElement | null;
    bars: Array<HTMLDivElement | null>;
    ticker: Array<HTMLSpanElement | null>;
  }>({
    section: null,
    inner: null,
    time: null,
    moodAccent: null,
    desc: null,
    barFill: null,
    busyLabel: null,
    bars: [],
    ticker: [],
  });

  const [activeIdx, setActiveIdx] = useState(0);
  const [hourIdx, setHourIdx] = useState(0);

  useEffect(() => {
    let ticking = false;
    let lastP = -1;
    let lastActiveIdx = -1;
    let lastHourIdx = -1;

    function apply() {
      ticking = false;
      const el = wrapRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const total = r.height - vh;
      const p = Math.min(1, Math.max(0, -r.top / total));
      if (Math.abs(p - lastP) < 0.001) return;
      lastP = p;

      const exact = p * (phases.length - 1);
      const i = Math.min(phases.length - 1, Math.floor(exact));
      const t = exact - i;
      const a = phases[i];
      const b = phases[Math.min(phases.length - 1, i + 1)];
      const bg = mix(a.bg, b.bg, t);
      const fg = mix(a.fg, b.fg, t);
      const accent = mix(a.accent, b.accent, t);

      const nextActive = Math.round(exact);
      const nextHour = Math.min(
        POPULAR_TIMES.length - 1,
        Math.floor(p * POPULAR_TIMES.length),
      );

      if (labelEls.current.section) {
        labelEls.current.section.style.background = bg;
        labelEls.current.section.setAttribute(
          'data-bg',
          fg.includes('245') ? 'dark' : 'light',
        );
      }
      if (labelEls.current.inner) {
        labelEls.current.inner.style.color = fg;
        labelEls.current.inner.style.setProperty('--day-fg', fg);
        labelEls.current.inner.style.setProperty('--day-accent', accent);
      }
      if (labelEls.current.moodAccent) {
        labelEls.current.moodAccent.style.color = accent;
      }

      const busy = POPULAR_TIMES[nextHour].p;
      if (labelEls.current.barFill) {
        labelEls.current.barFill.style.width = `${busy}%`;
        labelEls.current.barFill.style.background = accent;
      }

      labelEls.current.bars.forEach((bar, k) => {
        if (!bar) return;
        bar.style.background = k === nextHour ? accent : `${fg}25`;
      });

      labelEls.current.ticker.forEach((tick, k) => {
        if (!tick) return;
        const isActive = k === nextActive;
        tick.style.borderColor = isActive ? accent : `${fg}25`;
        tick.style.color = isActive ? accent : `${fg}80`;
        tick.style.background = isActive ? `${accent}15` : 'transparent';
      });

      if (nextActive !== lastActiveIdx) {
        lastActiveIdx = nextActive;
        setActiveIdx(nextActive);
      }
      if (nextHour !== lastHourIdx) {
        lastHourIdx = nextHour;
        setHourIdx(nextHour);
      }
    }

    function onScroll() {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(apply);
      }
    }
    apply();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [phases]);

  const initialPhase = phases[0];
  const activePhase = phases[activeIdx];
  const busy = POPULAR_TIMES[hourIdx].p;
  const busyLabel =
    busy < 45 ? 'quiet' : busy < 75 ? 'moderate' : busy < 92 ? 'busy' : 'very busy';

  return (
    <section
      id="sec-day"
      ref={(node) => {
        wrapRef.current = node;
        labelEls.current.section = node;
      }}
      data-bg="light"
      style={{
        height: '240vh',
        background: initialPhase.bg,
      }}
    >
      <div
        ref={(node) => {
          labelEls.current.inner = node;
        }}
        className="sticky top-0 h-screen flex flex-col justify-center"
        style={{ color: initialPhase.fg }}
      >
        <div className="soda-container">
          <div className="grid lg:grid-cols-2 grid-cols-1 gap-14 items-center max-lg:!gap-7">
            <div>
              <div
                ref={(node) => {
                  labelEls.current.moodAccent = node;
                }}
                className="soda-label mb-[18px]"
                style={{ color: initialPhase.accent }}
              >
                <span style={{ opacity: 0.6, marginRight: 14 }}>05</span>
                A Day at SODA
              </div>
              <div
                ref={(node) => {
                  labelEls.current.time = node;
                }}
                className="font-mono"
                style={{
                  fontWeight: 500,
                  fontSize: 'clamp(4rem, 12vw, 10rem)',
                  lineHeight: 0.9,
                  letterSpacing: '-0.04em',
                }}
              >
                {activePhase.time}
              </div>
              <div
                className="font-display"
                style={{
                  fontWeight: 600,
                  fontSize: 'clamp(2rem, 4.5vw, 3.4rem)',
                  marginTop: 16,
                  color: 'var(--day-accent, ' + initialPhase.accent + ')',
                  letterSpacing: '-0.02em',
                }}
              >
                <span
                  className="soda-editorial"
                  style={{
                    color: 'inherit',
                    opacity: 0.5,
                    fontWeight: 400,
                    fontSize: '0.55em',
                    marginRight: 14,
                    verticalAlign: 'middle',
                  }}
                >
                  the mood —
                </span>
                {activePhase.mood}
              </div>
              <p
                ref={(node) => {
                  labelEls.current.desc = node;
                }}
                className="soda-editorial"
                style={{
                  fontSize: 'clamp(18px, 1.8vw, 22px)',
                  marginTop: 24,
                  maxWidth: 480,
                  lineHeight: 1.4,
                }}
              >
                {activePhase.desc}
              </p>
            </div>

            <div className="flex flex-col gap-8">
              <div>
                <div
                  className="soda-label mb-3.5"
                  style={{ opacity: 0.6 }}
                >
                  Popular times · Thursday
                </div>
                <div
                  className="flex items-end gap-1"
                  style={{ height: 140 }}
                >
                  {POPULAR_TIMES.map((h, k) => (
                    <div
                      key={k}
                      ref={(node) => {
                        labelEls.current.bars[k] = node;
                      }}
                      className="flex-1 relative"
                      style={{
                        height: `${h.p}%`,
                        background:
                          k === hourIdx
                            ? initialPhase.accent
                            : `${initialPhase.fg}25`,
                        borderRadius: 3,
                      }}
                    >
                      {k === hourIdx && (
                        <span
                          className="font-mono whitespace-nowrap"
                          style={{
                            position: 'absolute',
                            bottom: 'calc(100% + 6px)',
                            left: '50%',
                            transform: 'translateX(-50%)',
                            fontSize: 10,
                            background: 'var(--day-accent, ' + initialPhase.accent + ')',
                            color: '#1A3A2A',
                            padding: '2px 6px',
                            borderRadius: 4,
                          }}
                        >
                          {h.p}%
                        </span>
                      )}
                    </div>
                  ))}
                </div>
                <div
                  className="flex justify-between font-mono mt-2"
                  style={{
                    fontSize: 10,
                    opacity: 0.4,
                    letterSpacing: '0.1em',
                  }}
                >
                  <span>7A</span>
                  <span>10A</span>
                  <span>1P</span>
                  <span>4P</span>
                  <span>7P</span>
                  <span>9P</span>
                </div>
              </div>

              <div>
                <div
                  className="soda-label mb-2"
                  style={{ opacity: 0.6 }}
                >
                  Right now
                </div>
                <div className="flex items-center gap-4 flex-wrap">
                  <div
                    className="font-display capitalize"
                    style={{ fontWeight: 500, fontSize: 28 }}
                  >
                    {busyLabel}
                  </div>
                  <div
                    className="flex-1 overflow-hidden"
                    style={{
                      minWidth: 160,
                      height: 8,
                      borderRadius: 9999,
                      background: `${initialPhase.fg}18`,
                    }}
                  >
                    <div
                      ref={(node) => {
                        labelEls.current.barFill = node;
                      }}
                      style={{
                        width: `${busy}%`,
                        height: '100%',
                        background: initialPhase.accent,
                        borderRadius: 9999,
                        willChange: 'width',
                      }}
                    />
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 mt-2">
                {phases.map((ph, k) => (
                  <span
                    key={k}
                    ref={(node) => {
                      labelEls.current.ticker[k] = node;
                    }}
                    className="font-mono uppercase"
                    style={{
                      fontSize: 10,
                      letterSpacing: '0.18em',
                      padding: '5px 10px',
                      borderRadius: 9999,
                      border: `1px solid ${
                        k === activeIdx ? initialPhase.accent : `${initialPhase.fg}25`
                      }`,
                      color:
                        k === activeIdx
                          ? initialPhase.accent
                          : `${initialPhase.fg}80`,
                      background:
                        k === activeIdx
                          ? `${initialPhase.accent}15`
                          : 'transparent',
                    }}
                  >
                    {ph.time}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
