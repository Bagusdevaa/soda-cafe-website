import { FallbackImage } from '@/components/ui/FallbackImage';
import { SodaLogo } from '@/components/ui/SodaLogo';
import { FOOTER_NAV, IG_POSTS, SODA_INFO } from '@/lib/data';
import { SODA_LINKS } from '@/lib/constants';

export function Footer() {
  return (
    <footer
      data-bg="dark"
      className="bg-soda-midnight text-soda-foam pt-[100px]"
    >
      <div className="soda-container">
        <div
          className="grid items-end gap-8 pb-7 border-b border-soda-foam/10 grid-cols-[auto_1fr]"
        >
          <div>
            <div className="soda-label text-soda-lime mb-3">The Feed</div>
            <a
              href={SODA_LINKS.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="soda-display-h text-soda-foam"
            >
              @soda.bali{' '}
              <span
                className="soda-editorial inline-block -translate-y-px text-soda-lime italic font-normal"
              >
                ↗
              </span>
            </a>
            <div
              className="font-body text-sm mt-2 text-soda-foam/55"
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
                className={`relative overflow-hidden transition-transform duration-[400ms] ease-smooth group-hover:scale-[1.04] aspect-square rounded-xl border border-soda-foam/5 ${
                  i % 2
                    ? 'bg-[linear-gradient(135deg,theme(colors.soda.forest),theme(colors.soda.deep))]'
                    : 'bg-[linear-gradient(135deg,theme(colors.soda.deep),theme(colors.soda.midnight))]'
                }`}
              >
                <svg
                  width="100%"
                  height="100%"
                  viewBox="0 0 100 100"
                  preserveAspectRatio="none"
                  className="opacity-40"
                >
                  <circle
                    cx={20 + i * 8}
                    cy={30 + i * 4}
                    r={20}
                    className="fill-soda-lime/40"
                  />
                  <circle
                    cx={70 - i * 3}
                    cy={60 + i * 2}
                    r={14}
                    className="fill-soda-mint/35"
                  />
                </svg>
                <FallbackImage
                  src={post.src}
                  alt={post.caption}
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div
                  className="font-mono absolute bottom-2 left-2.5 text-[9px] text-soda-foam/85 tracking-wider5 z-[3] drop-shadow-[0_1px_4px_rgba(0,0,0,0.5)]"
                >
                  {post.caption}
                </div>
              </div>
            </a>
          ))}
        </div>

        <div
          className="grid gap-7 py-8 border-t border-soda-foam/10 items-center text-left lg:text-inherit grid-cols-[minmax(0,1fr)]"
        >
          <div className="lg:grid lg:grid-cols-[1fr_auto_1fr] lg:gap-7 lg:items-center">
            <div className="flex flex-col gap-1.5">
              <SodaLogo size={22} color="#F5F7F2" />
              <div
                className="soda-editorial text-soda-mint text-base"
              >
                Stay fizzy.
              </div>
            </div>
            <nav className="flex flex-wrap justify-center gap-5 mt-6 lg:mt-0">
              {FOOTER_NAV.map((it) => (
                <a
                  key={it.label}
                  href={it.href}
                  className="soda-label text-soda-foam/55"
                >
                  {it.label}
                </a>
              ))}
            </nav>
            <div
              className="font-mono mt-6 lg:mt-0 lg:text-right text-[11px] text-soda-foam/35 tracking-wider5"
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
