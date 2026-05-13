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
      className="grid items-center py-[18px] border-b border-soda-foam/5 grid-cols-[auto_1fr_auto] gap-[18px]"
    >
      <div
        className="font-mono w-14 h-14 rounded-full border border-soda-foam/10 grid place-items-center text-[11px] text-soda-lime tracking-[0.15em] flex-none bg-[radial-gradient(circle_at_30%_30%,theme(colors.soda.lime/25%),theme(colors.soda.forest/95%))]"
      >
        {String(index + 1).padStart(2, '0')}
      </div>

      <div className="min-w-0">
        <div className="flex flex-wrap items-baseline gap-3">
          <h4
            className="font-display m-0 text-[19px] font-medium tracking-tighter6"
          >
            {item.n}
          </h4>
          <div
            className="flex-1 min-w-[20px] border-b border-dotted border-soda-foam/18 -translate-y-1"
          />
          {item.t.map((b) => (
            <Badge key={b} kind={b} />
          ))}
        </div>
        <div
          className="font-body mt-1.5 text-[13px] text-soda-foam/55"
        >
          {item.d}
        </div>
      </div>

      <div
        className="font-mono whitespace-nowrap text-soda-lime text-[15px]"
      >
        <span
          className="text-soda-foam/35 text-[11px] mr-1"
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
      className="bg-soda-deep text-soda-foam py-[clamp(90px,13vw,160px)] relative overflow-hidden"
    >
      <BubbleField count={12} />
      <div className="soda-container relative z-[2]">
        <header
          className="grid items-end mb-14 max-lg:grid-cols-1 grid-cols-[1fr_auto] gap-5"
        >
          <div>
            <div className="soda-label mb-[18px] text-soda-lime">
              <span className="text-soda-foam opacity-40 mr-[14px]">
                04
              </span>
              The Menu
            </div>
            <h2 className="soda-display-h">
              <FizzyText text="What's fizzing" />
              <span
                className="soda-editorial block mt-2 text-soda-lime text-[0.6em]"
              >
                this season —
              </span>
            </h2>
          </div>
          <div
            className="inline-flex p-1 rounded-full bg-white/5 border border-soda-foam/10"
          >
            {cats.map((c) => (
              <button
                key={c}
                onClick={() => setTab(c)}
                data-cursor="link"
                className={`font-body px-[22px] py-2.5 rounded-full text-[13px] font-medium tracking-wider6 transition-all duration-[350ms] ease-smooth ${
                  tab === c ? 'bg-soda-lime text-soda-deep' : 'bg-transparent text-soda-foam/70'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </header>

        <div
          className="grid lg:grid-cols-2 grid-cols-1 gap-x-16 gap-y-2.5"
        >
          {items.map((item, i) => (
            <MenuRow key={tab + item.n} item={item} index={i} />
          ))}
        </div>

        <p
          className="font-body text-center mt-14 mx-auto text-[12px] text-soda-foam/40 max-w-[580px]"
        >
          Prices indicative · all amounts in IDR · vegan and vegetarian options across every category.
        </p>
      </div>
    </section>
  );
}
