'use client';

import { useEffect, useState } from 'react';
import { SodaLogo } from '@/components/ui/SodaLogo';
import { NAV_ITEMS } from '@/lib/data';
import { SODA_LINKS } from '@/lib/constants';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 80);
    f();
    window.addEventListener('scroll', f, { passive: true });
    return () => window.removeEventListener('scroll', f);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
  }, [open]);

  return (
    <>
      <nav
        data-bg="dark"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 50,
          padding: scrolled ? '14px 0' : '22px 0',
          background: scrolled ? 'rgba(13,31,23,0.92)' : 'transparent',
          backdropFilter: scrolled ? 'blur(8px)' : 'none',
          WebkitBackdropFilter: scrolled ? 'blur(8px)' : 'none',
          borderBottom: scrolled
            ? '1px solid rgba(245,247,242,0.10)'
            : '1px solid transparent',
          transition: 'all .45s cubic-bezier(.25,.1,0,1)',
        }}
      >
        <div className="soda-container flex items-center justify-between gap-6">
          <a href="#top" style={{ color: 'var(--soda-foam-token, #F5F7F2)' }}>
            <SodaLogo size={22} color="#F5F7F2" />
          </a>

          <div className="hidden lg:flex gap-7 items-center">
            {NAV_ITEMS.map((it) => (
              <a
                key={it.label}
                href={it.href}
                className="soda-label"
                style={{ color: 'rgba(245,247,242,0.75)', padding: '6px 0' }}
              >
                {it.label}
              </a>
            ))}
          </div>

          <div className="hidden lg:flex gap-3 items-center">
            <a
              href={SODA_LINKS.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="soda-pill soda-pill-outline-foam"
            >
              Reserve <span className="inline-block -translate-y-px">→</span>
            </a>
            <a
              href={SODA_LINKS.goFood}
              target="_blank"
              rel="noopener noreferrer"
              className="soda-pill soda-pill-lime"
            >
              Order
            </a>
          </div>

          <button
            onClick={() => setOpen((x) => !x)}
            aria-label="Toggle menu"
            className="lg:hidden grid place-items-center"
            style={{
              width: 44,
              height: 44,
              borderRadius: 22,
              border: '1px solid rgba(245,247,242,0.2)',
              background: 'rgba(13,31,23,0.4)',
              position: 'relative',
            }}
          >
            <span
              style={{
                width: 16,
                height: 1.5,
                background: '#F5F7F2',
                position: 'absolute',
                transform: open ? 'rotate(45deg)' : 'translateY(-3px)',
                transition: 'transform .3s ease',
              }}
            />
            <span
              style={{
                width: 16,
                height: 1.5,
                background: '#F5F7F2',
                position: 'absolute',
                transform: open ? 'rotate(-45deg)' : 'translateY(3px)',
                transition: 'transform .3s ease',
              }}
            />
          </button>
        </div>
      </nav>

      <div
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 49,
          background: '#1A3A2A',
          clipPath: open
            ? 'circle(150% at calc(100% - 40px) 40px)'
            : 'circle(0% at calc(100% - 40px) 40px)',
          transition: 'clip-path .8s cubic-bezier(.25,.1,0,1)',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          gap: 20,
          pointerEvents: open ? 'auto' : 'none',
        }}
      >
        {NAV_ITEMS.map((it, i) => (
          <a
            key={it.label}
            href={it.href}
            onClick={() => setOpen(false)}
            className="soda-display"
            style={{
              color: '#F5F7F2',
              fontSize: 'clamp(2.4rem, 8vw, 4rem)',
              opacity: open ? 1 : 0,
              transform: open ? 'translateY(0)' : 'translateY(20px)',
              transition: `opacity .5s cubic-bezier(.25,.1,0,1) ${0.18 + i * 0.06}s, transform .5s cubic-bezier(.25,.1,0,1) ${0.18 + i * 0.06}s`,
            }}
          >
            {it.label}
          </a>
        ))}
        <div
          style={{
            marginTop: 36,
            display: 'flex',
            gap: 12,
            opacity: open ? 1 : 0,
            transition: 'opacity .5s cubic-bezier(.25,.1,0,1) .5s',
          }}
        >
          <a
            href={SODA_LINKS.goFood}
            target="_blank"
            rel="noopener noreferrer"
            className="soda-pill soda-pill-lime"
          >
            Order
          </a>
          <a
            href={SODA_LINKS.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="soda-pill soda-pill-outline-foam"
          >
            Reserve
          </a>
        </div>
      </div>
    </>
  );
}
