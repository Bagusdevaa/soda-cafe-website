'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Badge } from '@/components/ui/Badge';
import { BubbleField } from '@/components/ui/BubbleField';
import { FizzyText } from '@/components/ui/FizzyText';
import { MENU } from '@/lib/data';
import { revealDelayed, VIEWPORT_ONCE } from '@/lib/animations';
import type { MenuCategory, MenuItem } from '@/lib/types';

function MenuRow({ item, index }: { item: MenuItem; index: number }) {
  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={VIEWPORT_ONCE}
      variants={revealDelayed(0.04 * index)}
      className="grid items-center py-[18px] border-b border-[rgba(245,247,242,0.08)]"
      style={{
        gridTemplateColumns: 'auto 1fr auto',
        gap: 18,
      }}
    >
      <div
        className="font-mono"
        style={{
          width: 56,
          height: 56,
          borderRadius: '50%',
          background:
            'radial-gradient(circle at 30% 30%, rgba(196,224,82,0.25), rgba(45,74,58,0.95))',
          border: '1px solid rgba(245,247,242,0.1)',
          display: 'grid',
          placeItems: 'center',
          fontSize: 11,
          color: '#C4E052',
          letterSpacing: '0.15em',
          flex: 'none',
        }}
      >
        {String(index + 1).padStart(2, '0')}
      </div>

      <div className="min-w-0">
        <div className="flex flex-wrap items-baseline gap-3">
          <h4
            className="font-display m-0"
            style={{
              fontSize: 19,
              fontWeight: 500,
              letterSpacing: '-0.01em',
            }}
          >
            {item.n}
          </h4>
          <div
            className="flex-1 min-w-[20px]"
            style={{
              borderBottom: '1px dotted rgba(245,247,242,0.18)',
              transform: 'translateY(-4px)',
            }}
          />
          {item.t.map((b) => (
            <Badge key={b} kind={b} />
          ))}
        </div>
        <div
          className="font-body mt-1.5"
          style={{
            fontSize: 13,
            color: 'rgba(245,247,242,0.55)',
          }}
        >
          {item.d}
        </div>
      </div>

      <div
        className="font-mono whitespace-nowrap"
        style={{ color: '#C4E052', fontSize: 15 }}
      >
        <span
          style={{
            color: 'rgba(245,247,242,0.35)',
            fontSize: 11,
            marginRight: 4,
          }}
        >
          Rp
        </span>
        {item.p}
      </div>
    </motion.div>
  );
}

export function Menu() {
  const cats = Object.keys(MENU) as MenuCategory[];
  const [tab, setTab] = useState<MenuCategory>(cats[0]);
  const items = MENU[tab];

  return (
    <section
      id="sec-menu"
      data-bg="dark"
      style={{
        background: '#1A3A2A',
        color: '#F5F7F2',
        padding: 'clamp(90px, 13vw, 160px) 0',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <BubbleField count={12} />
      <div className="soda-container relative z-[2]">
        <header
          className="grid items-end mb-14 max-lg:grid-cols-1"
          style={{ gridTemplateColumns: '1fr auto', gap: 20 }}
        >
          <div>
            <div
              className="soda-label mb-[18px]"
              style={{ color: '#C4E052' }}
            >
              <span
                style={{
                  color: '#F5F7F2',
                  opacity: 0.4,
                  marginRight: 14,
                }}
              >
                04
              </span>
              The Menu
            </div>
            <h2 className="soda-display-h">
              <FizzyText text="What's fizzing" />
              <span
                className="soda-editorial block mt-2"
                style={{ color: '#C4E052', fontSize: '0.6em' }}
              >
                this season —
              </span>
            </h2>
          </div>
          <div
            className="inline-flex p-1 rounded-full"
            style={{
              background: 'rgba(255,255,255,0.04)',
              border: '1px solid rgba(245,247,242,0.10)',
            }}
          >
            {cats.map((c) => (
              <button
                key={c}
                onClick={() => setTab(c)}
                data-cursor="link"
                className="font-body"
                style={{
                  padding: '10px 22px',
                  borderRadius: 9999,
                  background: tab === c ? '#C4E052' : 'transparent',
                  color: tab === c ? '#1A3A2A' : 'rgba(245,247,242,0.7)',
                  fontSize: 13,
                  fontWeight: 500,
                  letterSpacing: '0.04em',
                  transition: 'all .35s cubic-bezier(.25,.1,0,1)',
                }}
              >
                {c}
              </button>
            ))}
          </div>
        </header>

        <div
          className="grid lg:grid-cols-2 grid-cols-1"
          style={{ gap: '10px 64px' }}
        >
          {items.map((item, i) => (
            <MenuRow key={tab + item.n} item={item} index={i} />
          ))}
        </div>

        <p
          className="font-body text-center mt-14 mx-auto"
          style={{
            fontSize: 12,
            color: 'rgba(245,247,242,0.4)',
            maxWidth: 580,
          }}
        >
          Prices indicative · all amounts in IDR · vegan and vegetarian options across every category.
        </p>
      </div>
    </section>
  );
}
