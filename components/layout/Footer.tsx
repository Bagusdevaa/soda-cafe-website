import { FallbackImage } from '@/components/ui/FallbackImage';
import { SodaLogo } from '@/components/ui/SodaLogo';
import { FOOTER_NAV, IG_POSTS, SODA_INFO } from '@/lib/data';
import { SODA_LINKS } from '@/lib/constants';

export function Footer() {
  return (
    <footer
      data-bg="dark"
      style={{
        background: '#0D1F17',
        color: '#F5F7F2',
        paddingTop: 100,
      }}
    >
      <div className="soda-container">
        <div
          className="grid items-end gap-8 pb-7 border-b border-[rgba(245,247,242,0.10)]"
          style={{ gridTemplateColumns: 'auto 1fr' }}
        >
          <div>
            <div className="soda-label text-soda-lime mb-3">The Feed</div>
            <a
              href={SODA_LINKS.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="soda-display-h"
              style={{ color: '#F5F7F2' }}
            >
              @soda.bali{' '}
              <span
                className="soda-editorial inline-block -translate-y-px"
                style={{ color: '#C4E052', fontStyle: 'italic', fontWeight: 400 }}
              >
                ↗
              </span>
            </a>
            <div
              className="font-body text-sm mt-2"
              style={{ color: 'rgba(245,247,242,0.55)' }}
            >
              {SODA_INFO.followers} followers · daily specials, slow Sundays, new menus
            </div>
          </div>
        </div>

        <div className="grid grid-cols-3 sm:grid-cols-6 gap-3 py-8">
          {IG_POSTS.map((post, i) => (
            <a
              key={i}
              href={SODA_LINKS.instagram}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="image"
              data-cursor-label="open"
              className="group"
            >
              <div
                className="relative overflow-hidden transition-transform duration-[400ms] ease-smooth group-hover:scale-[1.04]"
                style={{
                  aspectRatio: '1',
                  borderRadius: 12,
                  background:
                    i % 2
                      ? 'linear-gradient(135deg, #2D4A3A, #1A3A2A)'
                      : 'linear-gradient(135deg, #1A3A2A, #0D1F17)',
                  border: '1px solid rgba(245,247,242,0.06)',
                }}
              >
                <svg
                  width="100%"
                  height="100%"
                  viewBox="0 0 100 100"
                  preserveAspectRatio="none"
                  style={{ opacity: 0.4 }}
                >
                  <circle
                    cx={20 + i * 8}
                    cy={30 + i * 4}
                    r={20}
                    fill="rgba(196,224,82,0.4)"
                  />
                  <circle
                    cx={70 - i * 3}
                    cy={60 + i * 2}
                    r={14}
                    fill="rgba(184,216,200,0.35)"
                  />
                </svg>
                <FallbackImage
                  src={post.src}
                  alt={post.caption}
                  style={{
                    position: 'absolute',
                    inset: 0,
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                  }}
                />
                <div
                  className="font-mono absolute"
                  style={{
                    bottom: 8,
                    left: 10,
                    fontSize: 9,
                    color: 'rgba(245,247,242,0.85)',
                    letterSpacing: '0.1em',
                    textShadow: '0 1px 4px rgba(0,0,0,0.5)',
                    zIndex: 3,
                  }}
                >
                  {post.caption}
                </div>
              </div>
            </a>
          ))}
        </div>

        <div
          className="grid gap-7 py-8 border-t border-[rgba(245,247,242,0.10)] items-center text-left lg:text-inherit"
          style={{ gridTemplateColumns: 'minmax(0, 1fr)' }}
        >
          <div className="lg:grid lg:grid-cols-[1fr_auto_1fr] lg:gap-7 lg:items-center">
            <div className="flex flex-col gap-1.5">
              <SodaLogo size={22} color="#F5F7F2" />
              <div
                className="soda-editorial"
                style={{ color: '#B8D8C8', fontSize: 16 }}
              >
                Stay fizzy.
              </div>
            </div>
            <nav className="flex flex-wrap justify-center gap-5 mt-6 lg:mt-0">
              {FOOTER_NAV.map((it) => (
                <a
                  key={it.label}
                  href={it.href}
                  className="soda-label"
                  style={{ color: 'rgba(245,247,242,0.55)' }}
                >
                  {it.label}
                </a>
              ))}
            </nav>
            <div
              className="font-mono mt-6 lg:mt-0 lg:text-right"
              style={{
                fontSize: 11,
                color: 'rgba(245,247,242,0.35)',
                letterSpacing: '0.1em',
              }}
            >
              © 2026 SODA CAFE
              <br />
              Uluwatu · Pecatu · Bali
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
